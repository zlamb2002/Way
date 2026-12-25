// Per-spouse memory. Customer IDs change with each visit, just as they do
// for the native patron records. Keep only the most recent names.
function taproomMemory(wife) {
  return wife.relationship.taproom ?? {regulars:[],heard:[],remarks:0,objections:0};
}
function saveTaproom(state,wife,patch) {
  return Qt(state,wife.id,c=>({...c,relationship:{...c.relationship,
    taproom:{...taproomMemory(c),...patch}}}));
}
function socialWife(state,wife) {
  return wife && independentWife(state,wife.id) && cY(state,wife.id)>=18 &&
    OK(state,{kind:"player"})>=18;
}
function socialGuest(state,p) {
  return p && !p.kinPersonId && !(p.age<18) && OK(state,{kind:"patron",name:p.name})>=18;
}
function taproomAudience(state,exclude) {
  return xi(state,"taproom",[exclude]).filter(p=>vi(state,p)&&socialGuest(state,p));
}
function rememberListeners(memory,people) {
  return [...new Set([...people.map(p=>p.name),...memory.heard])].slice(0,48);
}

// Called before the dialogue visibility check. A private meeting gives
// the participant a memory, but nobody else hears about it.
function patronMemory(state,encounter,guest) {
  const wife=w(state), last=wife.lastPatronContext;
  if (!socialWife(state,wife) || !socialGuest(state,guest) || !Fr(encounter) ||
      last?.createdAtSlot!==state.slot || last.patronName!==guest.name ||
      !["patron_satisfied","patron_climax"].includes(last.endReason) ||
      !(mt(last.maxStage)||last.maxStage==="intimate") || encounter.pressureLevel>0 ||
      encounter.wasPressuredIntoStage || encounter.coercedSinceSlot!=null ||
      encounter.hasBeenRefused || encounter.pretextOblivious || state.rescuePending ||
      sO(encounter,guest)!=="good") return state;
  const memory=taproomMemory(wife), night=je(state.slot);
  const prior=memory.regulars.find(r=>r.name===guest.name);
  if (prior?.night===night) return state;
  const entry={name:guest.name,night,count:Math.min(3,(prior?.count??0)+1)};
  return saveTaproom(state,wife,{regulars:[entry,...memory.regulars.filter(r=>r.name!==guest.name)].slice(0,32)});
}

function familiarGuest(state,name) {
  if (!state) return;
  const wife=w(state);
  if (!socialWife(state,wife)) return;
  return taproomMemory(wife).regulars.find(r=>r.name===name && r.night<je(state.slot));
}
function familiarBoldness(state,record) {
  if (!state || record.turnedOut || record.sex==="f" || !socialGuest(state,record)) return 0;
  return (familiarGuest(state,record.name)?.count??0)*3;
}

// One public remark a shift, and only when a third party can hear it.
function publicRemark(state,guest,location) {
  const wife=w(state), memory=taproomMemory(wife), night=je(state.slot);
  if (location!=="taproom" || !E3(state) || !socialWife(state,wife) ||
      !wifeAuthority(wife).public || memory.remarkNight===night || !socialGuest(state,guest) ||
      !memory.regulars.some(r=>r.name===guest.name && r.night===night)) return;
  const audience=taproomAudience(state,guest.id);
  if (!audience.length) return;
  const lines=patronTone()==="teasing" ? [
    "“My husband keeps an excellent eye on my table. If only he watched the stew so closely.”",
    "“There’s that look again. Shall we put a chair here for you, love?”",
    "“A round of applause for my husband. He’s lasted all evening without pulling up a chair.”"
  ] : [
    "“You can stop hovering, husband. Everyone’s seen you waiting for my attention.”",
    "“If you’re wondering who’s in charge here, watch how quickly my husband finds a table to wipe.”",
    "“When he says ‘our tavern,’ he means I decide and he fetches the drinks.”"
  ];
  if (floorLevel(wife)===3 && floorAudience(state,wife,guest).length) {
    if (patronTone()==="teasing") lines.unshift(
      "“They’ve moved the stools round to face us, love. You might as well sell tickets.”",
      "“I think my husband’s forgotten whose round it is. Can you blame him?”");
    else lines.unshift(
      "“Husband, take the orders. If anyone wants my company, they can come and ask me here.”",
      "“Leave that chair free. I’m choosing my next dance partner, and you’re still on duty.”",
      "“You can put the key away, husband. I’ve got the best table in the house.”");
  }
  const line=lines[memory.remarks%lines.length];
  const text=wife.name+" turns to the next table. "+line+" "+audience[0].name+" looks down into a cup to hide a grin.";
  return {text,state:saveTaproom(state,wife,{remarks:memory.remarks+1,remarkNight:night,
    heard:rememberListeners(memory,[guest,...audience])})};
}

