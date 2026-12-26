// Keep ordinary female patrons on the game's person-to-person verb path.
// The separate wife/patron encounter engine assumes a male customer.
function livelyGuest(state,p) {
  return socialGuest(state,p) && !p.kinFemale && !p.isCollector && !p.husband &&
    !tw(p) && !["angry","annoyed"].includes(p.mood) && p.forceDecidedTonight!=="trouble" &&
    vi(state,p) && !state.characters[p.id] && !Uvn(state,p.name).length;
}

function guestCourtship(state,verb,actor,target,mode) {
  if (mode!=="ask" || !E3(state) || state.rescuePending ||
      !["flirt","hold_hand","kiss"].includes(verb.id) || target.kind!=="patron" ||
      !livelyGuest(state,target.customer)) return false;
  if (actor.kind==="player") return OK(state,st)>=18 && target.customer.sex==="f";
  return actor.kind==="patron" && actor.customer.sex==="f" && livelyGuest(state,actor.customer) &&
    target.customer.sex!=="f" && target.customer.intent!=="drink_only";
}

function guestInterest(p) {
  return Math.min(.95,.35+(p.charm??40)/250+(p.boldness??40)/300);
}

function guestWelcome(state,p) {
  if (p.sex!=="f" || !E3(state) || state.rescuePending || !livelyGuest(state,p) ||
      OK(state,st)<18 || Wo(p.name,state.slot,"welcome",Math.random)>=guestInterest(p)) return state;
  const ref={kind:"patron",name:p.name};
  const line=HSe(state,ref,st)>0 ?
    "“I came back for that smile. Have you got a minute for me tonight?”" :
    "“Do you spend the whole evening behind that bar, or can I tempt you over here?”";
  return j(Ql(state,ref,st,{liking:1,desire:3}),p.name+" saves the seat beside her. "+line);
}

// Let two unoccupied customers court each other between service events.
// The recipient answers through the normal verb roll. A refusal ends the
// attempt for this visit, and a kiss needs a prior reciprocated flirt.
function guestTurn(state) {
  if (!E3(state) || state.pendingEvent || state.gameOver || state.rescuePending ||
      state.eventsTonight>=T3 || K(state) || Oe(state) || state.errandSession ||
      state.alertQueue?.length || Zu(state,"taproom")!=="openly") return state;
  const room=state.customers.filter(p=>p.status==="drinking" && !p.courtingDone &&
    !p.hadInteractionThisVisit && !yr(state,{kind:"patron",name:p.name}) && livelyGuest(state,p));
  for (const woman of room) {
    if (woman.sex!=="f" || state.slot-woman.arrivedAtSlot<3) continue;
    const last=woman.courting;
    if (last && state.slot-last.slot<8) continue;
    const from={kind:"patron",name:woman.name};
    const man=room.find(p=>p.sex!=="f" && (!last || last.id===p.id) &&
      (!p.courting || p.courting.id===woman.id) && ["interested","flirt_curious"].includes(p.intent));
    if (!man || Wo(woman.name,state.slot,"court",Math.random)>=guestInterest(woman)*.15) continue;
    const to={kind:"patron",name:man.name}, verb=last?"kiss":"flirt";
    if (qpn(state,verb,from,to,"ask")!==null) continue;
    const before=HSe(state,to,from);
    const next=vg(state,verb,from,to,"ask");
    const done=!!last || HSe(next,to,from)<=before;
    return {...next,eventsTonight:next.eventsTonight+1,customers:next.customers.map(p=>
      p.id!==woman.id && p.id!==man.id ? p : {...p,courtingDone:done,
        courting:{id:p.id===woman.id?man.id:woman.id,slot:state.slot}})};
  }
  return state;
}

function willingCompany(state,wife,guest) {
  return socialWife(state,wife) && comfortableCompany(state,wife,guest);
}

function comfortableCompany(state,wife,guest) {
  return initiativeGuest(state,wife,guest) && !guest.kinFemale &&
    !guest.isCollector && !guest.husband && !tw(guest) && !state.rescuePending &&
    !["angry","annoyed"].includes(guest.mood) && guest.forceDecidedTonight!=="trouble" &&
    ["interested","flirt_curious"].includes(guest.intent) && uf(wife)<70 &&
    rn(wife,"fear")<40 && rn(wife,"disgust")<40 &&
    !["passed_out","sleeping","asleep"].includes(wife.currentTask);
}

function eagerCompany(state,person,request) {
  if (request.kind!=="patron_request" || request.pressureLevel>0 || request.heJustSaidNo ||
      request.comfortWithPatron<30 || !request.activeCustomerId) return false;
  const guest=state.customers.find(p=>p.id===request.activeCustomerId);
  const scene=K(state);
  if (scene?.customerId===request.activeCustomerId && (scene.wasPressuredIntoStage ||
      scene.hasBeenRefused || scene.pressureLevel>0 || scene.coercedSinceSlot!=null ||
      scene.pretextOblivious || scene.elenaComfort<30)) return false;
  return willingCompany(state,person,guest);
}

function warmReception(state,id,choice,traits) {
  const guest=state.customers.find(p=>p.id===id);
  return choice==="let_handle" && willingCompany(state,w(state),guest) ? "warm" : fWe(choice,traits);
}

function assertiveApproach(state,context) {
  if (K(state) || !E3(state) || me(state)!=="taproom" || !socialWife(state,w(state))) return;
  const options=context.drinkingPatrons.filter(p=>!p.hadInteractionThisVisit &&
    (!p.courting || p.courtingDone || state.slot-p.courting.slot>=20) && willingCompany(state,w(state),p) && !Uvn(state,p.name).length &&
    !yr(state,{kind:"patron",name:p.name}));
  return nm(state,options);
}

function takeInitiative(state,guest) {
  let next=aMe(state,guest);
  if (!K(next) || K(next).customerId!==guest.id) return {state:next,event:null};
  next=W(next,c=>({...c,lastActionDrive:"desire"}));
  if (Zu(next,"taproom")==="openly" && patronTone()!=="off") {
    const lines=patronTone()==="teasing" ?
      ["“You can stop saving me a seat, love. I’ve found one.”","“That’s your jealous face, isn’t it? I was hoping you’d notice.”"] :
      ["“Watch closely, husband. I’m the one asking him to stay.”",
       "“I want "+guest.name+"’s company tonight. You can have my share of the chores.”",
       "“There’s that look again. I could have waited until you left, but I wanted you to see me choose him.”"];
    const line=initiativeLine(next,guest,lines);
    next=Zo(j(next,w(next).name+" catches your eye. "+line),YZ(line));
  }
  return {state:next,event:null};
}

function enjoyedMeeting(state,scene,guest,end) {
  return socialWife(state,w(state)) && goodMeeting(state,scene,guest,end);
}

function goodMeeting(state,scene,guest,end) {
  return initiativeGuest(state,w(state),guest) &&
    ["patron_climax","patron_satisfied","patron_satisfied_chat"].includes(end) &&
    !scene.wasPressuredIntoStage && !scene.hasBeenRefused && !scene.pretextOblivious &&
    scene.coercedSinceSlot==null && !(scene.pressureLevel>0) && !state.rescuePending &&
    sO(scene,guest)==="good";
}
