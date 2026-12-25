const staffId="tavern_second";
const staffRoles=_Y.filter(r=>["child","sibling","childhood_friend","employee"].includes(r.id));
const staffDuties={auto:"Help wherever needed",floor:"Serve customers",clean:"Clean tables",cook:"Cook food"};

function addStaff(state,pick) {
  const base=pick && G_(pick.id);
  if (!base || state.characters[staffId] || !staffRoles.some(r=>r.id===pick.role) ||
      Object.values(state.characters).some(c=>c.archetypeId===base.id || c.name===base.name)) return state;
  const member=TV(base,{id:staffId,day:state.day,commitment:ps(pick.role)});
  let next={...state,characters:{...state.characters,[staffId]:member}};
  next=Wy(next,st,{kind:"character",id:staffId},pick.role);
  next=VX(is(next,staffId,"taproom"));
  const age=Math.max(18,cY(next,staffId)??18);
  next=Qt(next,staffId,c=>({...c,age}));
  // Keep the player's age consistent when the engine changes character focus.
  const playerAge=OK(state,st)??18;
  next={...next,player:{...next.player,age:pick.role==="child"?Math.max(playerAge,age+18):playerAge},rngState:xu()};
  if (next.phase==="bedroom") next=staffBedtime(next);
  return Ge(next,member.name+" joins you at the tavern as your "+Gp(pick.role).roleNoun+".");
}

function staffMorning(state) {
  return state.characters[staffId]?is(state,staffId,"taproom"):state;
}
function staffPay(state) {
  return state.characters[staffId]&&!state.gameOver?Rt(state,staffId,xIn):state;
}
// Restrict only the list of available jobs. Her needs, decisions and the
// duration and effects of each action still come from the tavern simulation.
function staffJobs(state,jobs) {
  const duty=w(state).staffDuty;
  if (!duty || duty==="auto") return jobs;
  const matches=jobs.filter(job=>duty==="floor"?["serve","greet","take_order"].includes(job.id):job.id===duty);
  return matches.length?matches:jobs;
}

function canRecruit(state) {
  return !state.gameOver && !state.pendingEvent && !state.errandSession &&
    !wze(state.activeScene) && !state.rescuePending;
}
function staffAction(state,action) {
  if (state.gameOver) return state;
  if (action.type==="staff_recruit") return canRecruit(state)?addStaff(state,action.pick):state;
  if (!state.characters[staffId] || ![Xe,staffId].includes(action.member) ||
      !Object.hasOwn(staffDuties,action.duty)) return state;
  return Qt(state,action.member,c=>({...c,staffDuty:action.duty}));
}

