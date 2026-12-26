// Familiarity with an audience belongs to this companion, not the building.
// The player and the current participants don't count as onlookers.
// Only the two resident companions get this location preference. Other
// companions need a strong existing preference or both social traits.
function outgoingOnFloor(person) {
  const traits=Y(person);
  return wf(person) || (traits.openness>=65 && traits.confidence>=55);
}

function floorAudience(state,wife,guest) {
  if (!E3(state) || dt.getState().sfwMode || !guest || guest.kinPersonId ||
      guest.sex==="f" || ![Xe,staffId].includes(wife.id) ||
      !(cY(state,wife.id)>=18 && OK(state,st)>=18) ||
      !(independentWife(state,wife.id) || outgoingOnFloor(wife)) || wlt(wife) || ue(state,wife.id)!=="taproom" ||
      ue(state,guest.id)!=="taproom" || !comfortableCompany(state,wife,guest)) return [];
  return Xs(state,guest.id,"taproom").filter(p=>socialGuest(state,p) && vi(state,p));
}

function floorLevel(wife) {
  const nights=taproomMemory(wife).floorNights??0;
  return nights>=2?3:nights>=1?2:1;
}

function comfortableOnFloor(state,scene,wife) {
  if (!scene || !Fr(scene) || (scene.characterId??state.primaryCharacterId)!==wife.id ||
      at(state)!=="taproom" || scene.deal || scene.abed || scene.pretextOblivious ||
      scene.hasBeenRefused || scene.wasPressuredIntoStage || scene.coercedSinceSlot!=null ||
      scene.pressureLevel>0 || scene.waitsForHim || !(scene.elenaComfort>=40)) return false;
  const guest=state.customers.find(p=>p.id===scene.customerId);
  return floorAudience(state,wife,guest).length>0;
}

// Only soften the audience component. The native engine still scores
// the act and the patron separately, and still knows who saw it.
function floorVisibility(state,opts,wife,penalty) {
  const scene=K(state);
  if (!penalty || !scene || opts.activeCustomerId!==scene.customerId ||
      (opts.room && opts.room!=="taproom") || opts.otherWitnesses===0 ||
      !comfortableOnFloor(state,scene,wife)) return penalty;
  const base=[1,.40,.18,.05][floorLevel(wife)];
  const {show}=initiativeProfile(wife);
  const ease=show*.07+Math.max(0,wife.affinities?.exhibition??0)*.05;
  return penalty*Math.max(.025,base-ease);
}

function prefersFloor(state,scene) {
  const wife=_e(state);
  if (!comfortableOnFloor(state,scene,wife)) return false;
  const level=floorLevel(wife);
  return level===3 || outgoingOnFloor(wife) ||
    (level===2 && Y(wife).openness>=50);
}

// An invitation to change rooms is not an agreement to go further.
// Decline the move once and leave both characters' next decisions intact.
function declinePrivateRoom(state,scene,ask) {
  const next=s_(k3e(state,scene,ask));
  if (Zu(state,"taproom")!=="openly") return next;
  const wife=_e(next), name=scene.customerName;
  const line=patronTone()==="off" ? " declines the invitation to leave the taproom." :
    patronTone()==="teasing" ? " smiles at "+name+". “Why leave? We’ve got the best seats in the house.”" :
    " shakes her head. “I’m staying right here, "+name+". You can stay with me if you like.”";
  return j(next,wife.name+line);
}

function rememberFloor(state,scene,guest,room) {
  if (room!=="taproom" || !Fr(scene) || !guest || scene.deal || scene.abed) return state;
  const wife=w(state), last=wife.lastPatronContext, memory=taproomMemory(wife), night=je(state.slot);
  if (memory.floorNight===night || (memory.floorNights??0)>=4 ||
      last?.createdAtSlot!==state.slot || last.patronName!==guest.name ||
      ee.indexOf(last.maxStage)<ee.indexOf("flirting") ||
      !goodMeeting(state,scene,guest,last.endReason) ||
      !floorAudience(state,wife,guest).length) return state;
  const floorNights=(memory.floorNights??0)+1;
  const next=saveTaproom(state,wife,{floorNights,floorNight:night});
  if (!last.playerWitnessed || Zu(state,room)!=="openly" || patronTone()==="off") return next;
  if (floorNights===2) return j(next,wife.name+" notices the next table watching. This time she smiles back.");
  if (floorNights===4) return j(next,wife.name+" pulls another chair up to the busiest table. “I like it out here. Let them look.”");
  return next;
}

// Increase chances of ordinary approaches, not the crowd's ability to
// join an ongoing encounter. Drink-only guests keep their original intent.
function floorAttention(state,guest) {
  const wife=w(state);
  if (K(state) || guest.status!=="drinking" || guest.hadInteractionThisVisit ||
      !floorAudience(state,wife,guest).length) return 1;
  return [1,1.1,1.25,1.5][floorLevel(wife)];
}