// Run only after a successful greeting or order. A witness can retell a
// remark on a later shift to one actual listener, once per night.
function tableTalk(state,guest,greeting) {
  const wife=w(state), memory=taproomMemory(wife), night=je(state.slot);
  if (!E3(state) || !socialWife(state,wife) || patronTone()==="off" ||
      Zu(state,"taproom")!=="openly" || !socialGuest(state,guest) || state.rescuePending) return state;
  if (greeting && guest.sex==="f") state=guestWelcome(state,guest);
  const shared=roleHistory(wife);
  if (greeting && approvedRegular(state,wife,guest) && memory.greetingNight!==night &&
      (shared.partners.includes(guest.name)||state.player.borrowedApronNight===night)) {
    const remark=state.player.borrowedApronNight===night ?
      "“I recognize that ribbon. Are you looking after my table tonight?”" :
      "“There you are. I was hoping we’d get a little time together again.”";
    return j(saveTaproom(state,wife,{greetingNight:night}),guest.name+" smiles at you. "+remark);
  }
  const regular=familiarGuest(state,guest.name);
  if (greeting && regular && me(state)==="taproom" && memory.greetingNight!==night) {
    const line=regular.count===1 ? "“Save me the seat near "+wife.name+", will you?”" :
      "“You know my usual seat by now.” "+guest.name+" waves to "+wife.name+" before you can answer.";
    return j(saveTaproom(state,wife,{greetingNight:night}),guest.name+" walks past the empty stools. "+line);
  }
  if (memory.gossipNight===night || night-memory.remarkNight>7 || !(memory.remarkNight<night) || !memory.heard.includes(guest.name)) return state;
  const others=taproomAudience(state,guest.id);
  const listener=others.find(p=>!memory.heard.includes(p.name))??others[0];
  if (!listener) return state;
  const line=memory.heard.includes(listener.name) ? "“Still think he’s the one who runs the place?”" :
    memory.remarks===1 ? "“See the keeper? His wife had the whole table laughing at him the other night.”" :
    "“If you want a decision here, ask "+wife.name+". Her husband’s good for a drink, though.”";
  return j(saveTaproom(state,wife,{gossipNight:night,heard:rememberListeners(memory,[listener])}),
    guest.name+" leans toward "+listener.name+". "+line);
}

// Executed after the native verb's availability and refusal checks.
function witnessedFlirt(state,ctx) {
  const start=ctx.state;
  if (ctx.a.kind!=="player" || ctx.room!=="taproom" || !E3(start) ||
      Zu(start,ctx.room)!=="openly" || start.rescuePending || state.gameOver) return state;
  const target=ctx.t;
  if (target.kind==="patron" ? !socialGuest(state,target.customer) :
      target.kind!=="character" || !(cY(state,target.id)>=18)) return state;
  const night=je(start.slot);
  const witness=Object.values(start.characters).find(c=>c.id!==target.id && socialWife(start,c) &&
    ue(start,c.id)===ctx.room && !["passed_out","sleeping","asleep"].includes(c.currentTask));
  if (!witness || (target.kind==="patron" && approvedRegular(start,witness,target.customer))) return state;
  const wife=state.characters[witness.id];
  if (!wife) return state;
  const memory=taproomMemory(wife);
  if (memory.objectionNight===night) return state;
  let next=saveTaproom(state,wife,{objectionNight:night,objections:memory.objections+1});
  next=et(next,{...St(),targetCharacterId:wife.id,wifeStatDeltas:{mood:-2},
    resentDelta:memory.objections?2:1,trustDelta:-1});
  const line=patronTone()==="off" ? " looks displeased at your flirting." :
    patronTone()==="teasing" ? " lifts an eyebrow. “Trying to follow my example, love? I’d rather you didn’t.”" :
    memory.objections ? " sets down her cup. “We’ve had this conversation. I expect you to be faithful.”" :
    " catches your eye. “I choose my company. You made me a promise, husband, and I expect you to keep it.”";
  return j(next,wife.name+line);
}