function StaffPanel({creating=false,first}) {
  const started=ne(s=>s.started), state=ne(s=>s.state), pending=ne(s=>s.staffPick);
  const [draft,edit]=X.useState(null);
  if (!creating && !started) return null;
  const pick=creating?pending:draft;
  const second=!creating&&state.characters[staffId];
  const taken=creating?[first]:Object.values(state.characters);
  const available=zo.filter(a=>!taken.some(c=>c&&(c.id===a.id||c.archetypeId===a.id||c.name===a.name)));
  const selected=available.find(a=>a.id===pick?.id);
  const update=value=>creating?ne.setState({staffPick:value}):edit(value);
  const select=(title,value,list,change)=>u.jsxs("label",{className:"block text-sm text-stone-300 mt-2",children:[
    title,u.jsx("select",{"aria-label":title,className:"block mt-1 p-2 w-full rounded border border-stone-600 bg-stone-900 text-base text-amber-100",
      value,onChange:event=>change(event.target.value),children:list.map(([id,text])=>u.jsx("option",{value:id,children:text},id))})]});
  const safe=canRecruit(state);
  const commit=ne.getState().dispatch;
  return u.jsxs("section",{className:"mb-5 p-3 border border-stone-700 rounded-lg bg-stone-800/40",children:[
    u.jsx("h3",{className:"text-amber-300 font-medium",children:second?"Tavern staff":"Second companion"}),
    second?[state.primaryCharacterId,staffId].map(id=>{
      const c=state.characters[id];
      return u.jsxs("div",{className:"my-2 border-t border-stone-700 pt-2",children:[
        u.jsx("div",{children:c.name+" · "+Gp(fo(state,id)).roleNoun+" · "+c.currentTask.replaceAll("_"," ")}),
        select(c.name+"’s priority",c.staffDuty??"auto",Object.entries(staffDuties),
          duty=>commit({type:"staff_duty",member:id,duty}))]},id);
    }):u.jsxs(u.Fragment,{children:[
      select("Second companion",selected?.id??"",[["","None"],...available.map(a=>[a.id,a.name])],
        id=>update(id?{id,role:pick?.role??"child"}:null)),
      creating&&pick&&!selected&&u.jsx("p",{className:"text-amber-300 text-sm",children:"Choose a different companion to bring two people."}),
      selected&&select("Her relationship to you",pick.role,staffRoles.map(r=>[r.id,r.label]),role=>update({...pick,role})),
      selected&&u.jsx("p",{className:"text-xs text-stone-400 mt-2",children:pick.role==="employee"?
        "Paid "+Mv("employee").weeklyWage+"g per week.":pick.role==="child"?
        "Adult daughter. Your age will be raised if needed to keep an 18-year age gap.":"Helps with tavern work."}),
      !creating&&selected&&(safe?u.jsx("button",{className:"mt-3 w-full rounded bg-amber-700 text-white p-2",
        onClick:()=>commit({type:"staff_recruit",pick}),children:"Recruit "+selected.name}):
        u.jsx("p",{children:"Finish the current event or outing before recruiting."}))
    ]}),
    u.jsx("p",{className:"text-stone-400 text-xs mt-2",children:second?
      "When their preferred work is done, both help with other jobs.":"Optional. Set work priorities in Settings."})
  ]});
}

function staffRoomName(state) {
  const member=state.characters[staffId];
  return member?member.name+"’s room":"Staff room";
}

function staffBedtime(state) {
  const member=state.characters[staffId];
  if (!member || ["away","at_market","passed_out"].includes(member.currentTask) ||
      K(state)?.characterId===staffId || Oe(state)?.characterId===staffId ||
      vd(state,ue(state,staffId)) || state.rescuePending) return state;
  return Rt(state,staffId,s=>{
    if (member.currentTask==="sleeping" || member.retiredAtSlot!=null)
      return ue(s,staffId)===An(s)?s:Ct(s,An(s));
    return Sy(s,"night_over");
  });
}

function restoreStaffRoom(state) {
  if (!state?.characters?.[staffId] || state.locations?.staff_room) return state;
  const next={...state,locations:{...state.locations,staff_room:{occupants:[]}}};
  if (next.pendingEvent || wze(next.activeScene)) return next;
  if (next.phase==="bedroom") return staffBedtime(next);
  return ue(next,staffId)==="elena_room"?is(next,staffId,"staff_room"):next;
}

function staffKnock(state) {
  if (!state.characters[staffId] || !mH(state)) return state;
  return Rt(state,staffId,s=>LYe(qTn(s,"staff_room")));
}

function StaffRoom({dispatch}) {
  const state=ne(s=>s.state);
  return u.jsx(Ejn,{dispatch,room:"staff_room",wife:state.characters[staffId],wifeLoc:ue(state,staffId)});
}

function StaffDoor({dispatch}) {
  const state=ne(s=>s.state), member=state.characters[staffId];
  if (!member || !mH(state)) return null;
  return u.jsx(Et,{label:"Knock on "+member.name+"’s door",description:"See if she’s in her room.",
    onClick:()=>dispatch({type:"knock_on_door",room:"staff_room"})});
}
