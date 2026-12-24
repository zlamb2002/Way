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
    'window.engine={qb,sw,An,Eq,zo,Vv,Q_,QSe,gr,jn,OK,cY,Xv,Nn,ur,Lqt,get dt(){return dt}};const _Y=[{id:"spouse"');
  await page.route('**/*',r=>r.request().resourceType()==='document'
    ? r.fulfill({body:html,contentType:'text/html'}) : r.abort());
  await page.goto('http://localhost/index.html');
  page.setDefaultTimeout(3500);
  await page.evaluate(()=>{
    engine.dt.getState().set({ageAffirmed:true,contentAcknowledged:true,sfwMode:true});
    __ww.getState().beginNewGame();
  });
  for (const label of ['Wife','Sweetheart','Friend','Employee','Sister','Daughter']) {
    await page.getByRole('button',{name:label,exact:true}).click();
  }
  if(await page.getByRole('button',{name:'Step-sister'}).count()) throw Error('Old picker');
  await page.evaluate(()=>{
    const {qb,sw,An,Eq,zo,Vv,Q_,QSe,gr,jn,OK,cY,Xv,Nn,ur,Lqt}=engine;
    const assert=(value,label)=>{if(!value)throw Error(label)};
    assert(__ww.getState().pendingRelationshipType==='child','Daughter selection');
    for(const [role,her,him] of [['sibling','sister','brother'],['child','daughter','father'],['step_sibling','step-sister','stepbrother']]){
      for(const woman of zo){
        const intro=Eq(woman,{},role);
        if(role!=='step_sibling') assert(!/step-?brother|husband|married|wedding/i.test(intro),intro);
        const g=__ww.getState();
        g.setPendingRelationshipType(role);
        g.startGameWithWifeArchetype(woman.id);
        g.saveToSlot(1);
        g.returnToTitle();
        assert(g.loadFromSlot(1),'load '+role);
        const s=__ww.getState().state, id=s.primaryCharacterId, circle=jn(s,id);
        assert(sw(s)===role && Xv(s)===her && Nn(s)===him && An(s)==='elena_room','role '+role);
        assert(cY(s,id)>=18,'adult');
        const graph=Vv(s,circle);
        assert(graph.relation(Q_(id),'player')===role,'tree '+role);
        if(role==='child'){
          assert(OK(s,{kind:'player'})>=cY(s,id)+18,'age gap');
          assert(!circle.persons.some(p=>p.sex==='m'&&gr(s,circle,p)==='parent'),'extra father');
        }
        const lines=ur(s,{familial:['your stepsister','my stepbrother']});
        if(role!=='step_sibling') {
          assert(lines.join(' ')==='your '+her+' my '+him,lines);
          assert(!Lqt(s).some(v=>/step-?sibling|parents marrying|brother\. Step/i.test(v.line)),'reflection');
        }
      }
    }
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
