// Inlined in the game module. Read the existing settings store at the time
// of each line so a tone change takes effect during a playthrough.
function patronTone() {
  return dt.getState().patronTone ?? "commanding";
}

function patronToneControl(settings) {
  return u.jsxs(u.Fragment,{children:[u.jsx(SizeControl,{settings}),u.jsxs("label", {
    className: "flex flex-wrap items-center justify-between gap-3",
    children: [
      u.jsxs("span", {className:"flex-1 min-w-40", children:[
        "Wife’s taunts",
        u.jsx("span", {className:"block text-xs text-stone-500",
          children:"Controls her remarks at the bar and in private. Off silences taunts without changing her preferences."})
      ]}),
      u.jsx("select", {
        className:"bg-stone-900 text-amber-200 border border-stone-600 rounded px-2 py-2",
        value:settings.patronTone ?? "commanding",
        onChange:event => settings.set({patronTone:event.target.value}),
        children:["off","teasing","commanding"].map(value =>
          u.jsx("option", {value, children:value[0].toUpperCase()+value.slice(1)}, value))
      })
    ]
  })]});
}

// Keep a per-wife rotation without drawing from the simulation's RNG.
function patronTaunt(state, encounter, patron, location) {
  state = rememberFloor(state,encounter,patron,location);
  state = learnInitiative(state,encounter,patron);
  const previous = state;
  state = patronMemory(state,encounter,patron);
  const before = state;
  state = rememberSize(state,encounter,patron);
  const tone = patronTone(), wife = w(state), last = wife.lastPatronContext;
  if (tone === "off" || !last?.playerWitnessed || sw(state) !== "spouse" ||
      last.createdAtSlot !== state.slot || last.patronName !== encounter.customerName ||
      !["patron_satisfied","patron_climax"].includes(last.endReason) ||
      !(mt(last.maxStage) || last.maxStage === "intimate") ||
      encounter.wasPressuredIntoStage || encounter.coercedSinceSlot != null ||
      encounter.pretextOblivious || sO(encounter,patron) !== "good" ||
      location !== me(state) || Zu(state,location) !== "openly") return state;

  const count = wife.patronTauntCount ?? 0;
  const name = wife.name, guest = last.patronName;
  const repeat = wife.lastTauntPatron === guest;
  const category = last.playerEncouraged ? "encouraged" : repeat ? "repeat" :
    last.maxStage === "intimate" ? "kiss" : "watched";
  const signature = {
    elena_farmgirl: '“When we married, I promised to save you a place by my side.” She pats the chair. “Sit there and watch.”',
    mara_citygirl: '“You can put ' + guest + '’s drink on my account. When you write it in the book, use your best hand. I want you to remember who paid.”',
    pippa_waif: '“I worked out why I like having you here.” She smiles. “It’s the little pause before you remember to smile back.”'
  }[wife.archetypeId];
  const lines = tone === "teasing" ? {
    encouraged: [
      '“You did say I should get to know ' + guest + '. How am I doing?”',
      '“That was your idea, love. You might try looking pleased with yourself.”'
    ],
    repeat: [
      '“You recognized ' + guest + ' before I did. Been keeping watch for me?”',
      '“Same look as last time, love. I’d have thought you’d be used to sharing by now.”'
    ],
    kiss: [
      '“Are you counting the kisses, love? I lost track.”',
      '“That little frown of yours. I almost kissed ' + guest + ' again just to see it.”'
    ],
    watched: [
      '“You went awfully quiet. Did you forget what you were about to say to your wife?”',
      '“You could have looked away, love. I noticed you didn’t.”',
      '“Should I introduce you to ' + guest + ' as my husband, or my most devoted spectator?”'
    ]
  } : {
    encouraged: [
      '“Say it for me. Who sent his own wife over to ' + guest + '?” She waits. “Louder, darling.”',
      '“You made the introduction. That was your part. Don’t get it confused with making the decisions.”',
      '“You wanted me to choose. I chose ' + guest + '. Now smile and tell me what a good choice I made.”'
    ],
    repeat: [
      '“You know the arrangement by now. When ' + guest + ' comes in, you give up your place beside me.”',
      '“There’s that hopeful look again. Did you think I’d pick you this time?”',
      '“Next time ' + guest + ' visits, you can do the honors. Tell our guest whose turn it is to watch.”'
    ],
    kiss: [
      '“Eyes up. I want you to see who gets the kiss you’ve been waiting for.”',
      '“You can stop leaning in, husband. I’ll tell you when it’s your turn.”',
      '“Wipe that look off your face. You’re embarrassing me in front of ' + guest + '.”'
    ],
    watched: [
      '“Come here. Straighten my collar.” She lifts her chin. “There. At least one of you knows what a husband is good for.”',
      '“Look me in the eye and tell me who I chose.” She cups your chin. “I want to hear you say ' + guest + '.”',
      '“If anyone asks, tell them you’re my husband. I’d hate for them to think you’re just some poor fool who likes to watch.”',
      '“You kept waiting for me to look over and ask permission.” She laughs softly. “How sweet.”',
      '“Go fetch a clean cloth. I want that table spotless by the time I’ve finished telling you why I picked someone else.”'
    ]
  };
  if (signature && tone === "commanding") lines.watched.unshift(signature);
  const index = wife.lastTauntCategory === category ? (wife.lastTauntIndex ?? 0)+1 : count;
  const lead = [" holds your gaze. ", " beckons you closer. ", " gives you a slow smile. ", " lowers her voice. "];
  const comparison = before !== state && npcSize(patron) >= 3 && prefersLarger(state,state.primaryCharacterId)
    ? sizeRemark(state,guest) : "";
  const publicLine = previous !== before && publicRemark(state,patron,location);
  if (publicLine) state = publicLine.state;
  const text = publicLine?.text || name + lead[count % lead.length] + (comparison || lines[category][index % lines[category].length]);
  const next = W(state, current => ({
    ...current, patronTauntCount:count+1, lastTauntPatron:guest,
    lastTauntCategory:category, lastTauntIndex:index,
    lastPatronContext:{...last, tauntNumber:count+1}
  }));
  // The climax panel temporarily covers the log. Echo the same line there.
  const panel = next.pendingEvent;
  const show = panel?.type === "patron_interaction" && panel.customerId === encounter.customerId &&
    panel.choices?.some(choice => choice.id === "continue_after_climax");
  return j(show ? {...next,pendingEvent:{...panel,text:panel.text+"\n\n"+text}} : next, text);
}

