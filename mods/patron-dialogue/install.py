"""Refresh the embedded dialogue in the December 21 standalone builds."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
START, END = b"/*PATRON-DIALOGUE-BEGIN*/", b"/*PATRON-DIALOGUE-END*/"
HOOKS = [
    ('return t=m6t(t),t}', 'return t=m6t(t),shiftDress(t)}'),
    ('o=LOe(o),o=ABe(o),o}', 'o=LOe(o),o=ABe(o),shiftDress(o)}'),
    ('if(t.type==="lock_doors")return HIn(e);', 'if(t.type==="after_party")return afterParty(e);if(t.type==="lock_doors")return shiftDress(HIn(e));'),
    ('function VSt(e){const t=w(e);', 'function VSt(e){const t=w(e);if(t.bareWork&&bareShift(e,t)&&IV(t))return "exhibitionist";'),
    ('function OG(e){const t=K(e),n=Al();if(!t)return e;', 'function OG(e,invited=false){const t=K(e),n=Al();if(!t||t.afterParty&&!invited)return e;'),
    ('if(_>y){n&&wt(e,"group-join-candidate-reject"', 'if(!invited&&_>y){n&&wt(e,"group-join-candidate-reject"'),
    ('if(Wo(d.name,e.slot,"join",Math.random)>b)', 'if(!invited&&Wo(d.name,e.slot,"join",Math.random)>b)'),
    ('if(J.outcome==="eager"||J.outcome==="hesitant"){x=z,I=Z', 'if(invited?J.outcome==="eager"&&!kp(J):J.outcome==="eager"||J.outcome==="hesitant"){x=z,I=Z'),
    ('u.jsx(Ui,{children:"End of shift"}),(t==="service"', 'u.jsx(Ui,{children:"End of shift"}),u.jsx(PartyButton,{dispatch:e}),(t==="service"'),
    ('L.id==="take_to_back"&&(t.backRoomProposedThisInteraction||!nE(e,t))',
     'L.id==="take_to_back"&&(t.backRoomProposedThisInteraction||prefersFloor(e,t)||!nE(e,t))'),
    ('case"open_tavern":return PIn(e);','case"open_tavern":return t.adultsOnly?openAdultsNight(e):PIn(e);case"finish_hosting":return updateNight(e,t.id);'),
    ('u.jsx(Ui,{children:"When ready"}),u.jsx(Et,{label:"Open Early"', 'u.jsx(Ui,{children:"When ready"}),u.jsx(AdultsNightControls,{dispatch:e}),u.jsx(Et,{label:"Open Early"'),
    ('u.jsx(Ui,{children:"End of shift"})','u.jsx(AdultsNightControls,{dispatch:e}),u.jsx(Ui,{children:"End of shift"})'),
    ('$mt={service:"service"', '$mt={admissions:"admissions",service:"service"'),
    ('(t.playerPresent?oyn(n):1)*fht(n),s=lOt','(t.playerPresent?oyn(n):1)*fht(n)*nightDraw(n),s=lOt'),
    ('Math.random()<But((o==null?void 0:o.renown)??50)', 'Math.random()<But((o==null?void 0:o.renown)??50)/nightDraw(s)'),
    ('function rU(e,t,n,o,s){if(!s)return Jn(Zi(e,t,"taproom"),','function rU(e,t,n,o,s){if(!nightAdmits(e,t))return oU(e,[t]);if(!s)return Jn(nightSeat(e,t),'),
    ('a=Ly(Zi(r.state,t,"taproom"),"taproom",r.clause','a=Ly(nightSeat(r.state,t),"taproom",r.clause'),
    ('if(i.people.some(h=>NBe(e,h,','if(i.people.some(h=>!nightAdmits(e,h)||NBe(e,h,'),
    ('for(const h of i.people.map(Xct))l=Qct(Zi(l,h,"taproom"),h)', 'for(const h of i.people.map(Xct))l=Qct(nightSeat(l,h),h)'),
    ('type:"flirt",weight:15*_hn(e,t)','type:"flirt",weight:15*_hn(e,t)*nightBoost(e,t)'),
    ('type:"patron_offer",weight:ndn(e,t)','type:"patron_offer",weight:ndn(e,t)*nightBoost(e,t)'),
    ('const b=(y6t+m*.0012)*PL(e,d,','const b=(y6t+m*.0012)*nightBoost(e,d)*PL(e,d,'),
    # Only earned positive deltas. Preserve the native curves and raw overrides.
    ('n=ss(n,e.relationship.trust)', 'n=ss(companionGain(n),e.relationship.trust)'),
    ('const h=wo(w(e));if(t=t>0?ss(t,h):qi(t,h)', 'const h=wo(w(e));if(t=t>0?ss(companionGain(t),h):qi(t,h)'),
    ('answer:XIt(t,n,o,r),readAtTime:', 'answer:XIt(t,n,o,r),dismissal:orderMemory(e,t,n),readAtTime:'),
    ('if(D2(t)&&r&&FZt(n,t)>=BZt)return"called_out"', 'if(D2(t)&&r&&FZt(n,t)>=BZt)return remembersOrder(e,t)?"wondered":"called_out"'),
    ('function JZt(e,t,n,o){const s=e.slot', 'function JZt(e,t,n,o){if(remembersOrder(e,t)&&["called_out","wondered","tested","told"].includes(n))return orderCallback(e,t);const s=e.slot'),
    ('const s=ZZt(t,n,o);return pf(e)?s:', 'const raw=ZZt(t,n,o),s=remembersOrder(e,n)?orderReplies(raw):raw;return pf(e)?s:'),
    ('if(!r)return U3e(t,C3e(t,e),"tonight");', 'if(!r)return U3e(t,C3e(t,e),"tonight");const lastOrder=w(t).moments?.at(-1);if(lastOrder&&je(lastOrder.slot)===s&&remembersOrder(t,lastOrder))return de("accept",orderCallback(t,lastOrder),{},{});'),
    ('function cU(e,t){const n=e.economy.gold', 'function cU(e,t){if(t===personalDemand)e={...e,collectorNeg:{...e.collectorNeg,personalCredit:collectorPrice(e)}};const n=e.economy.gold'),
    ('return h.filter(d=>!c.has(d.id)&&d.open())','h.push({id:personalDemand,score:2,open:()=>collectorHeard(e)});return h.filter(d=>!c.has(d.id)&&d.open())'),
    ('function K0n(e){var t;', 'function K0n(e){if(e===personalDemand)return "Agree to receptive anal sex";var t;'),
    ('function U0n(e,t){if(!BBe(t))','function U0n(e,t){if(t===personalDemand)return collectorTerms(e);if(!BBe(t))'),
    ('switch(n==null?void 0:n.offered){case"grace":','switch(n==null?void 0:n.offered){case personalDemand:return acceptCollector(e);case"grace":'),
    ('function vOe(e){var r,a;', 'function vOe(e){if(Oe(e)?.debtDeal)return e;var r,a;'),
    ("function wCe(e,t){if(t.isCollector", "function wCe(e,t){if(Oe(e)?.rolePartner&&Oe(e).characterId===t.id)return null;if(t.isCollector"),
    ('function Il(e){const t=Oe(e),n=e.phase', 'function Il(e){if(Oe(e)?.rolePartner)return partnerMenu(e,Oe(e));const t=Oe(e),n=e.phase'),
    ('function $Le(e,t){var $,O,M;', 'function $Le(e,t){if(Oe(e)?.rolePartner)return partnerAction(e,t);var $,O,M;'),
    ('function GN(e,t){const n=Oe(e),', 'function GN(e,t){if(Oe(e)?.rolePartner)return endPartnerScene(e,Oe(e),t);const n=Oe(e),'),
    ('function il(e){const t=e.activeScene;if(!t)return mce;',
     'function il(e){const t=e.activeScene;if(!t)return mce;if(t.sex?.rolePartner)return{him:true,women:new Set,men:new Set([t.sex.characterId])};'),
    ('if(t.type==="scene_action")return Rt(e,', 'if(t.type==="scene_action")return Oe(e)?.rolePartner?$Le(e,t.actionId):Rt(e,'),
    ('He=ge||Ie?i.name:Ne?', 'He=ge&&I?.rolePartner?I.partnerName:ge||Ie?i.name:Ne?'),
    ('label:"Her",value:mn(I)', 'label:I.rolePartner?I.partnerName:"Her",value:mn(I)'),
    ('ge&&u.jsx(O$n,{})','ge&&!I?.rolePartner&&u.jsx(O$n,{})'),
    ('ge&&u.jsx(ZE,{slot:"scene-menu"', 'ge&&!I?.rolePartner&&u.jsx(ZE,{slot:"scene-menu"'),

    ('return qM(h+U+F+te)}function VV(', 'return qM(h+floorVisibility(e,n,o,U+F+te))}function VV('),
    ('if(!h&&r.by==="him"&&!r.answered){const x=q4t(a,s,r.room,c);',
     'if(!h&&r.by==="him"&&!r.answered){if(prefersFloor(a,s))return declinePrivateRoom(a,s,r);const x=q4t(a,s,r.room,c);'),
    ('const r=zV(e,n,t).mortifying&&!wf(_e(e))||Mlt(e,t,n,s);',
     'const r=zV(e,n,t).mortifying&&!wf(_e(e))&&!prefersFloor(e,t)||Mlt(e,t,n,s);'),
    ('if(!zV(e,nGt(t),t).mortifying)return{state:e};',
     'if(prefersFloor(e,t)||!zV(e,nGt(t),t).mortifying)return{state:e};'),
    ('o*n.allureMultiplier*Ghn(Cte(e,t))','o*n.allureMultiplier*Ghn(Cte(e,t))*floorAttention(e,t)'),
    ('function mYe(e,t){var a,i;if(!e.pendingEvent)return e;',
     'function mYe(e,t){var a,i;if(!e.pendingEvent)return e;if(e.pendingEvent.roleOffer)return answerRole(e,t);'),
    ('t.leansOn&&!Wm(l)&&!Wm(c)?','t.leansOn&&!Wm(l)&&!Wm(c)&&!sharedVerb(d)?'),
    ('dDe(e.t,e.a)||(t+=E8t)','dDe(e.t,e.a)||sharedVerb(e)||(t+=E8t)'),
    ('const _=Kpn(d);let y=l.effect(d,_);','const _=Kpn(d);let y=rememberReply(l.effect(d,_),d,_);'),
    ('h.standingCut=b-(h.openness+h.latents+y);const S=',
     'h.standingCut=b-(h.openness+h.latents+y);const bonus=initiativeBonus(e,t,n,o);if(bonus)h.initiative=bonus;const S='),
    ('function s4t(e,t,n,o){if(ee.indexOf(P(e))',
     'function s4t(e,t,n,o){if(t?.kinPersonId&&socialWife(o,n)&&!initiativeGuest(o,n,t))return 0;if(ee.indexOf(P(e))'),
    ('t.leansOn&&[l,c].some($=>$.kind==="patron"&&!al(e,$.customer))?',
     't.leansOn&&[l,c].some($=>$.kind==="patron"&&!al(e,$.customer))&&!guestCourtship(e,t,l,c,s)?'),
    ('function TWe(e){var h;const t=Al()', 'function TWe(e){var h;const social=guestTurn(e);if(social!==e)return{state:social,event:null};const t=Al()'),
    ('const a=fWe(t,n);if(a==="laughed_off")','const a=warmReception(o,e.customerId,t,n);if(a==="laughed_off")'),
    ('const s=fWe(n,o);return s?whn','const s=warmReception(e,t,n,o);return s?whn'),
    ('i.add(`base willingness (','if(!r.hardBoundary&&eagerCompany(e,s,n))i.add("her choice of company","base",28+initiativeProfile(s).synergy);i.add(`base willingness ('),
    ('id:"desire_approach_patron",audience:"patron",satisfies:{desire:65},gate:"kiss_chaste",towardPatron:(e,t)=>nm(e,t.drinkingPatrons),condition:(e,t)=>!K(e)&&Y(w(e)).openness>=50&&t.drinkingPatrons.length>0,execute:(e,t)=>{const n=',
     'id:"desire_approach_patron",audience:"patron",satisfies:{desire:65},gate:"kiss_chaste",weight:approachWeight,towardPatron:(e,t)=>assertiveApproach(e,t)??nm(e,t.drinkingPatrons),condition:(e,t)=>!!assertiveApproach(e,t)||!K(e)&&Y(w(e)).openness>=50&&t.drinkingPatrons.length>0,execute:(e,t)=>{const guest=assertiveApproach(e,t);if(guest)return takeInitiative(e,guest);const n='),
    ('Vr=Math.max(0,(50-Yn)*.18+Ze*3-2+dn)', 'Vr=enjoyedMeeting(U,s,m,t)?0:Math.max(0,(50-Yn)*.18+Ze*3-2+dn)'),
    ('return(((t=w(e).propositionPressure)==null?void 0:t.distressed)??0)>=60',
     'return !socialWife(e,w(e))&&(((t=w(e).propositionPressure)==null?void 0:t.distressed)??0)>=60'),
    ('l=Math.min(100,e.boldness+s),c=e.chemistry','l=Math.min(100,e.boldness+s+familiarBoldness(n,e)),c=e.chemistry'),
    ('return ze({...e,customers:o},{slot:e.slot,text:Zt(e,n,`You welcome ${n.name} and show {them} to a seat.`)})',
     'return tableTalk(ze({...e,customers:o},{slot:e.slot,text:Zt(e,n,`You welcome ${n.name} and show {them} to a seat.`)}),n,true)'),
    ('return ze({...e,customers:s},{slot:e.slot,text:`${n.name} orders ${o.replace(/_/g," ")}.`})',
     'return tableTalk(ze({...e,customers:s},{slot:e.slot,text:`${n.name} orders ${o.replace(/_/g," ")}.`}),n,false)'),
    ('if(m)return Rmn(e,m,d.t.kind==="character"?d.t.id:void 0);',
     'if(m){const result=Rmn(e,m,d.t.kind==="character"?d.t.id:void 0);return t==="flirt"&&result!==e?witnessedFlirt(result,d):result}'),
    ('XLe(y,d.a,d.t,d.room)?vE(y,d.a,d.t,d.room,l.line(d,_)):y}',
     'y=XLe(y,d.a,d.t,d.room)?vE(y,d.a,d.t,d.room,l.line(d,_)):y,t==="flirt"?witnessedFlirt(y,d):y}'),
    ('player:{stats:{...TIn},fatigue:0', 'player:{penisSize:dt.getState().playerSize??2,stats:{...TIn},fatigue:0'),
    ('function NOe(e,t){const n=S$t(e,t);','function NOe(e,t){e={...e,penisSize:npcSize(e)};const n=S$t(e,t);'),
    ('function Zi(e,t,n){const o={...e,customers:', 'function Zi(e,t,n){if(t.kinPersonId)t={...t,penisSize:npcSize({...t,penisSize:null})};const o={...e,customers:'),
    ('ceiling:100}),v=S.climaxed,T=S.next;let x=', 'ceiling:100}),limited=sizeLimited(e,r),v=S.climaxed&&!limited,T=limited?Math.min(95,S.next):S.next;let x='),
    ('y&&(I=j(I,y)),v&&(I=aVt', 'y&&(I=j(I,y)),limited&&S.next>=95&&(I=sizeFeedback(I,x),x=Oe(I)),v&&(I=aVt'),
    ('s=$In(s,t,o),w(s).sceneOverride', 's=wifeCallsAcrossBar($In(s,t,o),t),w(s).sceneOverride'),
    # Native menus, actions, saved refusal panels and work orders.
    ('function Vge(e,t){if(!Ycn())', 'function Vge(e,t){t=wifeChoices(e,t);if(!Ycn())'),
    ('s=ax(o),r=zcn(o,t);return{...o,pendingEvent:',
     's=ax(o),r=zcn(o,t);if(wifeHasFloor(o)&&!t.barOrderAnswered&&at(o)==="taproom"&&'
     '(P(t)==="intimate"||mt(P(t)))&&wifeAuthority(_e(o)).firm)return wifeResponds(o,false);return{...o,pendingEvent:'),
    ('function hWe(e,t){var Ie,ge,Ne,ye;', 'function hWe(e,t){var Ie,ge,Ne,ye;if(husbandObjections.has(t)&&wifeHasFloor(e))return wifeResponds(e);'),
    ('if(e.pendingEvent.type==="patron_interrupt_refused"){const l=',
     'if(e.pendingEvent.type==="patron_interrupt_refused"){if(e.pendingEvent.barOrder)return answerWifeOrder(e,t);'
     'if(t==="force_intervene"&&wifeHasFloor(e))return wifeResponds(e);const l='),
    ('const o=_h(e,t);if(o)return Nje(e,o);',
     'if(n?.customerId===t&&wifeHasFloor(e))return wifeResponds(e);const o=_h(e,t);if(o)return Nje(e,o);'),
    ('function Nje(e,t){var y;const n=Y0(e,t);',
     'function Nje(e,t){var y;const n=Y0(e,t);if(n?.customerId&&n.customerId===K(e)?.customerId&&wifeHasFloor(e))return wifeResponds(e);'),
    ('function hne(e,t){const n=Ur(e);',
     'function hne(e,t){const n=Ur(e);if(n&&at(e)==="back_room"&&t!=="back_interrupt_wait"&&wifeHasFloor(e))'
     'return{state:e,outcome:{...St(),response:"neutral",logText:_e(e).name+\' calls out, “I’ll be back when I’m ready.”\'}};'),
    # Use the engine's own autonomous branches. A husband's "yes" would
    # bypass her refusal check on private invitations and affect later stats.
    ('function uV(e){if(Tt(e)>0)', 'function uV(e){if(independentWife(e))return!1;if(Tt(e)>0)'),
    ('function LL(e,t){var i;', 'function LL(e,t){if(independentWife(e))return{addressee:"her",chance:0,reasons:[]};var i;'),
    ('function dGt(e,t,n){if(!zt', 'function dGt(e,t,n){if(independentWife(e)||!zt'),
    ('function C3t(e){return R3t(e)', 'function C3t(e){return !independentWife(e)&&R3t(e)'),
    ('zt(a,xe,at(a))?`${i} glances at you, then lets',
     'zt(a,xe,at(a))&&independentWife(a)?`${i} takes ${l} by the hand. "Mind the bar," she tells you, leading the way ${Kh(a,p)}${b}.`:zt(a,xe,at(a))?`${i} glances at you, then lets'),
    # Ordinary flirting no longer opens a decision for the player.
    ('function mWe(e){return Y(w(e))', 'function mWe(e){return !independentWife(e)&&Y(w(e))'),
    ('if(o=r.state,r.event){const a=r.event.type==="patron_offer"',
     'if(o=r.state,r.event){if(r.event.type==="flirt"&&independentWife(o))return resolveOwnFlirt(o,r.event);const a=r.event.type==="patron_offer"'),
    ('case"flirt":return Shn(t,n,o,e);',
     'case"flirt":{const result=Shn(t,n,o,e);return n==="let_handle"&&independentWife(e)?{...result,logText:independentFlirtLine(e,t,fWe(n,o))}:result}'),
    # No approval-seeking prompts, including the visit follow-up.
    ('return!!n&&!n.guidanceAsked', 'return !independentWife(e)&&!!n&&!n.guidanceAsked'),
    ('pendingPrompt:n&&!FZ(a,r.slot)?{kind:"patron_guidance"',
     'pendingPrompt:n&&!independentWife(e)&&!FZ(a,r.slot)?{kind:"patron_guidance"'),
    ('return(((t=w(e).propositionPressure)==null?void 0:t.tempted)',
     'return !independentWife(e)&&(((t=w(e).propositionPressure)==null?void 0:t.tempted)'),
    ('h=r.husbandPresent?6*s*c:0', 'h=r.husbandPresent&&!independentWife(e,a)?6*s*c:0'),
    ('if(O!==0&&e.add("his bed","trust",O),Eo(t))', 'if(O!==0&&e.add("his bed","trust",O),Eo(t)&&!independentWife(t,n.id))'),
    ('if(o.kind==="paid_offer"&&s.willingnessType!=="sex"){const D=tr(t,', 'if(o.kind==="paid_offer"&&!independentWife(t,n.id)&&s.willingnessType!=="sex"){const D=tr(t,'),
    # Ignore both positive and negative signals. Keep her own preferences.
    ('function qA(e,t,n){const o=', 'function qA(e,t,n){if(independentWife(e))return 0;const o='),
    ('function g3(e,t){return xlt(t)*Ps(e)}',
     'function g3(e,t){return independentWife(e,t.id)?0:xlt(t)*Ps(e)}'),
    ('function qtn(e,t,n,o,s){if(o.kind===',
     'function qtn(e,t,n,o,s){if(independentWife(t,n.id))return;if(o.kind==='),
    ('function Rd(e,t,n){if(RH(e,t))', 'function Rd(e,t,n){if(independentWife(e))return!1;if(RH(e,t))'),
    ('function lge(e,t,n){var b;const o=n.characterId',
     'function lge(e,t,n){var b;if(n.husbandEncouraged&&(n.kind==="patron_request"||n.kind==="paid_offer")&&independentWife(e,n.characterId))n={...n,husbandEncouraged:!1};const o=n.characterId'),
    ('C=F*J*te*V*Ps(t);', 'C=independentWife(t,n.id)?0:F*J*te*V*Ps(t);'),
    ('function qz(e,t,n){if(ki(w(e))', 'function qz(e,t,n){if(independentWife(e,t.characterId)||ki(w(e))'),
    ('function eP(e,t){if(e.pendingEvent', 'function eP(e,t){if(independentWife(e)||e.pendingEvent'),
    ('h=Ps(e)<gf?an(e,n?a4e:itn,', 'h=independentWife(e)?"“I heard you. I’ll make my own decisions.”":Ps(e)<gf?an(e,n?a4e:itn,'),
    ('A wife or a lover gives you all of it.', 'A dominant wife makes her own decisions with patrons. Other wives and lovers give you all of it.'),
    ('sfwMode:!1,lookAheadPictures:', 'sfwMode:!1,patronTone:"commanding",lookAheadPictures:'),
    ('sfwMode:c.target.checked})})]}),', 'sfwMode:c.target.checked})})]}),patronToneControl(t),'),
    ('n!=null&&n.suppressReactionWindow||(U=eP(U)),',
     'U=patronTaunt(U,s,m,n?.location??ut),n!=null&&n.suppressReactionWindow||(U=eP(U)),'),
    ('silent?e:j(e,a),i=>({...i,lastPatronContext:',
     'silent||n.tauntNumber?e:j(e,a),i=>({...i,lastPatronContext:'),
    ('&&(m=uxn(m,o)),m}', '&&(m=uxn(m,o)),patronMorning(m,n)}'),
]


def patch(data):
    block = START + b"\n" + b'\n'.join((HERE / name).read_bytes() for name in ('dialogue.js', 'authority.js', 'size.js', 'social.js', 'initiative.js', 'progression.js', 'roles.js', 'floor.js', 'partner-scene.js', 'collector.js', 'after-hours.js', 'adults-night.js')) + END + b"\n"
    if START in data:
        if data.count(START) != 1 or data.count(END) != 1:
            raise ValueError('Unexpected dialogue markers')
        data = data[:data.index(START)] + block + data[data.index(END)+len(END)+1:]
    else:
        anchor = b'function Bt(e,t,n){'
        if data.count(anchor) != 1:
            raise ValueError('Missing patron handler')
        data = data.replace(anchor, block + anchor)
    for old, new in HOOKS:
        if data.count(new.encode()) == 1:
            continue
        if data.count(old.encode()) != 1:
            raise ValueError('Unexpected game version at ' + old)
        data = data.replace(old.encode(), new.encode())
    return data


if __name__ == '__main__':
    builds = [ROOT / name for name in ('index.html', 'wayward-2026-12-21.html', 'site/index.html')]
    outputs = [patch(path.read_bytes()) for path in builds]
    for path, output in zip(builds, outputs):
        if path.read_bytes() != output:
            path.write_bytes(output)
