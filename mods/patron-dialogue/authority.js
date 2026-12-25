// Read the actual participant, including when another woman has focus.
// Do not override the native rescue, withdrawal, or pressure responses.
function wifeHasFloor(state) {
  const partner = K(state);
  if (!partner || !Fr(partner) || !independentWife(state, partner.characterId)) return false;
  const wife = _e(state);
  if (state.rescuePending || partner.wasPressuredIntoStage || partner.coercedSinceSlot != null ||
      partner.pressureLevel > 0 || partner.hasBeenRefused || partner.pretextOblivious ||
      partner.waitsForHim || partner.abed || !["service","last_call"].includes(state.phase) ||
      ["passed_out","sleeping","asleep"].includes(wife.currentTask) ||
      SX(wife,partner) >= N$e || uf(wife) >= 70) return false;
  const guest = state.customers.find(c => c.id === partner.customerId);
  return !!guest && !["gone","leaving"].includes(guest.status) && !tw(guest) &&
    (partner.elenaComfort >= 30 || partner.elenaInitiated) &&
    sO(partner,guest) !== "bad";
}

// Reuse the game's control affinity and the wife's relationship memory.
// Openness affects how publicly she speaks, loyalty tempers that tendency.
function wifeAuthority(wife) {
  const traits = Y(wife);
  const history = wife.relationship.barOrders || {};
  const strength = (wife.affinities?.dominance ?? 0) +
    (traits.confidence - 50)/200 + Math.min(3,history.streak || 0)*0.1;
  return {
    history,
    firm:strength >= 0.55,
    public:strength + (traits.openness - traits.loyalty)/300 >= 0.85
  };
}

const husbandObjections = new Set(["step_in","tell_no","stop","pull_away","send_errand","force_intervene"]);

function wifeChoices(state, event) {
  if (event.type !== "patron_interaction" || !wifeHasFloor(state)) return event;
  let objection = false;
  const choices = [];
  for (const choice of event.choices) {
    if (husbandObjections.has(choice.id)) {
      if (!objection) choices.push({id:"step_in",label:"Object",description:"Tell her how you feel. She decides whether to stay."});
      objection = true;
    } else if (!["encourage","nod"].includes(choice.id) && !choice.id.startsWith(I9)) {
      choices.push(choice);
    }
  }
  return {...event,choices};
}

function wifeOrder(state) {
  const wife = _e(state), partner = K(state);
  const {history,firm,public:open} = wifeAuthority(wife);
  const clean = Qe(state)==="taproom" && V0(state);
  const task = clean ? "Take the cloth and clear those tables." : "Give us some room.";
  const direct = patronTone()==="commanding";
  const lead = open && direct && at(state)==="taproom"
    ? wife.name + " raises her voice so the next table can hear. "
    : wife.name + " turns to you. ";
  let reply = "I’m staying with " + partner.customerName + ".";
  if (direct && history.patron===partner.customerName && history.last==="obey")
    reply = "You remember " + partner.customerName + ". You knew when to step aside last time.";
  else if (direct && history.last === "object") reply = "We had this argument before. My answer hasn’t changed.";
  else if (direct && history.last === "ignore") reply = "I remember how you walked off last time. Listen this time.";
  else if (direct && history.streak >= 2) reply = "You know your part by now, husband. Let’s see you do it without being told twice.";
  else if (direct && firm) reply = "You can run the bar, husband. You don’t run me.";
  else if (patronTone()==="teasing") reply = "Is that your jealous face again, love?";
  const text = lead + "“" + reply + " " + task + "”";
  return {type:"patron_interrupt_refused", characterId:wife.id, customerId:partner.customerId,
    customerName:partner.customerName, barOrder:clean?"clean":"space", text, choices:[
      {id:"bar_obey",label:clean?"Clean the tables":"Give them room",description:clean?"Start the usual taproom cleaning job.":"Step away and leave them to it."},
      {id:"bar_object",label:"Stand your ground",description:"Tell her you disagree. She may resent it."},
      {id:"bar_ignore",label:"Ignore her",description:"Stay where you are and give her no answer."}
    ]};
}

function wifeResponds(state) {
  const partner = K(state);
  if (partner.barOrderAnswered || !Of(state)) {
    const next = Fo({...state,pendingEvent:void 0},{...partner,playerEngaged:false});
    return Ge(next,_e(state).name + ' shakes her head. “I’ll decide when I’m finished.”');
  }
  return {...state,pendingEvent:wifeOrder(state)};
}

function answerWifeOrder(state, choice) {
  const event = state.pendingEvent, partner = K(state);
  if (!partner || partner.customerId!==event.customerId || partner.barOrderAnswered ||
      !wifeHasFloor(state) || !Of(state)) return jO({...state,pendingEvent:void 0});
  if (!event.choices.some(c=>c.id===choice)) return state;
  const answer = choice.slice(4), obey = answer==="obey", object = answer==="object";
  const wife = _e(state), {history,firm} = wifeAuthority(wife);
  const memory = {last:answer, streak:obey?(history.streak||0)+1:0,
    patron:partner.customerName, day:state.day??1};
  let next = Fo({...state,pendingEvent:void 0},{...partner,barOrderAnswered:true,playerEngaged:false});
  next = W(next,person=>({...person,relationship:{...person.relationship,barOrders:memory}}));
  const doubleStandard = patronTone()==="commanding"
    ? '“And if I spent the evening with someone else?” you ask. '+wife.name+' doesn’t hesitate. “I’d expect you to remember your vows.”'
    : '“What if I did the same?” you ask. “Oh, I’d be terribly jealous,” she says with a smile.';
  const line = obey ? 'You step aside. ' + wife.name + ' nods and turns back to ' + partner.customerName + '.'
    : object && patronTone()!=="off" && socialWife(state,wife) ? doubleStandard
    : object ? '“I don’t like this,” you tell her. “I know,” she says. “It’s still my decision.”'
    : 'You give her no answer. ' + wife.name + ' waits a moment, then turns away.';
  next = Ge(Ge(next,event.text),line);
  next = et(next,{playerStatDeltas:{},wifeStatDeltas:{mood:obey?1:object?-2:-1},
    wifeTraitDeltas:{},trustDelta:obey?1:0,resentDelta:obey?-1:object&&firm?2:1});
  if (obey) next = Ll(next,{dominance:0.03});
  if (obey || object) next = Yt(next,obey?"permissive":"cold");
  if (obey && event.barOrder==="clean" && V0(next) && Qe(next)==="taproom") {
    return cne(_In(next),"clean_taproom");
  }
  return next;
}

// Once per shift she can speak first after a floor action. Never displace
// an active choice, urgent alert, ongoing job or the end of a scene.
function wifeCallsAcrossBar(state, action) {
  const partner = K(state);
  if (!partner) return roleOffer(state,action);
  if (!["wait","greet","serve","take_order"].includes(action.type) ||
      state.gameOver || state.pendingEvent || state.errandSession || state.alertQueue?.length ||
      Ji(state) || partner.playerEngaged || partner.barOrderAnswered || partner.afterglow ||
      partner.privateAsk || partner.askOfYou || partner.lookToYou || partner.characterId!==state.primaryCharacterId ||
      at(state)!=="taproom" || !Of(state) || !wifeHasFloor(state)) return state;
  const stage = P(partner), {history,firm} = wifeAuthority(_e(state));
  if (!firm || history.day===(state.day??1) || !(stage==="intimate" || mt(stage))) return state;
  return wifeResponds(state);
}
