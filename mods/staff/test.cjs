const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

async function checkBuild(browser, file) {
  const page = await browser.newPage({viewport:{width:390,height:844}});
  const errors = [];
  page.on('pageerror', err=>errors.push(err.message));
  // Expose engine functions in this test page only.
  const html = fs.readFileSync(path.resolve(__dirname,'../..',file),'utf8').replace(
    'const _Y=[{id:"spouse"',
    'window.engine={Ou,Jv,wo,WIn,Dkn,get s8e(){return s8e},is,qb,fo,el,ue,Pye,Qt,staffPay,staffMorning,addStaff,staffJobs,Uk,Rt,Tn,Ku,Zi,Zn,je,sw,An,Eq,zo,Vv,Q_,QSe,gr,jn,OK,cY,Xv,Nn,ur,Lqt,get dt(){return dt}};const _Y=[{id:"spouse"');
  await page.route('**/*',r=>r.request().resourceType()==='document'
    ? r.fulfill({body:html,contentType:'text/html'}) : r.abort());
  await page.goto('http://localhost/index.html');
  if(errors.length)throw Error(errors.join("; "));
  page.setDefaultTimeout(3500);
  await page.evaluate(()=>{
    engine.dt.getState().set({ageAffirmed:true,contentAcknowledged:true,sfwMode:true});
    __ww.getState().beginNewGame();
  });
  const ids=await page.evaluate(()=>engine.zo.map(a=>a.id));
  await page.getByLabel("Second companion",{exact:true}).selectOption(ids[2]);
  await page.getByLabel("Her relationship to you").selectOption("child");
  await page.evaluate(ids=>{
    const {fo,ue,el,jn,OK,cY,staffPay,staffMorning,addStaff,Uk,Rt,Tn,Ku,Zi,Pye,Qt}=engine;
    const check=(cond,msg)=>{if(!cond)throw Error(msg)};
    const sid="tavern_second",g=__ww.getState();
    g.startGameWithPicks(ids[0],{});
    const state=__ww.getState().state,main=state.primaryCharacterId;
    check(fo(state,main)==="spouse"&&fo(state,sid)==="child","family");
    check(el(state).includes(sid)&&jn(state,sid)&&cY(state,sid)>=18&&OK(state,{kind:"player"})>=cY(state,sid)+18,"age and circle");
    check(state.characters[sid].relationship!==state.characters[main].relationship,"separate relationships");
    check(addStaff(state,{id:ids[1],role:"employee"})===state,"no third");
    const talk=Uk(engine.is(state,"player","taproom"),{type:"talk_to_wife",characterId:sid});
    check(talk.pendingEvent?.characterId===sid,"talk "+talk.pendingEvent?.type+" "+talk.log.at(-1).text);
    const solo=engine.qb({wifeArchetypeId:ids[0]});
    check(addStaff(solo,{id:ids[0],role:"child"})===solo,"no duplicates");
    const hired=addStaff(solo,{id:ids[1],role:"employee"});
    const neutral=Qt(hired,sid,c=>({...c,latentTraits:[],feelings:[],relationship:{...c.relationship,trust:0}}));
    const changed=Rt(neutral,sid,s=>engine.Jv(engine.Ou(s,1),2,"company:drawn"));
    check(changed.characters[sid].relationship.trust===3&&engine.wo(changed.characters[sid])===6,"second companion gains");
    check(changed.characters[main].relationship.trust===neutral.characters[main].relationship.trust,"independent trust");
    check(staffPay(hired).economy.gold===solo.economy.gold-20,"wages");
    check(staffPay(state).economy.gold===state.economy.gold,"family");
    let work={...state,phase:"service",slot:1110,tavernCleanliness:20,readyFood:0};
    work=Qt(work,sid,c=>({...c,staffDuty:"clean"}));
    const clock=Uk(work,{type:"wait",minutes:1});
    check(clock.slot>work.slot&&clock.characters[sid].mind,"second mind "+clock.slot+" "+clock.pendingEvent?.type);
    const jobs=Tn(work,sid,Pye);
    check(jobs.length===1&&jobs[0].id==="job:clean","cleaning choice "+jobs.map(c=>c.id));
    work=Rt(work,sid,s=>Pye(s)[0].run(s).state);
    check(work.tavernCleanliness===25&&work.characters[sid].currentTask==="cleaning"&&work.characters[main].currentTask==="idle","clean");
    const guest={...Ku(work.slot,[],[],work.tavernReputation,work),status:"arrived",patience:1,maxPatience:100};
    work=Zi({...work,slot:work.slot+11},guest,"taproom");
    work=Qt(work,sid,c=>({...c,staffDuty:"floor",currentTask:"idle"}));
    work=Rt(work,sid,s=>Pye(s).find(j=>j.id==="job:greet").run(s).state);
    check(work.customers[0].status==="greeted","greeting");
    for(let i=0;i<20&&!work.pendingEvent;i++)work=Uk(work,{type:"wait"});
    check(work.characters[sid]&&ue(work,sid)&&work.primaryCharacterId===main,"work tick");
    g.saveToSlot(1);
    check(g.loadFromSlot(1)&&fo(__ww.getState().state,sid)==="child","load");
    const morning=staffMorning(engine.is(state,sid,"elena_room"));
    check(ue(morning,sid)==="taproom"&&fo(morning,sid)==="child","next morning");
    window.solo=solo;
    const room="staff_room",knock={type:"knock_on_door",room};
    check(engine.An(state)==="bedroom"&&Tn(state,sid,engine.An)===room,"separate beds");
    const other=addStaff(engine.qb({wifeArchetypeId:ids[0],relationshipType:"employee"}),{id:ids[2],role:"child"});
    check(engine.An(other)==="elena_room"&&Tn(other,sid,engine.An)===room,"two own rooms");
    const night=engine.WIn({...state,phase:"closed",slot:1480});
    check(ue(night,sid)===room&&ue(night,main)==="bedroom"&&night.primaryCharacterId===main,"turn in "+ue(night,sid));
    const later=engine.Dkn({...night,slot:night.slot+80,pendingEvent:undefined});
    check(later.characters[sid].currentTask==="sleeping"&&ue(later,sid)===room,"sleep in own bed");
    const separate=engine.WIn({...other,phase:"closed",slot:1480});
    check(ue(separate,main)==="elena_room"&&ue(separate,sid)===room,"separate non-spouse bedrooms");
    check(ue(Uk(state,knock),"player")==="bedroom","empty room");
    const home=engine.is(state,sid,room);
    const asleep=Qt(home,sid,c=>({...c,currentTask:"sleeping"}));
    check(ue(Uk(asleep,knock),"player")==="bedroom","asleep");
    const visit=Uk(home,knock);
    check(ue(visit,"player")===room&&ue(visit,main)==="bedroom","visit "+visit.log.at(-1).text);
    check(ue(Uk(visit,{type:"go_to_bedroom"}),"player")==="bedroom","return");
    check(ue(engine.s8e(home),sid)===room,"room sync");
    const oldDay=engine.is(state,sid,"elena_room");
    delete oldDay.locations[room];
    __ww.setState({state:oldDay});
    g.saveToSlot(3);
    check(g.loadFromSlot(3)&&ue(__ww.getState().state,sid)===room&&__ww.getState().state.characters[sid].retiredAtSlot==null,"daytime legacy room");
    const legacy={...state,phase:"bedroom",locations:{...state.locations}};
    delete legacy.locations[room];
    __ww.setState({state:legacy});
    g.saveToSlot(3);
    check(g.loadFromSlot(3)&&ue(__ww.getState().state,sid)===room,"old save");
    __ww.setState({state:night});
    g.saveToSlot(3);
    check(g.loadFromSlot(3)&&ue(__ww.getState().state,sid)===room,"night save");
    __ww.setState({state:home});
  },ids);
  await page.waitForTimeout(500);
  if(await page.getByText("Skip",{exact:true}).count())await page.getByText("Skip",{exact:true}).click();
  await page.getByRole("button",{name:/Knock on .*’s door/}).first().click();
  await page.getByRole("button",{name:/Back to your bedroom/}).first().click();
  await page.getByTitle("Menu",{exact:true}).first().click();
  await page.getByRole("button",{name:"Settings",exact:true}).first().click();
  await page.getByLabel(/’s priority/).last().selectOption("cook");
  if(!await page.evaluate(()=>__ww.getState().state.characters.tavern_second.staffDuty==="cook"))throw Error("duty");
  await page.evaluate(()=>{
    const g=__ww.getState();
    g.saveToSlot(2);
    if(!g.loadFromSlot(2)||__ww.getState().state.characters.tavern_second.staffDuty!=="cook")throw Error("saved duty");
    __ww.setState({state:window.solo});
  });
  await page.getByLabel("Second companion",{exact:true}).selectOption(ids[1]);
  await page.getByLabel("Her relationship to you").selectOption("employee");
  await page.getByRole("button",{name:/Recruit /}).click();
  await page.getByText("Tavern staff",{exact:true}).waitFor();
  await page.evaluate(()=>{
    const g=__ww.getState();
    if(engine.fo(g.state,"tavern_second")!=="employee")throw Error("employee role");
    g.undo();
    if(__ww.getState().state.characters.tavern_second)throw Error("undo recruitment");
  });
  await page.close();
  if(errors.length) throw Error(errors.join('; '));
  console.log(file,'OK');
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    for(const file of ['index.html','wayward-2026-12-21.html','site/index.html']) await checkBuild(browser,file);
  } finally {await browser.close()}
})();
