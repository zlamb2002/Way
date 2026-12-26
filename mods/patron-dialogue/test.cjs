const {chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try{
for (const file of ["index.html","wayward-2026-12-21.html","site/index.html"]) {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>{
   if(r.request().resourceType()!=='document') return r.abort();
   const body=require("fs").readFileSync(require("path").resolve(__dirname,"../..",file),"utf8").replace("function Bt(e,t,n){",
     'window.test={rU,nightDraw,nightBoost,shiftDress,yd,partyGuests,C6e,addStaff,Rt,Tn,zo,Ou,Jv,wo,ss,qi,CSe,AHe,JZt,RHe,Lne,NS,I6e,Yo,il,Qe,ue,Pm,mn,prefersFloor,KV,Kin,floorAttention,roleHistory,Yvn,h2,EC,BRe,initiativeProfile,DL,assertiveApproach,KIN_SYNC,approachWeight,s4t,guestTurn,TWe,HSe,nRe,s3e,g7t,warmReception,AE,qpn,uIn,fIn,B9,tableTalk,taproomMemory,witnessedFlirt,je,qb,G0,npcSize,rememberSize,sizeLimited,sizeFeedback,prefersLarger,cY,$Le,wifeCallsAcrossBar,wifeHasFloor,ax,Ote,hWe,mYe,K,Ji,aH,Uk,independentWife,uV,kte,LL,C3t,CN,Rd,Thn,resolveOwnFlirt,qtn,Je,Bt,or,sw,patronTaunt,patronToneControl,dxn,is,Zu,w,Ku,Zi,get xe(){return xe},get dt(){return dt}};function Bt(e,t,n){');
   return r.fulfill({body,contentType:'text/html'});
 });
 await page.goto('http://localhost/index.html');
 await page.waitForTimeout(500);

 console.log(file,await page.evaluate(()=>{
   const {Bt,or,sw,patronTaunt,patronToneControl,dxn,is,Zu,w,Ku,Zi,xe,dt}=window.test;
   function check(ok,label){if(!ok)throw Error(label)}
   const s=__ww.getState().state, id=s.primaryCharacterId;
   let state={...is(is(s,xe,"taproom"),id,"taproom"),phase:"service",pendingEvent:null};
   const patron={...Ku(state.slot,[],[],state.tavernReputation,state),name:"Robin",status:"drinking"};
   state=Zi(state,patron,"taproom");
   {
     const {Ou,Jv,wo,ss,qi,CSe}=test;
     const sample={...state,characters:{...state.characters,[id]:{...w(state),latentTraits:[],feelings:[],
       relationship:{...w(state).relationship,trust:50}}}};
     const trust=g=>w(g).relationship.trust;
     check(trust(Ou(sample,2))===50+ss(6,50),"trust gains");
     check(trust(Ou(sample,-2))===50+qi(-2,50),"trust losses");
     const warm=Jv(sample,4,"company:drawn");
     check(wo(w(warm))===12&&wo(w(Jv(warm,1,"company:drawn")))===12+ss(3,12),"desire growth");
     check(wo(w(Jv(sample,4,"__raw__test")))===4,"raw desire");
     check(wo(w(Jv(warm,-2,"daily:neglect-fade")))===12+qi(-2,12),"desire decay");
     check(trust(Ou(sample,100))===100&&wo(w(Jv(sample,100,"company:drawn")))===100,"relationship caps");
     check(CSe(2).band==="acquaintance"&&CSe(4).band==="regular","native patron pace");
   }
   const encounter=or({characterId:id,customerId:patron.id,customerName:patron.name,contact:{minutesAtAct:3,pleasure:{[patron.id]:40,[id]:50}},activity:"conversation",ticksElapsed:4,elenaComfort:80,patronBoldness:30,patronCharm:50,playerEncouragements:0,startedAtSlot:state.slot-4,stalled:0,playerEngaged:false,pressureLevel:0},"intimate");
   const {independentWife,uV,kte,LL,C3t,CN,Rd,Thn,resolveOwnFlirt,qtn,Je}=window.test;
   const withTraits=(dominance,latentTraits=[])=>({
     ...state,eventsTonight:0,activeScene:{...state.activeScene,patron:encounter},
     characters:{...state.characters,[id]:{...w(state),latentTraits,
       affinities:{...w(state).affinities,dominance},
       attributes:{...w(state).attributes,caution:100}}}
   });
   const standard=withTraits(0.3);
   check(!independentWife(standard)&&uV(standard),"standard wife still consults");
   const invite={room:"back_room",by:"him"};
   check(CN(standard,invite).event?.choices.some(c=>c.label.includes('Your call')),"ordinary room prompt");
   for(const own of [withTraits(0.31),withTraits(0,["latent_dominant"])]) {
     check(independentWife(own)&&!uV(own)&&!C3t(own),"independent attribute");
     check(!kte(own,encounter,"touch_over_clothes"),"no permission pause");
     check(LL(own,patron).addressee==="her","direct offers");
     const answer=CN(own,invite);
     check(!answer.event&&!answer.state.activeScene?.patron?.privateAsk,"resolved room invitation");
     const slot={state:{...own,activeScene:{}}};
     const flirt=Thn(slot,patron.id,patron.name);
     const after=resolveOwnFlirt(slot.state,flirt);
     check(!after.pendingEvent&&after.eventsTonight===1&&after.log.length>=2,"autonomous flirt");
     for(const act of ["touch_over_clothes","kiss_real","sex_vaginal"]) {
       const request={kind:"patron_request",activeCustomerId:patron.id,husbandPresent:true,comfortWithPatron:50};
       const baseline=Je(own,act,request);
       for(const side of ["encouragement","restriction"]) {
         const changed={...own,characters:{...own.characters,[id]:{...w(own),
           latitude:{...w(own).latitude,byCategory:{[act]:{[side]:100,[side+"Clarity"]:100}}}}}};
         check(!Rd(changed,act,patron.id),"no assumed permission");
         qtn({add(){throw Error("husband influence")}},changed,w(changed),request,act);
         const scored=Je(changed,act,{...request,husbandEncouraged:side==="encouragement"});
         check(scored.score===baseline.score,act+" "+side+" score "+baseline.score+" vs "+scored.score);
       }
     }
   }
   const {wifeHasFloor,ax,Ote,hWe,mYe,K,Ji,aH,Uk}=test;
   const active={...withTraits(0.95),tavernCleanliness:55};
   check(wifeHasFloor(active)&&!wifeHasFloor(standard),"dominance threshold");
   check(!wifeHasFloor({...active,rescuePending:{patronId:patron.id}}),"rescue");
   for (const danger of [{wasPressuredIntoStage:true},{pressureLevel:40},{elenaComfort:10}]) {
     const risk={...active,activeScene:{patron:{...encounter,...danger}}};
     check(!wifeHasFloor(risk),"pressure");
   }
   const shift=test.wifeCallsAcrossBar(active,{type:"wait"});
   check(shift.pendingEvent?.barOrder==="clean","wife speaks first");
   check(test.wifeCallsAcrossBar(shift,{type:"wait"})===shift,"existing panel");
   check(test.wifeCallsAcrossBar(standard,{type:"wait"})===standard,"ordinary behavior");
   const quiet={...active,tavernCleanliness:100};
   check(hWe(quiet,"stop").pendingEvent.barOrder==="space","clean room fallback");
   const menu=ax(active);
   check(!menu.choices.some(c=>["tell_no","pull_away","stop"].includes(c.id)),"menu");
   check(Ote(active).pendingEvent?.barOrder==="clean","spontaneous order");
   for(const choice of ["step_in","pull_away","stop","send_errand","tell_no"]){
     const refused=hWe(active,choice);
     check(K(refused)&&refused.pendingEvent?.barOrder==="clean",choice);
   }
   check(K(aH(active,patron.id)),"ejection");
   const order=Uk(active,{type:"patron_interaction_choice",choiceId:"step_in"});
   check(order.pendingEvent?.barOrder==="clean","dispatch step");
   for(const answer of ["obey","ignore","object"]){
     const out=mYe(order,"bar_"+answer);
     const memory=w(out).relationship.barOrders;
     check(memory?.last===answer&&K(out)?.barOrderAnswered,"resolve "+answer);
     check(Ji(out)===(answer==="obey"?"clean_taproom":Ji(active)),"work "+answer);
     check(!hWe(out,"stop").pendingEvent,"no repeat");
     const finished=Bt(out,"patron_satisfied",{playerWitnessed:true});
     const moment=w(finished).moments?.at(-1);
     check(moment?.dismissal?.tried && moment.answer==="watched","dismissal "+JSON.stringify(moment));
     const callback=test.JZt(finished,moment,"called_out");
     check(callback.includes("Robin")&&!callback.includes("did nothing"),"callback "+callback);
     if(answer==="obey"){
       check(callback.includes("missed a spot"),"cloth "+callback);
       const spontaneous=Bt(mYe(shift,"bar_obey"),"patron_satisfied",{playerWitnessed:true});
       const first=w(spontaneous).moments.at(-1);
       check(!first.dismissal.tried&&test.JZt(spontaneous,first,"wondered").includes("good night"),"spontaneous order");
       const restricted={...moment,raised:undefined,readAtTime:{...moment.readAtTime,restriction:100,restrictionClarity:100,encouragement:0}};
       const confident={...finished,characters:{...finished.characters,[id]:{...w(finished),attributes:{...w(finished).attributes,confidence:90}}}};
       check(test.AHe(confident,{...restricted,dismissal:undefined})==="called_out"&&test.AHe(confident,restricted)==="wondered","native confrontation");
       const normal={...moment,dismissal:undefined};
       check(test.JZt(finished,normal,"called_out").includes("You watched"),"ordinary moment");
       check(!test.JZt(finished,{...moment,forced:true},"called_out").includes("missed a spot"),"forced");
       check(!test.RHe(finished,"wondered",moment,finished.slot).some(c=>c.label.includes("Next time I step in")),"reply");
       dt.getState().set({patronTone:"teasing"});
       check(test.JZt(finished,moment,"tested").includes("spotless"),"teasing");
       dt.getState().set({patronTone:"off"});
       check(test.JZt(finished,moment,"wondered").includes("I meant it"),"off");
       dt.getState().set({patronTone:"commanding"});
       __ww.setState({state:finished});
       __ww.getState().saveToSlot(2);
       check(__ww.getState().loadFromSlot(2)&&w(__ww.getState().state).moments.at(-1).dismissal.tried,"saved dismissal");
     }
     if(answer==="obey") {
       const worked=Uk(order,{type:"resolve_event",choiceId:"bar_obey"});
       check(worked.slot>order.slot&&w(worked).relationship.barOrders.streak===1,"work advances time");
       check(w(out).affinities.dominance>0.95,"growth");
       __ww.setState({state:out});
       __ww.getState().saveToSlot(1);
       check(__ww.getState().loadFromSlot(1)&&w(__ww.getState().state).relationship.barOrders.streak===1,"save memory");
     }
     if(answer==="object"){
       check(out.log.some(x=>x.text.includes("your vows")),"double standard");
       const again={...active,characters:out.characters};
       check(Ote(again).pendingEvent.text.includes("argument"),"remember objection");
     }
   }
   const run=(overrides={},reason="patron_satisfied",opts={})=>Bt({...state,activeScene:{...state.activeScene,patron:{...encounter,...overrides}}},reason,opts);
   const res=run(),wife=w(res);
   const away = patronTaunt(is(res,xe,"kitchen"),encounter,patron,"taproom");
   check(w(away).patronTauntCount===1,"private encounter");
   check(wife.patronTauntCount===1,JSON.stringify([sw(state),Zu(state,"taproom"),wife.lastPatronContext]));
   check(wife.lastTauntCategory==="kiss","kiss category");
   const ended=run(or(encounter,'sex_patron'),'patron_climax');
   check(w(ended).lastTauntCategory==="watched","watched "+JSON.stringify(w(ended).lastPatronContext));
   check(ended.pendingEvent.text.includes("holds your gaze"),"panel");
   const {npcSize,rememberSize,prefersLarger,sizeLimited,$Le}=test;
   check(s.player.penisSize===2,"average default");
   const fresh=Ku(state.slot,[],[],state.tavernReputation,state);
   check(fresh.penisSize===npcSize({name:fresh.name}) &&
     test.G0({...fresh,visitCount:1},state.slot,state).penisSize===fresh.penisSize,"returning patron");
   check(npcSize({sex:"f"})===null && npcSize({kinFemale:true})===null &&
     npcSize({generatedArchetype:{imageBase:"futanari, large penis"}})===3,"anatomy");
   const large={...patron,penisSize:4};
   const sex=or(encounter,"sex_patron");
   let history={...active,player:{...active.player,penisSize:0},customers:[large]};
   const visit=(base,guest=large,extra={})=>Bt({...base,customers:[guest],pendingEvent:null,
     activeScene:{patron:{...sex,...extra}}},"patron_climax",{playerWitnessed:false});
   check(!w(visit(history,large,{wasPressuredIntoStage:true})).relationship.recentSizes,"pressure");
   history=visit(visit(history));
   check(!prefersLarger(history,id),"early");
   history=visit(history);
   check(prefersLarger(history,id),"private history "+JSON.stringify([test.cY(history,id),w(history).relationship.recentSizes,w(history).lastPatronContext]));
   check(!prefersLarger({...history,player:s.player},id),"unaffected average");
   const smaller={...large,penisSize:1};
   check(!prefersLarger(visit(visit(visit(history,smaller),smaller),smaller),id),"fades");
   const witnessed=Bt({...history,pendingEvent:null,activeScene:{patron:sex}},"patron_climax");
   check(witnessed.log.some(x=>x.text.includes("Next to Robin")),"witnessed comparison");
   __ww.setState({state:history});
   __ww.getState().saveToSlot(2);
   check(__ww.getState().loadFromSlot(2)&&prefersLarger(__ww.getState().state,id),"size save");
   const scene={characterId:id,contact:{act:"sex",minutesAtAct:3,pleasure:{player:15,[id]:99}}};
   const bedroom={...active,player:history.player,characters:{...active.characters,[id]:{...w(active),stats:{...w(active).stats,arousal:95},relationship:w(history).relationship}},phase:"bedroom",pendingEvent:null,activeScene:{sex:scene}};
   check(!sizeLimited(bedroom,{contact:{act:"fingering"}}),"other acts");
   const turn=$Le(bedroom,"keep_going");
   check(turn.activeScene.sex.contact.pleasure[id]===95 && !turn.activeScene.sex.contact.herClimaxes &&
     turn.activeScene.sex.sizeRemarkMade,"limit "+JSON.stringify(turn.activeScene.sex));
   const normal=$Le({...bedroom,player:s.player},"keep_going");
   check(normal.activeScene.sex.contact.herClimaxes===1,"normal climax "+JSON.stringify(normal.activeScene.sex));
   dt.getState().set({patronTone:"off"});
   check(!$Le(bedroom,"keep_going").activeScene.sex.sizeRemarkMade,"quiet");
   dt.getState().set({patronTone:"commanding"});
   // Real settlement, next-night customer factory, service actions and verb routing.
   const {uIn,fIn,B9,taproomMemory}=test;
   const mem=g=>taproomMemory(w(g));
   const witness={...patron,id:"witness",name:"Jasper",age:33};
   const listener={...patron,id:"listener",name:"Nell",age:30,sex:"f"};
   const crowd=Zi({...active,characters:{...active.characters,[id]:{...w(active),
     attributes:{...w(active).attributes,confidence:95,openness:95}}}},witness,"taproom");
   const settle=(g,seen=true)=>Bt({...g,activeScene:{patron:encounter},pendingEvent:null},"patron_satisfied",{playerWitnessed:seen});
   {
     const {prefersFloor,KV,Kin,floorAttention}=test;
     const guest={...patron,intent:"interested",mood:"neutral"};
     const floorGame={...crowd,customers:[guest,witness],tavern:{...crowd.tavern,backRoomReady:true}};
     const evening=g=>({...floorGame,slot:g.slot+1440,day:(g.day??1)+1,characters:g.characters});
     const settleFloor=g=>Bt({...g,activeScene:{patron:or(encounter,"flirting")},pendingEvent:null},"patron_satisfied",{playerWitnessed:true});
     const canMove=g=>test.C6e(g,K(g)).eligible.some(item=>item.def.id==="take_to_back");
     check(prefersFloor(floorGame,K(floorGame))&&!canMove(floorGame),"outgoing first shift");
     const reserved=g=>({...g,characters:{...g.characters,[id]:{...w(g),latentTraits:[],
       affinities:{...w(g).affinities,exhibition:0},attributes:{...w(g).attributes,openness:40,confidence:40}}}});
     const regular={...floorGame,customers:[{...guest,tacticStyle:"smooth_charmer",walletGold:60,
       answersTonight:{"patron:Robin":{byCategory:{touch_breasts:{lastNight:test.je(floorGame.slot)-1,lastAnswer:"yes",recent:["yes"]}}}}},witness]};
     check(canMove(reserved(regular))&&!canMove(regular),"back room tactic respects floor preference");
     check(!prefersFloor(reserved(floorGame),encounter),"reserved first shift");
     check(!prefersFloor({...floorGame,customers:[guest]},encounter),"no audience");
     check(!prefersFloor(floorGame,{...encounter,deal:{}})&&!prefersFloor(floorGame,{...encounter,hasBeenRefused:true}),"private terms or refusal");
     const two=test.addStaff(floorGame,{id:test.zo.find(a=>a.id!==w(floorGame).archetypeId).id,role:"employee"});
     const sid="tavern_second",helper=two.characters[sid];
     const working={...two,activeScene:{patron:{...encounter,characterId:sid}},
       characters:{...two.characters,[sid]:{...helper,attributes:{...helper.attributes,openness:90,confidence:90}}}};
     check(test.Tn(working,sid,g=>prefersFloor(g,K(g))&&!canMove(g)),"second companion floor preference");
     const first=settleFloor(floorGame);
     check(mem(first).floorNights===1,"first witnessed evening "+JSON.stringify(mem(first)));
     check(mem(settleFloor(first)).floorNights===1,"once per evening");
     const second=settleFloor(evening(first)), third=settleFloor(evening(second)), fourth=settleFloor(evening(third));
     check(prefersFloor(reserved(evening(second)),encounter),"preference after two shifts");
     check(mem(fourth).floorNights===4,"four evenings");
     const mature=evening(fourth);
     check(test.approachWeight({...mature,activeScene:{}})>test.approachWeight({...floorGame,activeScene:{}}),"more public approaches");
     const pressure=g=>KV(g,"sex_vaginal",{activeCustomerId:guest.id},w(g));
     check(pressure(mature)<pressure(floorGame),"visibility "+pressure(mature)+" vs "+pressure(floorGame));
     check(prefersFloor(mature,K(mature)) && Kin(mature,K(mature),"sex_vaginal").where==="here","prefer floor");
     const decline=CN(mature,{room:"back_room",by:"him"}).state;
     check(K(decline)?.backRoomProposedThisInteraction && !K(decline).privateAsk &&
       decline.log.some(x=>x.text.includes("staying right here")),"private invitation");
     check(floorAttention({...mature,activeScene:{}},guest)===1.5 && floorAttention(mature,guest)===1,"attention");
     check(!mem(settleFloor({...floorGame,customers:[guest]})).floorNights,"no witnesses");
     check(!mem(settleFloor(is(floorGame,witness.id,"kitchen"))).floorNights,"different room");
     const uneasy={...mature,characters:{...mature.characters,[id]:{...w(mature),feelings:[{emotion:"guilt",intensity:77}]}}};
     check(!prefersFloor(uneasy,K(uneasy)),"high distress blocks public preference");
     const risky={...encounter,wasPressuredIntoStage:true};
     check(!prefersFloor(mature,risky)&&!mem(Bt({...floorGame,activeScene:{patron:risky}},"patron_satisfied")).floorNights,"pressure");
     const discrete={...mature,characters:{...mature.characters,[id]:{...w(mature),discreetWord:{day:1}}}};
     check(!prefersFloor(discrete,K(discrete)),"discretion");
     __ww.setState({state:mature});
     __ww.getState().saveToSlot(3);
     check(__ww.getState().loadFromSlot(3)&&mem(__ww.getState().state).floorNights===4,"floor memory persisted");
   }
   const publicEnd=settle(crowd);
   check(mem(publicEnd).heard.includes("Jasper")&&publicEnd.log.some(x=>x.text.includes("hide a grin")),"public "+JSON.stringify(mem(publicEnd)));
   check(mem(settle(publicEnd)).remarks===1,"no repeated embarrassment");
   check(!mem(settle(active)).remarks,"no audience");
   check(!mem(settle(standard)).regulars.length,"ordinary spouse");
   const privateEnd=settle(crowd,false);
   check(mem(privateEnd).regulars.length===1&&!mem(privateEnd).heard.length,"private meeting");
   const later={...crowd,characters:publicEnd.characters,slot:crowd.slot+1440,activeScene:{},customers:[]};
   const record={...patron,visitCount:1,boldness:30};
   const returning=test.G0(record,later.slot,later);
   check(returning.boldness===38 && test.G0(record,crowd.slot,crowd).boldness===35,"confidence");
   const greeted=uIn(Zi(later,returning,"taproom"),returning.id);
   check(greeted.log.some(x=>x.text.includes("Save me the seat")),"recognition");
   const floor=Zi(Zi(later,{...witness,status:"arrived"},"taproom"),listener,"taproom");
   const rumor=uIn(floor,witness.id);
   check(mem(rumor).heard.includes("Nell") && rumor.log.some(x=>x.text.includes("leans toward Nell")),"gossip");
   check(fIn(rumor,witness.id).log.filter(x=>x.text.includes("leans toward Nell")).length===1,"one rumor");
   check(!mem(uIn({...floor,slot:floor.slot+7*1440},witness.id)).gossipNight,"stale gossip");
   dt.getState().set({patronTone:"off"});
   check(!mem(settle(crowd)).heard.length && !mem(uIn(floor,witness.id)).gossipNight,"quiet floor");
   dt.getState().set({patronTone:"commanding"});
   const other={...w(standard),id:"other",name:"Emma",age:26};
   const room=is({...floor,characters:{...floor.characters,other}},"other","taproom");
   const flirt={type:"verb",verb:"flirt",target:{kind:"character",id:"other"}};
   const nell={kind:"patron",name:"Nell"},player={kind:"player"};
   check(!mem(B9(floor,{...flirt,target:{kind:"patron",name:"Absent"}})).objections,"blocked flirt");
   check(test.qpn(floor,"flirt",player,nell,"ask")===null,"female guest can flirt");
   check(test.qpn(floor,"kiss",player,nell,"ask")===null && test.qpn(floor,"kiss",player,nell,"try")!==null,"guest choice");
   check(mem(B9(floor,{...flirt,target:nell})).objections===1,"visible flirting");
   const pair={...floor,customers:floor.customers.map(p=>({...p,status:"drinking",intent:p.sex==="f"?"drink_only":"interested",arrivedAtSlot:floor.slot-10}))};
   const savedRandom=Math.random;
   try {
     Math.random=()=>0;
     const play=test.TWe(pair).state;
     check(play.customers[1].courting && !play.customers[1].courtingDone,"flirt back "+JSON.stringify(play.log.slice(-2)));
     check(test.guestTurn(play)===play,"courtship cooldown");
     const kiss=test.guestTurn({...play,slot:play.slot+9});
     check(kiss.customers[1].courtingDone && kiss.log.some(x=>x.text.includes("kiss")),"kiss "+JSON.stringify(kiss.log.slice(-1)));
     check(test.guestTurn(kiss)===kiss,"completed courtship");
     let rolls=0;
     Math.random=()=>rolls++===0 ? 0 : .999;
     const declined=test.guestTurn(pair);
     check(declined.customers[1].courtingDone && !test.HSe(declined,{kind:"patron",name:"Jasper"},nell),"declined flirt");
     const afterNo={...declined,slot:declined.slot+10};
     check(test.guestTurn(afterNo)===afterNo,"no repeat after refusal");
     Math.random=()=>0;
     const saved={...pair,pendingEvent:{type:"flirt"}};
     check(test.guestTurn(saved)===saved,"pending event");
     const arrival={...pair,customers:pair.customers.map(p=>p.id==="listener"?{...p,status:"arrived"}:p)};
     check(test.HSe(uIn(arrival,"listener"),nell,player)>0,"greeting attraction");
   } finally { Math.random=savedRandom; }
   const companion={...patron,intent:"interested",mood:"neutral"};
   const willing={...active,activeScene:{},customers:[companion]};
   const move=test.g7t().find(x=>x.id==="desire_approach_patron");
   const start=move.execute(willing,test.s3e(willing)).state;
   check(K(start)?.elenaInitiated && start.log.some(x=>x.text.includes("catches your eye")),"her initiative");
   check(test.warmReception(willing,companion.id,"let_handle",{confidence:75})==="warm","flirts back");
   check(test.warmReception({...willing,rescuePending:{}},companion.id,"let_handle",{confidence:75})==="laughed_off","normal reaction during rescue");
   const req={kind:"patron_request",activeCustomerId:companion.id,comfortWithPatron:65};
   const boosted=(g,r)=>test.AE(g,"sex_vaginal",r).contributions.some(c=>c.label==="her choice of company");
   check(boosted(willing,req)&&!boosted(willing,{...req,pressureLevel:5})&&!boosted({...willing,rescuePending:{}},req),"willingness");
   const ask=test.nRe.find(x=>x.id==="ask_distressed_by_patrons");
   const troubled=g=>({...g,characters:{...g.characters,[id]:{...w(g),propositionPressure:{distressed:90}}}});
   check(!ask.available(troubled(willing))&&ask.available(troubled(standard)),"backup popup");
   check(w(visit(willing,companion)).propositionPressure?.distressed===0,"comfortable meeting");
   const {initiativeProfile,DL,assertiveApproach,KIN_SYNC,approachWeight,s4t}=test;
   const combined=["latent_dominant","likes_cheating","enjoys_making_him_jealous","latent_exhibitionist","public_thrill_seeker"];
   const bold=withTraits(1.5,combined);
   const eager={...willing,characters:{...bold.characters,[id]:{...w(bold),
     attributes:{...w(bold).attributes,openness:90,libido:90}}}};
   {
     const {shiftDress,yd,partyGuests}=test;
     const shift=shiftDress(eager);
     check(yd(w(shift))==="naked"&&w(shift).bareWork,"shift outfit");
     check(shiftDress(shift)===shift,"no repeated outfit change");
     check(yd(w(Uk(shift,{type:"lock_doors"})))===yd(w(eager)),"restore after shift");
     const dressed={...eager,characters:{...eager.characters,[id]:{...w(eager),latentTraits:[],affinities:{exhibition:0}}}};
     check(shiftDress(dressed)===dressed,"ordinary work clothes");
     const guests=[companion,witness].map(c=>({...c,sex:"m",age:35,status:"drinking",intent:"interested",mood:"neutral",
       isResident:false,cameWith:undefined,husband:undefined,stayTimer:80,personaTags:["young_bachelor"],
       attributes:{...c.attributes,openness:100},charm:99,boldness:98,chemistry:80,tacticStyle:"transactional",arrivedAtSlot:1180}));
     const game=Zi({...shift,slot:1320,patronRecords:guests.map(c=>({...c,visitCount:12,platonic:95,romantic:95,sexual:99,maxStageReached:"sex_patron"})),customers:[guests[0]],tavernReputation:{...shift.tavernReputation,notoriety:90},
       characters:{...shift.characters,[id]:{...w(shift),stats:{...w(shift).stats,arousal:98,energy:90,mood:95},
       attributes:{...w(shift).attributes,openness:100,confidence:100,libido:100,caution:0,loyalty:0,sexLove:0},
       affinities:{...w(shift).affinities,exhibition:2,group:2}}}},guests[1],"taproom");
     check(partyGuests(game).length===2,"party candidates "+partyGuests(game).length);
     check(partyGuests({...game,rescuePending:{}}).length===0,"rescue");
     check(partyGuests({...game,customers:guests.map(c=>({...c,age:17}))}).length===0,"adults only");
     dt.getState().set({sfwMode:true});
     check(!w(shiftDress(shift)).bareWork&&!partyGuests(game).length,"safe mode");
     dt.getState().set({sfwMode:false});
     const attempt=g=>Uk(g,{type:"after_party"});
     const rand=Math.random;
     Math.random=()=>.99999;
     const declined=attempt({...game,tavernReputation:{...game.tavernReputation,notoriety:0}});
     Math.random=rand;
     check(declined.phase==="service"&&!K(declined)&&!partyGuests(declined).length,"decline leaves service open");
     Math.random=()=>0;
     const booked=attempt(game); Math.random=rand;
     check(K(booked)?.afterParty&&K(booked).joinedPatronIds.length===1&&booked.phase==="closed","party "+JSON.stringify(booked.log.slice(-2)));
     check(!partyGuests(booked).length,"no repeat");
     __ww.setState({state:booked});
     __ww.getState().saveToSlot(2);
     check(__ww.getState().loadFromSlot(2)&&K(__ww.getState().state)?.joinedPatronIds.length===1,"party save");
     const minute=Uk(booked,{type:"wait",minutes:1});
     check(minute.slot>booked.slot&&K(minute)?.joinedPatronIds?.length,"group tick "+JSON.stringify(minute.log.slice(-2)));
     const prep={...game,customers:[],phase:"prep",slot:840,characters:{...game.characters,[id]:w(eager)}};
     const {rU,nightDraw,nightBoost}=test;
     const open=g=>Uk(g,{type:"open_tavern",adultsOnly:true});
     const regular=Uk(prep,{type:"open_tavern"});
     check(!regular.adultsNight&&nightDraw(regular)===1,"regular opening");
     const opened=open(prep);
     check(opened.phase==="service"&&opened.adultsNight?.hosts.includes(id),"adults opening");
     const admit=(g,c)=>rU(g,c,undefined,"A visitor arrives.",false);
     const visitor={...guests[0],walletGold:24};
     check(!admit(opened,{...visitor,walletGold:9}).customers.length,"cover required");
     check(!admit(opened,{...visitor,age:17}).customers.length,"age gate");
     const seated=admit(opened,visitor);
     check(seated.customers[0].walletGold===14&&seated.economy.gold===opened.economy.gold+10&&
       seated.incomeBreakdownToday.admissions===10&&seated.goldEarnedToday===opened.goldEarnedToday+10,"admission income");
     check(nightBoost(is(seated,id,"taproom"),visitor)>1&&nightDraw(seated)>1,"night activity");
     __ww.setState({state:seated});
     __ww.getState().saveToSlot(2);
     check(__ww.getState().loadFromSlot(2),"night save");
     const repeat=admit({...__ww.getState().state,customers:[]},visitor);
     check(repeat.incomeBreakdownToday.admissions===10&&repeat.customers[0].walletGold===24,"no double cover");
     let busy=seated;
     for(const name of ["Jasper","Arthur","Will","Tom"]) busy=admit(busy,{...visitor,name,id:name});
     check(busy.nightFollowing===1&&busy.tavernReputation.notoriety===92&&nightDraw(busy)>nightDraw(seated),"crowd progression");
     check(!Uk(busy,{type:"lock_doors"}).adultsNight,"close event");
     const pair=test.addStaff(prep,{id:test.zo.find(a=>a.id!==w(prep).archetypeId).id,role:"employee"});
     const second=pair.characters.tavern_second;
     const duo=open({...pair,characters:{...pair.characters,tavern_second:{...second,latentTraits:combined,
       stats:{...second.stats,energy:90},attributes:{...second.attributes,openness:95}}}});
     check(duo.adultsNight.hosts.length===2,"two hosts");
     const solo=Uk(duo,{type:"finish_hosting",id});
     check(solo.adultsNight?.hosts.join()==="tavern_second","one steps down");
     check(!shiftDress({...solo,characters:{...solo.characters,tavern_second:{...solo.characters.tavern_second,stats:{...second.stats,energy:20}}}}).adultsNight,"exhausted host");
     dt.getState().set({sfwMode:true});
     check(!open(prep).adultsNight&&!shiftDress(seated).adultsNight,"safe mode night");
     dt.getState().set({sfwMode:false});
     window.nightPrep=prep;
     window.partySample=game;
   }
   check([.3,.8,1.1,1.6,1.9].every((x,i)=>initiativeProfile(w(withTraits(x))).level===i),"control tiers");
   check(approachWeight(eager)>approachWeight(willing)&&initiativeProfile(w(eager)).synergy===10,"traits reinforce");
   const grow=visit(eager,companion,{elenaInitiated:true});
   check(w(grow).affinities.dominance>1.5 && w(grow).relationship.initiativeNight===test.je(eager.slot),"growth");
   const repeatGrowth=visit({...eager,characters:grow.characters},companion,{elenaInitiated:true});
   check(w(repeatGrowth).affinities.dominance===w(grow).affinities.dominance,"one gain per shift");
   check(!w(visit(eager,companion,{elenaInitiated:true,pressureLevel:20})).relationship.initiativeNight,"no pressure growth");
   __ww.setState({state:grow});
   __ww.getState().saveToSlot(3);
   check(__ww.getState().loadFromSlot(3)&&w(__ww.getState().state).relationship.initiativeNight===test.je(eager.slot),"growth persists");
   function relative(kind,age,openness=90,libido=90){
     const person={id:"vis",name:"Rowan",belief:{rung:"nothing",sinceDay:0},warmth:50,strictness:30,lives:"same_town",past:"good",presence:0.3,regard:30,circle:1,age,sex:"m",alive:true,generation:kind==="parent_of"?-1:0,attributes:w(eager).attributes};
     const circle={of:id,home:"same_town",persons:[person],links:[{kind,from:"person:vis",to:"char:"+id}]};
     const g=KIN_SYNC({...eager,customers:[],circles:{[id]:circle},characters:{...eager.characters,[id]:{...w(eager),
       attributes:{...w(eager).attributes,openness,libido}}},
       visitingPeople:[{personId:"vis",of:id,arrivedSlot:eager.slot,leaveAtSlot:eager.slot+120}]});
     return {...g,customers:g.customers.map(p=>({...p,intent:"interested",status:"drinking",charm:85,boldness:70,chemistry:95,patronType:"regular"}))};
   }
   const choose=g=>assertiveApproach(g,test.s3e(g));
   for(const kind of ["parent_of","sibling_of"]){
     const g=relative(kind,kind==="parent_of"?55:28), guest=choose(g);
     check(guest?.kinPersonId==="vis","eligible visitor "+kind);
     const seated=move.execute(g,test.s3e(g)).state;
     check(K(seated)?.elenaInitiated && K(seated).customerId===guest.id,"initiates with "+kind);
     const scene={...encounter,customerName:guest.name,customerId:guest.id,elenaInitiated:true};
     check(DL(scene,guest,w(g),g).terms.initiative>0,"escalation "+kind);
     const ready=or({...scene,elenaComfort:95},"rubbing_patron");
     ready.contact={...ready.contact,minutesAtAct:test.BRe("rubbing_patron",w(g))};
     const poised={...g,patronRecords:[{...guest,visitCount:9,maxStageReached:"intimate",chemistry:95}],activeScene:{patron:ready},characters:{...g.characters,[id]:{...w(g),
       stats:{...w(g).stats,arousal:95},attributes:{...w(g).attributes,confidence:95,openness:98,loyalty:5,caution:5,libido:98,sexLove:5}}}};
     try {
       Math.random=()=>0;
       const decision=test.EC(poised,ready,guest);
       check(decision?.target==="sex_patron","native escalation "+kind+" "+JSON.stringify(test.h2(poised,ready,"sex_patron",{selfInitiated:60})));
       check(!s4t(ready,guest,w(g),{...g,visitingPeople:[]}),"expired visit");
     } finally { Math.random=savedRandom; }
     check(!choose(relative(kind,17))&&!choose(relative(kind,45,74))&&!choose(relative(kind,45,90,74)),"age and trait boundaries");
     check(!choose({...g,visitingPeople:[]})&&!choose({...g,customers:[{...guest,kinOf:"other"}]}),"unrelated or expired");
     check(!choose({...g,customers:[{...guest,intent:"drink_only"}]}),"drink only");
   }
   check(!choose(relative("friend_of",45)),"same name, different link");
   {
   const role=g=>test.roleHistory(w(g));
   const shiftFor=(base,offset,history)=>({...eager,slot:eager.slot+offset*1440,
     tavern:{...eager.tavern,backRoomReady:true},player:base.player,bonds:base.bonds,
     customers:[{...companion,arrivedAtSlot:eager.slot+offset*1440-10,stayTimer:80}],
     characters:{...eager.characters,[id]:{...w(eager),busyUntilSlot:0,currentTask:"idle",
       relationship:{...w(eager).relationship,roleReversal:history??role(base),
         taproom:{...mem(eager),regulars:[{name:companion.name,count:2,night:1}]}}}}});
   const offer=g=>test.wifeCallsAcrossBar(g,{type:"wait"});
   const pick=(g,choice)=>Uk(g,{type:"resolve_event",choiceId:"role_"+choice});
   const ask=offer(shiftFor(eager,0));
   check(ask.pendingEvent?.roleOffer?.kind==="interest","interest "+JSON.stringify(test.Yvn(ask,id)));
   check(!offer({...eager,customers:[]}).pendingEvent,"history required");
   check(!offer(shiftFor(pick(ask,"stop"),1)).pendingEvent,"permanent opt out");
   check(!offer(shiftFor(pick(ask,"later"),0)).pendingEvent,"cooldown");
   const first=pick(ask,"yes");
   const clothes=offer(shiftFor(first,1));
   check(clothes.pendingEvent?.roleOffer.kind==="ribbon","second night");
   check(role(pick(clothes,"skip")).stage===2,"clothing optional");
   const worn=pick(clothes,"wear");
   check(worn.player.borrowedApronNight===test.je(clothes.slot),"apron");
   const invited=shiftFor(worn,2);
   check(!offer({...invited,customers:[{...companion,kinPersonId:"vis"}]}).pendingEvent,"unrelated regular only");
   check(test.qpn(invited,"kiss",player,{kind:"patron",name:"Robin"},"try")!==null,"only ask verbs");
   check(!offer({...invited,rescuePending:{patronId:companion.id}}).pendingEvent,"rescue priority");
   const introduction=offer(invited);
   check(introduction.pendingEvent?.roleOffer?.kind==="introduce","introduction "+test.qpn(introduction,"flirt",player,{kind:"patron",name:"Robin"},"ask"));
   try {
     Math.random=()=>.999;
     const no=pick(introduction,"meet");
     check(role(no).partners.length===0 && role(no).lastReply?.yes===false,"guest declines");
     Math.random=()=>0;
     const met=pick(introduction,"meet");
     check(role(met).stage===3 && !mem(met).objections,"reciprocated");
     const date=offer(shiftFor(met,3));
     check(date.pendingEvent?.roleOffer?.kind==="date","date "+JSON.stringify(role(date)));
     const closedRoom=pick({...date,tavern:{...date.tavern,backRoomReady:false}},"date");
     check(!closedRoom.pendingEvent?.roleOffer,"room must be ready");
     const alone=pick(date,"date");
     check(alone.pendingEvent?.roleOffer?.kind==="private","separate consent "+JSON.stringify(alone.log.slice(-2)));
     __ww.setState({state:alone});
     __ww.getState().saveToSlot(3);
     check(__ww.getState().loadFromSlot(3)&&__ww.getState().state.pendingEvent?.roleOffer?.kind==="private","saved invite");
     window.pendingRoleSample=alone;
     Math.random=()=>.999;
     check(role(pick(alone,"oral")).lastReply.yes===false,"patron declines further intimacy");
     Math.random=()=>0;
     check(role(pick(alone,"kiss")).stage===3,"kiss only");
     check(role(pick({...alone,customers:[]},"oral")).stage===3,"guest departed");
     for(const option of ["oral","anal"]){
       const start=pick(alone,option);
       const turn=(g,id)=>Uk(g,{type:"scene_action",actionId:"partner_"+id});
       const scene=g=>g.activeScene?.sex;
       const contact=g=>scene(g)?.contact;
       const partner=start.customers.find(c=>c.id===scene(start)?.characterId);
       check(scene(start)?.rolePartner && partner && start.pendingEvent.type==="sex_scene","interactive "+option);
       check(test.il(start).men.has(partner.id)&&!test.il(start).women.has(id),"correct participants");
       check(contact(start).act===(option==="oral"?"blowjob":"anal"),"act");
       check(role(start).stage===4&&role(start).answers.at(-1).answer===option,"established "+option);
       const stopped=turn(start,"stop");
       check(!scene(stopped)&&test.Qe(stopped)==="taproom"&&test.ue(stopped,partner.id)==="taproom","return");
       const tick=turn(start,"steady");
       check(scene(tick),"tick ended "+JSON.stringify([tick.log.slice(-3),tick.pendingEvent?.type,tick.alertQueue?.length,test.Qe(tick),test.ue(tick,partner.id),tick.customers.find(c=>c.id===partner.id)?.status]));
       check(tick.slot===start.slot+1&&test.Pm(scene(tick))>15&&test.mn(scene(tick))>15,"tick "+JSON.stringify([tick.slot,start.slot,scene(tick)]));
       check(test.mn(scene(turn(start,"slow")))<test.mn(scene(turn(start,"fast"))),"pace");
       check(test.mn(scene(turn(start,"pause")))===15,"pause");
       check(!scene(turn({...start,customers:[]},"steady")),"gone");
       const limit={...start,activeScene:{...start.activeScene,sex:{...scene(start),startedAtSlot:start.slot-29}}};
       check(!scene(turn(limit,"pause")),"time limit");
       test.dt.getState().set({sfwMode:true});
       check(!scene(turn(start,"steady")),"safe mode interrupts scene");
       test.dt.getState().set({sfwMode:false});
       Math.random=()=>.999;
       const refusal=turn(tick,"switch");
       check(scene(refusal)?.switchDeclined&&contact(refusal).act===contact(tick).act&&
         !refusal.pendingEvent.choices.some(c=>c.id==="partner_switch"),"switch refusal");
       Math.random=()=>0;
       const changed=turn(tick,"switch");
       check(contact(changed).act!==contact(tick).act,"switch");
       __ww.setState({state:tick});
       __ww.getState().saveToSlot(3);
       check(__ww.getState().loadFromSlot(3)&&contact(__ww.getState().state)?.minutesAtAct===1,"save during scene");
       const loaded=__ww.getState().state;
       if(option==="anal") window.partnerSample=loaded;
       let finish=loaded;
       for(let i=0;i<25&&scene(finish)&&test.mn(scene(finish))<100;i++)
         finish=turn(finish,scene(finish).playerFinished?"fast":"focus");
       check(scene(finish)?.playerFinished&&test.mn(scene(finish))===100,"shared progression "+JSON.stringify([scene(finish),finish.log.slice(-2)]));
       check(finish.player.climaxSlots?.length&&finish.customers.find(c=>c.id===partner.id).climaxSlots?.length,"climax history");
       check(!scene(turn(finish,"end")),"finish cleanup");
       if(option==="anal"){
         const visit=base=>test.Lne(test.I6e(test.NS({...shiftFor(base,4),pendingCollectorVisit:true,
           economy:{...base.economy,gold:30,debt:300,collectorStallStreak:2}}),"him"));
         const ask=(g,action)=>Uk(g,{type:"resolve_event",choiceId:"neg:"+action});
         const demand=g=>ask(visit(g),"hear");
         const special=g=>g.collectorNeg?.offered==="wayward.personal";
         check(!special(demand(stopped)),"immediate exit stays private");
         const prior=turn(finish,"end");
         const due=visit(prior);
         check(!special(ask({...due,economy:{...due.economy,debt:0}},"hear")),"no debt");
         check(!special(ask({...due,tavern:{...due.tavern,backRoomReady:false}},"hear")),"no room");
         test.dt.getState().set({sfwMode:true});
         check(!special(ask(due,"hear")),"safe mode hides demand");
         test.dt.getState().set({sfwMode:false});
         const offer=ask(due,"hear");
         check(special(offer),"collector demand "+JSON.stringify([offer.collectorNeg,offer.pendingEvent?.text,prior.player.privatePatronKnown]));
         check(!special(ask(offer,"push"))&&!ask(offer,"push").gameOver,"counteroffer");
         check(ask(offer,"pay").economy.debt===270,"coin remains available");
         const deal=ask(offer,"take");
         check(scene(deal)?.debtDeal&&contact(deal).act==="anal"&&deal.customers.some(c=>c.isCollector),"collector joins");
         const price=scene(deal).debtDeal.credit;
         check(offer.pendingEvent.text.includes(price+"g")&&!deal.pendingEvent.choices.some(c=>c.id==="partner_switch"),"terms");
         const early=turn(turn(deal,"steady"),"stop");
         check(early.economy.debt===300&&!early.customers.some(c=>c.isCollector)&&early.pendingEvent?.type==="collector_visit"&&!special(early),"early exit "+JSON.stringify(early.log.slice(-3)));
         __ww.setState({state:deal});
         __ww.getState().saveToSlot(3);
         check(__ww.getState().loadFromSlot(3),"load agreement");
         let paid=__ww.getState().state;
         for(let k=0;k<29&&scene(paid)&&test.mn(scene(paid))<100;k++)paid=turn(paid,"fast");
         check(scene(paid)&&test.mn(scene(paid))===100,"collector completion "+JSON.stringify(paid.log.slice(-3)));
         paid=turn(paid,"end");
         check(test.Yo(paid).work.ledger.at(-1).paid===price,"ledger credit");
         check(paid.economy.debt===300-price&&paid.economy.gold===30&&!paid.economy.collectorStallStreak&&
           !paid.customers.some(c=>c.isCollector)&&!scene(paid),"payment "+JSON.stringify(paid.economy));
       }
     }
   } finally { Math.random=savedRandom; }
   }
   const seen=B9(room,flirt);
   check(mem(seen).objections===1&&w(seen).relationship.trust<w(floor).relationship.trust,"loyalty "+JSON.stringify(seen.log.slice(-2)));
   check(mem(B9(seen,flirt)).objections===1,"no stacking");
   check(!mem(B9(is(room,id,"kitchen"),flirt)).objections,"unseen flirt");
   check(!mem(B9(floor,{...flirt,target:{kind:"character",id}})).objections,"own wife");
   __ww.setState({state:rumor});
   __ww.getState().saveToSlot(3);
   check(__ww.getState().loadFromSlot(3)&&mem(__ww.getState().state).heard.includes("Nell"),"saved gossip");
   const morning=dxn(res);
   check(morning.log.some(entry=>entry.text.includes('bring me my breakfast')),"morning dialogue");
   check(w(morning).lastPatronContext.acknowledged && dxn(morning)===morning,"morning once");
   check(w(run({playerEncouragements:1})).lastTauntCategory==="encouraged","encouragement");
   for(const hidden of [run({wasPressuredIntoStage:true}),run({coercedSinceSlot:state.slot}),run({},"player_intervened"),run({},"patron_satisfied",{playerWitnessed:false})])check(!w(hidden).patronTauntCount,"unexpected taunt");
   state={...state,characters:{...state.characters,[id]:{...w(state),patronTauntCount:1,lastTauntPatron:"Robin"}}};
   check(w(run()).lastTauntCategory==="repeat","repeat visitor");
   const select=patronToneControl(dt.getState()).props.children[1].props.children[1];
   select.props.onChange({target:{value:"off"}});
   check(w(run()).patronTauntCount===1,"tone off");
   select.props.onChange({target:{value:"teasing"}});
   check(w(run()).patronTauntCount===2,"teasing");
   return "OK";
 }));
 await page.evaluate(()=>{
   test.dt.getState().set({ageAffirmed:true,contentAcknowledged:true,sfwMode:false});
   __ww.setState({started:false});
 });
 page.setDefaultTimeout(4000);
 await page.getByRole("button",{name:"Settings",exact:true}).first().click();
 await page.getByLabel("Starting penis size").selectOption("1");
 if(!await page.evaluate(()=>test.qb().player.penisSize===1))throw Error("starting size");
 await page.evaluate(()=>__ww.setState({started:true}));
 await page.waitForTimeout(300);
 if(await page.getByText("Skip",{exact:true}).count())await page.getByText("Skip",{exact:true}).click();
 await page.evaluate(()=>__ww.setState({state:window.pendingRoleSample}));
 await page.waitForTimeout(250);
 if(await page.getByText("Skip",{exact:true}).count())await page.getByText("Skip",{exact:true}).click();
 await page.waitForTimeout(900);
 await page.getByRole("button",{name:/Just the kiss/}).first().click();
 await page.waitForFunction(()=>test.roleHistory(test.w(__ww.getState().state)).answers.at(-1)?.answer==="kiss");
 if(!await page.evaluate(()=>test.roleHistory(test.w(__ww.getState().state)).answers.at(-1).answer==="kiss")) throw Error("mobile choice");
 await page.evaluate(()=>{window.beforePartner=__ww.getState().state;__ww.setState({state:window.partnerSample})});
 await page.waitForTimeout(900);
 await page.getByRole("button",{name:/Keep going/i}).first().click();
 await page.waitForFunction(()=>__ww.getState().state.activeScene?.sex?.contact.minutesAtAct===2);
 await page.waitForTimeout(900);
 await page.getByRole("button",{name:/Stop now/i}).first().click();
 await page.waitForFunction(()=>!__ww.getState().state.activeScene?.sex);
 await page.waitForTimeout(300);
 await page.evaluate(()=>__ww.setState({state:window.nightPrep}));
 await page.waitForTimeout(700);
 await page.getByRole("button",{name:/Adults-Only Tavern Night/i}).first().click();
 await page.waitForFunction(()=>__ww.getState().state.adultsNight?.hosts.length===1);
 await page.getByRole("button",{name:/finish hosting/i}).first().click();
 await page.waitForFunction(()=>!__ww.getState().state.adultsNight);
 await page.evaluate(()=>__ww.setState({state:window.partySample}));
 await page.waitForTimeout(700);
 const button=page.getByRole("button",{name:/Close for an after-party/i}).first();
 await button.waitFor({state:"visible",timeout:3500});
 if(!await button.isEnabled())throw Error("party button unavailable");
 await page.evaluate(()=>__ww.setState({state:window.beforePartner}));
 await page.waitForTimeout(300);
 if(await page.getByText("Skip",{exact:true}).count())await page.getByText("Skip",{exact:true}).click();
 await page.getByTitle("Menu",{exact:true}).first().click();
 await page.getByRole("button",{name:"Settings",exact:true}).first().click();
 await page.getByLabel("Your penis size").selectOption("4");
 if(!await page.evaluate(()=>__ww.getState().state.player.penisSize===4))throw Error("current size");
 await page.reload();
 if(!await page.evaluate(()=>test.dt.getState().patronTone==='teasing'))throw Error("setting lost");
 if(errors.length)throw Error(errors.join("; "));
 await page.close();
}
}finally{await browser.close()}
})()
