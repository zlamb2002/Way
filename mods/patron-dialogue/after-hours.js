// A voluntary shift outfit uses the existing wardrobe and sanctioned edges.
// Keep the underlying garments, including any pre-shift adjustments.
function bareShift(state,person) {
  return E3(state) && !dt.getState().sfwMode && !state.gameOver &&
    [Xe,"tavern_second"].includes(person.id) && cY(state,person.id)>=18 &&
    OK(state,st)>=18 && wf(person) && !wlt(person) && !state.rescuePending &&
    ["taproom","kitchen"].includes(ue(state,person.id)) &&
    !["sleeping","away","passed_out","bathing"].includes(person.currentTask) &&
    uf(person)<70 && rn(person,"fear")<40 && rn(person,"disgust")<40;
}

function shiftDress(state) {
  let next=updateNight(state);
  for (const id of [Xe,"tavern_second"]) {
    const person=next.characters[id];
    if (!person) continue;
    const last=person.bareWork;
    if (K(next)?.characterId===id || Oe(next)?.characterId===id) continue;
    if (last && (!bareShift(next,person) || person.outfit!==last.outfit)) {
      next=Qt(next,id,c=>({...c,bareWork:undefined,
        clothes:c.outfit===last.outfit && IV(c)?last.clothes:c.clothes}));
    } else if (!last && !IV(person) && bareShift(next,person) && !person.outfitBeforeTryOn) {
      next=Qt(next,id,c=>({...c,bareWork:{outfit:c.outfit,clothes:c.clothes},
        clothes:{...zct(c.outfit,c.clothes),source:"self",setAtSlot:next.slot}}));
      next=Ly(next,id,person.name+" puts her clothes away for the shift. She’s working naked tonight.");
    }
  }
  return next;
}

function partyGuests(state) {
  const host=w(state);
  if (dt.getState().sfwMode || !["service","last_call","closed"].includes(state.phase) ||
      state.gameOver || state.pendingEvent || state.alertQueue?.length || state.errandSession ||
      state.rescuePending || wze(state.activeScene) || Ji(state) || state.partyNight===je(state.slot) ||
      !Ke(state) || me(state)!=="taproom" || host.retiredAtSlot!=null ||
      !(cY(state,host.id)>=18 && OK(state,st)>=18) || wlt(host) || host.stats.energy<25 ||
      Jo(state) || !dl(state)) return [];
  return state.customers.filter(p=>p.status==="drinking" && p.sex!=="f" &&
    !p.kinPersonId && !p.cameWith && !p.isResident && al(state,p) &&
    ue(state,p.id)==="taproom" && comfortableCompany(state,host,p) &&
    Zs(p,state.slot) && !Uvn(state,p.name).length && !yr(state,Vo(p)) &&
    !Q3(state,p).hardBlock);
}

function afterParty(state) {
  const guests=partyGuests(state);
  if (guests.length<2) return state;
  const base={...state,partyNight:je(state.slot)};
  const host=w(state), first=guests[0];
  const decline=()=>Ge(base,host.name+" takes a moment to ask around. There’s no agreement for a group tonight.");
  const others=guests.slice(1).filter(p=>Tw(state,Vo(p),Vo(first)));
  if (!others.length || !vyt(state,first).willing) return decline();
  let next=Us(base,first.id,undefined,host.name+" invites "+first.name+" to stay after closing.");
  const scene=K(next);
  if (!scene) return decline();
  const answer=Je(next,"sex_vaginal",{kind:"patron_request",activeCustomerId:first.id,
    comfortWithPatron:scene.elenaComfort,isReturning:wn(next,first.name),pressureLevel:0});
  if (answer.outcome!=="eager" || kp(answer)) return decline();
  // An invitation replaces the random approach roll. The normal group
  // checks still decide who shares, who joins, and which acts she accepts.
  next=Fo(next,or({...scene,afterParty:true,elenaInitiated:true,
    crowdPatronIds:others.map(p=>p.id)},"sex_patron"));
  for (const guest of others) {
    const current=K(next);
    if (!current || current.joinedPatronIds?.length>=3) break;
    next=OG(Fo(next,{...current,crowdPatronIds:[guest.id]}),true);
  }
  if (!K(next)?.joinedPatronIds?.length) return decline();
  const members=new Set([first.id,...K(next).joinedPatronIds]);
  next=Fo(next,{...K(next),crowdPatronIds:K(next).joinedPatronIds});
  next={...next,phase:"closed",customers:next.customers.map(p=>members.has(p.id)?
    {...p,hadInteractionThisVisit:true,stayTimer:Math.max(p.stayTimer??0,30)}:p)};
  return Ge(shiftDress(next),"The doors are locked. "+host.name+" starts an after-hours group encounter with "+
    gi(guests.filter(p=>members.has(p.id)).map(p=>p.name))+".");
}

function PartyButton({dispatch}) {
  const state=ne(s=>s.state);
  if (dt(s=>s.sfwMode) || state.partyNight===je(state.slot)) return null;
  const count=partyGuests(state).length;
  return u.jsx(Et,{label:state.phase==="closed"?"After-hours party":"Close for an after-party",
    description:count<2?"Needs your companion and two interested adult patrons free in the taproom.":
      "Invite a group to stay for sex. Once per night. The doors close only if everyone taking part agrees.",
    disabled:count<2,onClick:()=>dispatch({type:"after_party"})});
}
