// The wife's invitations use the native ask panel. Keep her agreement
// separate from each patron's answers and the player's own bond with him.
function roleHistory(wife) {
  return wife.relationship.roleReversal ?? {stage:0,partners:[],answers:[]};
}

function roleReady(state,wife) {
  const a=Y(wife), f=wife.affinities??{};
  const interest=(a.libido+a.openness)/2+10*(f.dominance??0)+
    5*(f.exhibition??0)+5*(f.taboo??0);
  return socialWife(state,wife) && interest>=65 &&
    taproomMemory(wife).regulars.reduce((sum,r)=>sum+r.count,0)>=2;
}

function roleGuest(state,p) {
  return p && p.sex!=="f" && !p.kinFemale && !p.isCollector && socialGuest(state,p) &&
    !p.husband && !p.cameWith && !tw(p) && p.forceDecidedTonight!=="trouble" &&
    !["angry","annoyed"].includes(p.mood) && !state.characters[p.id] &&
    ["flirt_curious","interested"].includes(p.intent) && !state.rescuePending &&
    vi(state,p) && !Uvn(state,p.name).length && !dt.getState().sfwMode;
}

function approvedRegular(state,wife,p) {
  const history=roleHistory(wife);
  return !history.closed && history.stage>=2 && fo(state,wife.id)==="spouse" &&
    cY(state,wife.id)>=18 && OK(state,st)>=18 && roleGuest(state,p) &&
    (history.partners.includes(p.name) || taproomMemory(wife).regulars.some(r=>r.name===p.name));
}

// Only the ask versions of these social verbs become available.
function sharedVerb(ctx) {
  return ctx.a.kind==="player" && ctx.t.kind==="patron" && ctx.mode==="ask" &&
    ctx.room==="taproom" && E3(ctx.state) && ["flirt","hold_hand","kiss"].includes(ctx.verb.id) &&
    approvedRegular(ctx.state,w(ctx.state),ctx.t.customer);
}

function rememberReply(state,ctx,reply) {
  if (!sharedVerb(ctx)) return state;
  const name=ctx.t.customer.name;
  return W(state,wife=>{
    const old=roleHistory(wife);
    const partners=reply==="yes" ? [name,...old.partners.filter(x=>x!==name)].slice(0,16) : old.partners;
    return {...wife,relationship:{...wife.relationship,roleReversal:{...old,partners,
      lastReply:{name,verb:ctx.verb.id,slot:ctx.state.slot,yes:reply==="yes"}}}};
  });
}

function roleFree(state,wife) {
  return E3(state) && !state.gameOver && !state.rescuePending && !state.errandSession &&
    !state.alertQueue?.length && !Ji(state) && !zBe(state) && !Oe(state) && !K(state) &&
    !dt.getState().sfwMode && Zu(state,"taproom")==="openly" && ue(state,wife.id)==="taproom" &&
    !["sleeping","asleep","passed_out"].includes(wife.currentTask) &&
    uf(wife)<50 && rn(wife,"fear")<40 && rn(wife,"disgust")<40 && !My(state);
}

function roleRoom(state,id) {
  const room=ic(state,"back_room");
  return room && !room.unfit && !vn(state,"back_room").length && nJ(state,room,id);
}

function roleChoices(rows) {
  return rows.map(([id,label,description])=>({id:"role_"+id,label,description}));
}

function rolePanel(state,kind,p,line,options) {
  const wife=w(state);
  return {...state,pendingEvent:{type:"elena_ask",customerId:"role_reversal",customerName:wife.name,
    characterId:wife.id,roleOffer:{kind,id:p?.id,name:p?.name,night:je(state.slot)},
    text:wife.name+" lowers her voice. “"+line+"”",choices:roleChoices(options)}};
}

function roleOffer(state,action) {
  const wife=w(state), history=roleHistory(wife);
  if (state.pendingEvent || history.closed || history.night===je(state.slot) ||
      !["wait","serve","take_order","greet"].includes(action.type) ||
      !roleReady(state,wife) || !roleFree(state,wife) || Yvn(state,wife.id).length) return state;
  const later=["later","Not tonight","Leave it for another evening."];
  const stop=["stop","Keep this between us","End the arrangement and stop these invitations."];
  if (!history.stage) return rolePanel(state,"interest",null,
    "I’ve noticed you watching the men I choose. Would you like me to introduce you to one of them?",
    [["yes","I’m interested","Talk about switching roles. This promises nothing else."],later,stop]);
  if (history.stage===1) return rolePanel(state,"ribbon",null,
    "Try my silk ribbon and my best apron for the evening. See how it feels to make the rounds in my place. How does that sound?",
    [["wear","Wear them tonight","Let her introduce you in her usual serving role."],
     ["skip","In my own clothes","Keep the introductions, skip the outfit."],later,stop]);
  const candidates=state.customers.filter(p=>p.status==="drinking" && !p.hadInteractionThisVisit &&
    approvedRegular(state,wife,p) && !yr(state,Vo(p)) && (!p.courting || p.courtingDone) &&
    !(history.lastReply?.name===p.name && !history.lastReply.yes && je(history.lastReply.slot)===je(state.slot)));
  const p=candidates.find(p=>history.partners.includes(p.name))??candidates[0];
  if (!p) return state;
  const date=history.partners.includes(p.name) && HSe(state,Vo(p),st)>0;
  if (qpn(state,date?"kiss":"flirt",st,Vo(p),"ask")!==null) return state;
  const line=date ? (history.stage>=4 ?
    p.name+" asked after you again. I’m starting to wonder which of us he comes here to see. Want some time with him?" :
    "You and "+p.name+" seemed to get along. Shall I give you two a little time together?") :
    "I usually sit beside "+p.name+". This time I’d like you to take my seat. Want to see if he flirts back?";
  return rolePanel(state,date?"date":"introduce",p,line,
    [[date?"date":"meet",date?"Ask him for a kiss":"Flirt with him",date?"Ask first. Anything further is a separate choice.":"He decides whether to reciprocate."],later,stop]);
}

