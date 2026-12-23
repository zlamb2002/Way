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
   const body=require('fs').readFileSync(require('path').resolve(__dirname,'../..',file),'utf8').replace('function Bt(e,t,n){',
     'window.test={Bt,or,sw,patronTaunt,patronToneControl,dxn,is,Zu,w,Ku,Zi,get xe(){return xe},get dt(){return dt}};function Bt(e,t,n){');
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
   const encounter=or({characterId:id,customerId:patron.id,customerName:patron.name,contact:{minutesAtAct:3,pleasure:{[patron.id]:40,[id]:50}},activity:"conversation",ticksElapsed:4,elenaComfort:80,patronBoldness:30,patronCharm:50,playerEncouragements:0,startedAtSlot:state.slot-4,stalled:0,playerEngaged:false,pressureLevel:0},"intimate");
   const run=(overrides={},reason="patron_satisfied",opts={})=>Bt({...state,activeScene:{...state.activeScene,patron:{...encounter,...overrides}}},reason,opts);
   const res=run(),wife=w(res);
   const away = patronTaunt(is(res,xe,"kitchen"),encounter,patron,"taproom");
   check(w(away).patronTauntCount===1,"private encounter");
   check(wife.patronTauntCount===1,JSON.stringify([sw(state),Zu(state,"taproom"),wife.lastPatronContext]));
   check(wife.lastTauntCategory==="kiss","kiss category");
   const ended=run(or(encounter,'sex_patron'),'patron_climax');
   check(w(ended).lastTauntCategory==="watched","watched "+JSON.stringify(w(ended).lastPatronContext));
   check(ended.pendingEvent.text.includes("holds your gaze"),"panel");
   const morning=dxn(res);
   check(morning.log.some(entry=>entry.text.includes('bring me my breakfast')),"morning dialogue");
   check(w(morning).lastPatronContext.acknowledged && dxn(morning)===morning,"morning once");
   check(w(run({playerEncouragements:1})).lastTauntCategory==="encouraged","encouragement");
   for(const hidden of [run({wasPressuredIntoStage:true}),run({coercedSinceSlot:state.slot}),run({},"player_intervened"),run({},"patron_satisfied",{playerWitnessed:false})])check(!w(hidden).patronTauntCount,"unexpected taunt");
   state={...state,characters:{...state.characters,[id]:{...w(state),patronTauntCount:1,lastTauntPatron:"Robin"}}};
   check(w(run()).lastTauntCategory==="repeat","repeat visitor");
   const select=patronToneControl(dt.getState()).props.children[1];
   select.props.onChange({target:{value:"off"}});
   check(w(run()).patronTauntCount===1,"tone off");
   select.props.onChange({target:{value:"teasing"}});
   check(w(run()).patronTauntCount===2,"teasing");
   return "OK";
 }));
 await page.reload();
 if(!await page.evaluate(()=>test.dt.getState().patronTone==='teasing'))throw Error("setting lost");
 if(errors.length)throw Error(errors.join("; "));
 await page.close();
}
}finally{await browser.close()}
})()
