// The cover pays for entry. Social decisions still use the usual encounter gates.
const nightCover=10;
function nightWilling(state,id) {
  const c=state.characters[id];
  return !!c && c.retiredAtSlot==null && cY(state,id)>=18 && OK(state,st)>=18 &&
    wf(c) && Y(c).openness>=65 && !wlt(c) && c.stats.energy>=25 &&
    !["sleeping","asleep","away","passed_out"].includes(c.currentTask) &&
    uf(c)<70 && rn(c,"fear")<40 && rn(c,"disgust")<40;
}
function nightCrew(state) {
  if (dt.getState().sfwMode || state.gameOver || state.rescuePending) return [];
  return [Xe,staffId].filter(id=>nightWilling(state,id));
}
function openAdultsNight(state) {
  if (state.phase!=="prep" || state.pendingEvent || state.errandSession || wze(state.activeScene)) return state;
  const hosts=nightCrew(state);
  if (!hosts.length) return state;
  const opened=PIn({...state,adultsNight:{day:state.day,hosts,paid:[]}});
  return Ge(opened,gi(hosts.map(id=>opened.characters[id].name))+" on the floor tonight. The sign reads “Adults only · 10 coins at the door.”");
}
function nightLive(state) {
  return !!state?.adultsNight && state.adultsNight.day===state.day && E3(state) &&
    !dt.getState().sfwMode && !state.rescuePending && !state.gameOver &&
    state.adultsNight.hosts.some(id=>nightWilling(state,id));
}
function updateNight(state,stop) {
  const event=state.adultsNight;
  if (!event) return state;
  if (!nightLive(state) && (!E3(state)||event.day!==state.day))
    return {...state,adultsNight:undefined};
  const hosts=nightLive(state)?event.hosts.filter(id=>id!==stop&&nightWilling(state,id)):[];
  if (hosts.length===event.hosts.length) return state;
  const left=event.hosts.filter(id=>!hosts.includes(id)).map(id=>state.characters[id]?.name??"A host");
  return Ge({...state,adultsNight:hosts.length?{...event,hosts}:undefined},
    gi(left)+" finished hosting for tonight."+(hosts.length?"":" The cover is lifted. Regular service continues."));
}
function nightBoost(state,p) {
  const id=state.primaryCharacterId;
  if (!nightLive(state)||!state.adultsNight.hosts.includes(id)||!nightWilling(state,id)||
      ue(state,id)!=="taproom" || (p && (!state.adultsNight.paid.includes(p.name) ||
      !comfortableCompany(state,w(state),p)))) return 1;
  return 2;
}
function nightDraw(state) {
  return nightLive(state)?1.25+.1*(state.nightFollowing??0):1;
}
function nightAdmits(state,p) {
  return !nightLive(state) || (socialGuest(state,p) &&
    (state.adultsNight.paid.includes(p.name)||p.walletGold>=nightCover));
}
function nightSeat(state,p) {
  const seated=Zi(state,p,"taproom");
  if (!nightLive(state)||state.adultsNight.paid.includes(p.name)) return seated;
  const charge=Ms(seated,p.id,nightCover);
  if (charge.paid!==nightCover) return state;
  const paid=[...state.adultsNight.paid,p.name];
  const success=paid.length===4;
  let next=ho(charge.state,"admissions",charge.paid);
  next={...next,adultsNight:{...state.adultsNight,paid}};
  if (success) next={...next,nightFollowing:Math.min(5,(state.nightFollowing??0)+1),
    tavernReputation:{...next.tavernReputation,notoriety:Math.min(100,next.tavernReputation.notoriety+2)}};
  return Ly(next,"taproom",p.name+" pays the 10-coin cover."+
    (success?" Four through the door. Word will bring a bigger crowd next time.":""));
}
function AdultsNightControls({dispatch}) {
  const state=ne(s=>s.state),safe=dt(s=>s.sfwMode);
  if (safe) return null;
  if (state.phase==="prep") {
    const names=nightCrew(state).map(id=>state.characters[id].name);
    return u.jsx(Et,{label:"Adults-Only Tavern Night",time:os.open_tavern,secondary:true,
      disabled:!names.length,description:names.length?
        "Open with "+gi(names)+". 10 coins per guest. Invitations are optional.":
        "Needs a willing adult exhibitionist with 65 openness and 25 energy.",
      onClick:()=>dispatch({type:"open_tavern",adultsOnly:true})});
  }
  if (!nightLive(state)) return null;
  const {hosts,paid}=state.adultsNight;
  return u.jsxs("div",{children:[u.jsx(Ui,{children:"Adults only · "+paid.length+" admitted · "+paid.length*nightCover+"g"}),
    ...hosts.map(id=>u.jsx(Et,{secondary:true,label:"Let "+state.characters[id].name+" finish hosting",
      description:hosts.length===1?"Lift the cover and continue regular service.":"The other host can continue.",
      onClick:()=>dispatch({type:"finish_hosting",id})},id))]});
}