function patronMorning(state, last) {
  const tone = patronTone();
  if (!last.tauntNumber || tone === "off" || !Ke(state) || sw(state) !== "spouse") return state;
  const guest = last.patronName;
  const options = tone === "teasing" ? [
    '“You can ask about ' + guest + ', love. You’ve been rehearsing the question all morning.”',
    '“Sleep well? You were still wearing that jealous little frown when you drifted off.”'
  ] : [
    '“Before you start asking questions, bring me my breakfast. You can practice saying ‘Yes, dear’ on the way.”',
    '“If ' + guest + ' comes back tonight, what do you say?” She gives you a moment. “Welcome back. Try it.”',
    '“You can have my attention this morning, husband. Tonight you’ll wait to be asked.”'
  ];
  return j(state, w(state).name + " turns to you. " + options[(last.tauntNumber-1)%options.length], "morning_after_reflection");
}

// Wayward uses > 0.3 for the dominant side of the builder's control axis.
// Keep this independent of the dialogue setting and reevaluate on each choice.
function independentWife(state, id = state.primaryCharacterId) {
  const person = state.characters[id];
  return !!person && (person.latentTraits?.includes("latent_dominant") ||
    person.affinities?.dominance > 0.3) && fo(state, id) === "spouse";
}

// Use the native "let_handle" resolution so her stats determine whether
// she plays along, deflects, or leaves. This never supplies encouragement.
function resolveOwnFlirt(state, event) {
  const seen = j({...state, pendingEvent:event, eventsTonight:state.eventsTonight+1}, event.text);
  return mYe(seen, "let_handle");
}

function independentFlirtLine(state, event, outcome) {
  const name = w(state).name, guest = event.customerName;
  outcome=warmReception(state,event.customerId,"let_handle",Y(w(state)));
  if (outcome === "warm") return name + ' draws up a chair. “Keep talking, ' + guest + '. I’ll tell you when I’ve heard enough.”';
  if (outcome === "laughed_off") return name + ' laughs. “That was your best line, ' + guest + '? Try again when you’ve thought of a better one.”';
  return name + ' cuts ' + guest + ' short. “I’m not interested.” She goes back to work.';
}

// Shared by the trust and persistent player-directed desire calculations.
function companionGain(delta) {
  return delta>0 ? delta*3 : delta;
}