function recordRoleAnswer(state,offer,answer,patch) {
  return W(state,c=>{
    const old=roleHistory(c);
    const answers=[...old.answers,{night:offer.night,kind:offer.kind,name:offer.name,answer}].slice(-16);
    return {...c,relationship:{...c.relationship,roleReversal:{...old,...patch,answers,night:offer.night}}};
  });
}

function answerRole(state,choice) {
  const event=state.pendingEvent, offer=event.roleOffer;
  if (!event.choices.some(c=>c.id===choice)) return state;
  const answer=choice.slice(5), wife=w(state), old=roleHistory(wife);
  let next={...state,pendingEvent:void 0};
  const p=state.customers.find(c=>c.id===offer.id && c.name===offer.name);
  if (answer==="stop") return _n(j(recordRoleAnswer(next,offer,answer,{closed:true}),wife.name+" nods. “I won’t ask again.”"));
  if (answer==="later") return _n(j(recordRoleAnswer(next,offer,answer,{}),"“Not tonight.” "+wife.name+" squeezes your hand and leaves it there."));
  if (offer.night!==je(state.slot) || event.characterId!==wife.id || old.closed ||
      !roleFree(next,wife) || !socialWife(next,wife) ||
      (offer.id && (!approvedRegular(next,wife,p) || p.status!=="drinking" || yr(next,Vo(p)))))
    return j(next,"The moment has passed.");
  if (offer.kind==="interest") return _n(j(recordRoleAnswer(next,offer,answer,{stage:1}),
    "You tell "+wife.name+" you’re curious. “Then I’ll ask before I arrange anything.”"));
  if (offer.kind==="ribbon") {
    const wear=answer==="wear";
    next=recordRoleAnswer(next,offer,answer,{stage:2,wear});
    if (wear) next={...next,player:{...next.player,borrowedApronNight:offer.night}};
    return _n(j(next,wear?wife.name+" ties her apron around you and knots a silk ribbon at your collar. “Go on. The next table’s yours.”":
      "“I’ll keep my own clothes.” She folds the apron away. “As you like.”"));
  }
  const ref=Vo(p);
  if (offer.kind==="private") {
    if (answer==="kiss") return _n(j(recordRoleAnswer(next,offer,answer,{}),"You leave it at a kiss and return to the bar."));
    if (!roleRoom(next,p.id) || !old.partners.includes(p.name) || !old.lastReply?.yes ||
        old.lastReply.name!==p.name || old.lastReply.verb!=="kiss") return j(next,"You decide to leave it at a kiss.");
    return privateDate(next,p,offer,answer);
  }
  const date=offer.kind==="date", verb=date?"kiss":"flirt";
  if (qpn(next,verb,st,ref,"ask")!==null) return j(next,"There’s no opening to ask just now.");
  next=vg(next,verb,st,ref,"ask");
  const reply=roleHistory(w(next)).lastReply;
  const yes=reply?.name===p.name && reply.verb===verb && reply.slot===state.slot && reply.yes;
  next=recordRoleAnswer(next,offer,answer,{stage:yes?Math.max(old.stage,3):old.stage});
  if (!date || !yes || next.pendingEvent || !roleRoom(next,p.id)) return _n(next);
  return rolePanel(next,"private",p,
    "Would you like to ask "+p.name+" to go further? You could take my place with him in the back room.",
    [["oral","Offer oral sex","If he agrees, spend up to ten minutes together. Fade to black."],
     ["anal","Choose receptive anal sex","If he agrees, spend up to ten minutes together. Fade to black."],
     ["kiss","Just the kiss","Return to the bar."],["stop","End the arrangement","Stop these invitations."]]);
}

// A kiss isn't an answer to a different question. Roll the patron's own
// response again using the same bond and charm calculation as an invitation.
function privateDate(state,p,offer,answer) {
  const ref=Vo(p), ctx=Upn(state,"kiss",st,ref,"ask");
  if (!ctx || !Zs(p,state.slot) || !Zs(state.player,state.slot) ||
      Kpn({...ctx,verb:{...ctx.verb,ask:ctx.verb.ask-.5}})!=="yes") {
    const declined=recordRoleAnswer(state,offer,answer,{lastReply:{
      name:p.name,verb:answer,slot:state.slot,yes:false}});
    return _n(j(declined,p.name+" smiles. “Just the kiss tonight.” You return to the bar."));
  }
  const act=answer==="oral"?"oral sex":"receptive anal sex";
  let next=recordRoleAnswer(state,offer,answer,{stage:4,lastReply:{
    name:p.name,verb:answer,slot:state.slot,yes:true}});
  next=Ql(next,ref,st,{familiarity:3,romance:2,desire:2});
  next=j(next,"You and "+p.name+" agree on "+act+" and slip into the back room. The door closes behind you.");
  next=is(is(next,xe,"back_room"),p.id,"back_room");
  for (let i=0;i<10 && E3(next) && !next.gameOver && !next.pendingEvent &&
       !next.rescuePending && !next.alertQueue?.length &&
       ue(next,p.id)==="back_room" && Qe(next)==="back_room";i++) next=_n(next);
  if (ue(next,p.id)==="back_room" && next.customers.some(c=>c.id===p.id && c.status!=="gone"))
    next=is(next,p.id,"taproom");
  if (Qe(next)==="back_room") next=is(next,xe,"taproom");
  return next;
}
