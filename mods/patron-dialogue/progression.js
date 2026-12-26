// Control is signed (-2 to 2). Keep the existing dominant/latent cutoff
// and apply the stronger tiers at 50%, 70% and 90% of positive Control.
function initiativeProfile(person) {
  const control=person.affinities?.dominance??0;
  const traits=person.latentTraits??[];
  const has=id=>traits.includes(id);
  const level=control>1.8?4:control>1.4?3:control>1?2:
    control>.3||has("latent_dominant")?1:0;
  const show=Number(has("latent_exhibitionist"))+Number(has("public_thrill_seeker"));
  const jealous=has("enjoys_making_him_jealous");
  const count=show+Number(jealous)+Number(has("likes_cheating"))+Number(has("latent_dominant"));
  const synergy=count*(count-1)/2;
  return {level,show,jealous,synergy};
}

// Resolve from the visitor's own circle, never from a name or generation.
function visitingRelative(state,person,guest) {
  if (!guest?.kinPersonId || guest.kinOf!==person.id || guest.kinFemale ||
      guest.age<18 || !(cY(state,person.id)>=18)) return false;
  const circle=jn(state,person.id);
  const visitor=circle?.persons.find(p=>p.id===guest.kinPersonId);
  if (!visitor?.alive || visitor.sex!=="m" || !(exe(state,person.id,visitor)>=18) ||
      !state.visitingPeople?.some(v=>v.of===person.id && v.personId===visitor.id &&
        v.arrivedSlot<=state.slot && state.slot<v.leaveAtSlot)) return false;
  return ["parent","sibling"].includes(gr(state,circle,visitor));
}

function initiativeGuest(state,person,guest) {
  if (!guest?.kinPersonId) return socialGuest(state,guest);
  const stats=Y(person);
  return stats.openness>=75 && stats.libido>=75 && visitingRelative(state,person,guest);
}

function approachWeight(state) {
  const wife=w(state);
  if (!socialWife(state,wife)) return nightBoost(state);
  const {level,synergy,show,jealous}=initiativeProfile(wife);
  const audience=Zu(state,"taproom")==="openly";
  const floor=floorLevel(wife)>1 && !K(state) && state.customers.some(p=>
    p.status==="drinking" && !p.hadInteractionThisVisit && floorAudience(state,wife,p).length)
    ? floorLevel(wife)-1 : 0;
  return nightBoost(state)*(2+floor*.6+(level-1)*.35+synergy*.12+(audience && jealous ? .6 : 0)+show*.15);
}

function initiativeBonus(scene,guest,person,state) {
  if (!guest || !Fr(scene) || scene.customerId!==guest.id || scene.elenaComfort<30 ||
      scene.pressureLevel>0 || scene.hasBeenRefused || scene.wasPressuredIntoStage ||
      scene.coercedSinceSlot!=null || scene.pretextOblivious || scene.waitsForHim ||
      !willingCompany(state,person,guest)) return 0;
  const {level,synergy,show,jealous}=initiativeProfile(person);
  const publicRoom=ue(state,person.id)==="taproom";
  return 3*level+synergy+(publicRoom?2*show:0)+
    (jealous&&Zu(state,ue(state,person.id))==="openly"?4:0);
}

// Use the native affinity curve and remember the shift in the relationship.
// A series of continuations in one evening cannot farm growth.
function learnInitiative(state,scene,guest) {
  const wife=w(state), last=wife.lastPatronContext, night=je(state.slot);
  if (!last || last.createdAtSlot!==state.slot || last.patronName!==guest?.name ||
      wife.relationship.initiativeNight===night || !Fr(scene) ||
      !(scene.elenaInitiated||scene.selfEscalatedToStage) ||
      !(mt(last.maxStage)||last.maxStage==="intimate") ||
      !enjoyedMeeting(state,scene,guest,last.endReason)) return state;
  const profile=initiativeProfile(wife);
  const deltas={dominance:.04+.004*profile.synergy};
  if (last.playerWitnessed && profile.show) deltas.exhibition=.025*profile.show;
  return W(Ll(state,deltas),c=>({...c,relationship:{...c.relationship,initiativeNight:night}}));
}

function initiativeLine(state,guest,lines) {
  const {level,jealous,show}=initiativeProfile(w(state));
  const extra=[];
  if (patronTone()==="commanding") {
    if (jealous && level>=2) extra.push("“You always know when I’ve chosen someone. You start polishing the same glass twice.”");
    if (level===4) extra.push("“You’re on last orders. I’m spending the evening with "+guest.name+". You can stop waiting for me.”");
    if (level===3) extra.push("“I saved you a place, husband. Behind the bar.”");
    if (show && level===2) extra.push("“Let them look. I’m tired of pretending I came over here to take his order.”");
  }
  return Gn(state,[...extra,...lines]);
}
