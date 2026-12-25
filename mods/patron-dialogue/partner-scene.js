// Keep the engine's contact and participant keys. The patron is the actor
// in the act catalogue, while the player takes the receiving role.
function startPartnerScene(state,guest,answer,debtDeal) {
  const scene={characterId:guest.id,partnerName:guest.name,rolePartner:true,debtDeal,
    startedAtSlot:state.slot,contact:{act:answer==="oral"?"blowjob":"anal",
      minutesAtAct:0,pleasure:{[DA]:15,[guest.id]:15}}};
  const next={...state,activeScene:{...state.activeScene,sex:scene}};
  return {...next,pendingEvent:Il(next)};
}

function partnerPresent(state,scene) {
  const p=state.customers.find(c=>c.id===scene.characterId && c.name===scene.partnerName);
  if (!p || p.sex==="f" || p.kinFemale || !socialGuest(state,p) || !(OK(state,st)>=18) ||
      p.status==="gone" || p.status==="leaving" || tw(p) || p.forceDecidedTonight==="trouble" ||
      state.gameOver || !E3(state) || dt.getState().sfwMode || state.rescuePending ||
      Qe(state)!=="back_room" || ue(state,p.id)!=="back_room" ||
      vn(state,"back_room").some(id=>id!==xe && id!==p.id)) return null;
  return p;
}

function partnerMenu(state,scene) {
  const guest=partnerPresent(state,scene), oral=scene.contact.act==="blowjob";
  const card={type:"sex_scene",customerId:scene.characterId,customerName:scene.partnerName,
    text:(oral?"Giving oral sex":"Receiving anal sex")+" · Back room · "+(state.slot-scene.startedAtSlot)+" min",
    choices:[]};
  if (!guest) card.text="Your private time has been interrupted.";
  else {
    if (scene.debtDeal) card.text+="\n"+scene.debtDeal.credit+"g off the debt on completion. Stop early to keep negotiating.";
    if (scene.note) card.text+="\n"+scene.note;
    if (scene.playerFinished) card.text+="\nYou’ve finished. You can continue or stop.";
    if (mn(scene)>=100) {
      card.text+="\n"+guest.name+" has finished.";
      card.choices.push({id:"partner_end",label:"Return to the bar",description:"End your time together."});
      return card;
    }
    card.choices.push(
      {id:"partner_steady",label:"Keep going",description:"Continue at a steady pace."},
      {id:"partner_slow",label:"Slow down",description:"Take more time and keep his pleasure lower."},
      {id:"partner_fast",label:"Pick up the pace",description:"Build his pleasure more quickly."});
    if (!scene.playerFinished) card.choices.push(
      {id:"partner_focus",label:"Focus on yourself",description:"Give your own pleasure priority."});
    if (!scene.debtDeal && !scene.switchDeclined) card.choices.push(
      {id:"partner_switch",label:oral?"Ask to receive anal sex":"Offer oral sex",description:"Change only if you both agree."});
    card.choices.push({id:"partner_pause",label:"Take a break",description:"Pause for one minute."});
  }
  card.choices.push({id:"partner_stop",label:"Stop now",description:"Return to the taproom immediately."});
  return card;
}

function endPartnerScene(state,scene,reason) {
  const {sex,...rest}=state.activeScene;
  let next={...state,activeScene:rest,pendingEvent:state.pendingEvent?.type==="sex_scene"?void 0:state.pendingEvent};
  const guest=next.customers.find(p=>p.id===scene.characterId && p.name===scene.partnerName);
  if (guest && guest.status!=="gone" && ue(next,guest.id)==="back_room") next=is(next,guest.id,"taproom");
  if (Qe(next)==="back_room") next=is(next,xe,"taproom");
  if (scene.debtDeal) return settleCollector(next,scene);
  if (guest && scene.sharedMinutes>0) {
    next={...next,player:{...next.player,privatePatronKnown:true}};
    next=Ql(next,Vo(guest),st,{familiarity:3,romance:2,desire:2});
  }
  return j(next,reason==="finished"?"You and "+scene.partnerName+" finish your time together.":
    reason==="stopped"?"You call a stop and return to the bar.":"Your private time with "+scene.partnerName+" ends early.");
}

function partnerAction(state,id) {
  let scene=Oe(state);
  const p=partnerPresent(state,scene);
  if (!p) return endPartnerScene(state,scene,"interrupted");
  if (!partnerMenu(state,scene).choices.some(c=>c.id===id)) return state;
  if (id==="partner_stop" || id==="partner_end")
    return endPartnerScene(state,scene,id==="partner_end"?"finished":"stopped");
  let next=state;
  scene={...scene,note:undefined};
  if (id==="partner_pause") {
    scene.note="You pause and check in with each other.";
  } else if (id==="partner_switch") {
    const ctx=Upn(state,"kiss",st,Vo(p),"ask");
    if (ctx && Kpn({...ctx,verb:{...ctx.verb,ask:ctx.verb.ask-.5}})==="yes") {
      const act=scene.contact.act==="anal"?"blowjob":"anal";
      scene={...scene,contact:{...scene.contact,act,minutesAtAct:0},note:p.name+" agrees to switch."};
    } else scene={...scene,switchDeclined:true,note:p.name+" declines the change. You pause."};
  } else {
    const rates=cn(scene.contact.act).pleasureRate;
    const [mine,his]=({partner_steady:[1,1],partner_slow:[.8,.5],partner_fast:[1.2,1.5],partner_focus:[2,.4]})[id];
    const gain=(who,rate,damp)=>_te({rate,damp,pace:xS(who,state.slot),round:true});
    const delta=scene.playerFinished?0:gain(state.player,rates.elena,mine);
    const you=Math.min(100,Pm(scene)+delta), him=Math.min(100,mn(scene)+gain(p,rates.actor,his));
    scene=zD(Zm(scene,him),DA,you);
    scene={...scene,sharedMinutes:(scene.sharedMinutes??0)+1,
      contact:{...scene.contact,minutesAtAct:scene.contact.minutesAtAct+1}};
    const finish=!scene.playerFinished && you===100;
    const player=finish?R$e(state.player,state.slot):state.player;
    next={...next,player:{...player,stats:{...player.stats,
      arousal:finish?0:Math.min(100,player.stats.arousal+Math.round(delta*.3))}}};
    if (finish) {
      scene.playerFinished=true;
      next=j(next,"You reach climax with "+p.name+".");
    }
    if (him===100) next=j(H2(next,p.id),p.name+" reaches climax.");
  }
  next=J$({...next,activeScene:{...next.activeScene,sex:scene}},state);
  if (!Oe(next)?.rolePartner) return next;
  if (!partnerPresent(next,scene) || next.slot-scene.startedAtSlot>=30)
    return endPartnerScene(next,scene,"interrupted");
  return {...next,pendingEvent:Il(next)};
}
