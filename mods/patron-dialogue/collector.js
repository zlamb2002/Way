// Enter the existing ranked negotiation as a demand. Keep the quoted payment
// and negotiation with the scene until it ends, including across a save.
const personalDemand="wayward.personal";
function collectorHeard(state) {
  return state.player.privatePatronKnown && state.economy.debt>0 &&
    !state.gameOver && E3(state) && !dt.getState().sfwMode &&
    OK(state,st)>=18 && OK(state,{kind:"patron",name:Lr})>=18 &&
    !state.errandSession && !state.rescuePending && !Oe(state) && !K(state) &&
    !state.customers.some(p=>p.isCollector) && roleRoom(state);
}

function collectorPrice(state) {
  const debt=state.economy.debt;
  return Math.min(debt,Dne(debt,state));
}

function collectorTerms(state) {
  return 'He taps the ledger. “One of your regulars talks too much. I know what you do with men in the back room. This time I want you there with me.” He circles '+state.collectorNeg.personalCredit+'g. “That comes off when we finish. Or give me another way to collect.”';
}

function acceptCollector(state) {
  const neg=state.collectorNeg;
  if (neg?.step!=="offer" || !collectorHeard(state)) return W1n(state,"neg:push");
  const guest={...aQ(state),sex:"m",age:OK(state,{kind:"patron",name:Lr})};
  const next=Zi(is({...state,collectorNeg:undefined,pendingEvent:undefined,
    pendingCollectorVisit:false,collectorArrivalSlot:undefined},xe,"back_room"),guest,"back_room");
  return startPartnerScene(next,guest,"anal",{credit:neg.personalCredit,neg});
}

function settleCollector(state,scene) {
  const next=vOe(state);
  if (mn(scene)>=100) {
    const amount=Math.min(scene.debtDeal.credit,next.economy.debt);
    const economy={...next.economy,debt:next.economy.debt-amount};
    return j(iT(iU(fm({...next,economy},sz)),"company",amount),"He strikes "+amount+"g from the ledger. You owe "+economy.debt+"g.");
  }
  const back=j(next,"The collector closes his ledger. The balance hasn’t changed.");
  if (!back.economy.debt || back.gameOver) return back;
  const waiting={...back,pendingCollectorVisit:true,collectorArrivalSlot:back.slot};
  if (!E3(back) || back.pendingEvent || back.rescuePending) return waiting;
  return W1n({...waiting,collectorNeg:scene.debtDeal.neg},"neg:push");
}
