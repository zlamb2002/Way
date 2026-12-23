"""Add exact attribute controls to the Build Your Character page."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
START, END = b"/*EXACT-ATTRIBUTES-BEGIN*/", b"/*EXACT-ATTRIBUTES-END*/"
ANCHOR = b'function V3n({editId:e,onSaved:t,onBack:n}){'
HOOKS = [
    # Carry the exact values on the archetype a built character produces.
    ('imageCheckpoint:(($=e.imageCheckpoint)==null?void 0:$.trim())||void 0,...e.wardrobe?{wardrobe:e.wardrobe}:{}}}',
     'imageCheckpoint:(($=e.imageCheckpoint)==null?void 0:$.trim())||void 0,...e.wardrobe?{wardrobe:e.wardrobe}:{},...(e.exact?{exact:e.exact}:{})}}'),
    # Apply them after the game rolls her, before skills and traits are taken.
    ('o=Cct(e,t.customization,n,t.tastesPatch),s={openness:o.attributes.openness',
     'o=wwExactApply(e.exact,Cct(e,t.customization,n,t.tastesPatch)),s={openness:o.attributes.openness'),
    # The new card sits after "Set personality" and before "Image Model".
    ('u.jsxs(Jg,{title:"Image Model",onRoll:()=>L({imageCheckpoint:""}),children:[',
     'u.jsxs(Jg,{title:"Every Attribute (exact)",children:[u.jsx(WWExactPanel,{exact:a.exact,onChange:C=>L({exact:C})})]}),u.jsxs(Jg,{title:"Image Model",onRoll:()=>L({imageCheckpoint:""}),children:['),
    ('Hidden until you play: exact starting trait numbers,',
     'Hidden unless you set them in Every Attribute: exact starting trait numbers,'),
    ('Pick her face, body, background, and broad personality. The rest still surprises you.',
     'Pick her face, body, background, personality, and any attribute you want to set by hand. The rest still surprises you.'),
    # Starting stats, skills, trust and annoyance follow the exact values too.
    ('stats:{...Bct},traitsAtGeneration:s,attributes:o.attributes,skills:ect(t.customization,o.attributes),outfit:"modest",annoyance:0,relationship:{trust:50,patronInteractionsEncouraged:0},',
     'stats:wwExactStats(e.exact),traitsAtGeneration:s,attributes:o.attributes,skills:wwExactSkills(e.exact,ect(t.customization,o.attributes)),outfit:"modest",annoyance:wwExactStat(e.exact,"annoyance",0),relationship:{trust:wwExactStat(e.exact,"trust",50),patronInteractionsEncouraged:0},'),
    # Let the built-in Women screen pass exact values into the new game.
    ('function qb(e){fOt();const t=Bke,n=(e==null?void 0:e.generatedArchetype)??(e!=null&&e.wifeArchetypeId?G_(e.wifeArchetypeId):XO)??XO,o=()=>{',
     'function qb(e){fOt();const t=Bke,n0=(e==null?void 0:e.generatedArchetype)??(e!=null&&e.wifeArchetypeId?G_(e.wifeArchetypeId):XO)??XO,n=e!=null&&e.exact?{...n0,exact:n0.exact?{...n0.exact,...e.exact}:e.exact}:n0,o=()=>{'),
    ('startGameWithPicks:(n,o,s="none")=>{Kb(),hm(mu());const r=t().pendingCustomArchetype??void 0,a=r??G_(n)??XO;e({state:UF(qb({wifeArchetypeId:n,generatedArchetype:r,relationshipType:t().pendingRelationshipType,...wun(a,o,s)})),started:!0,',
     'startGameWithPicks:(n,o,s="none",W)=>{Kb(),hm(mu());const r=t().pendingCustomArchetype??void 0,a=r??G_(n)??XO;e({state:UF(qb({wifeArchetypeId:n,generatedArchetype:r,relationshipType:t().pendingRelationshipType,exact:W,...wun(a,o,s)})),started:!0,'),
    ('onBegin:(x,I)=>_(i,x,I)',
     'onBegin:(x,I,W)=>_(i,x,I,W)'),
    # "What is Mara like?" screen: keep exact values and show the full card for built-ins.
    ('[h,d]=X.useState(!1);NUe(o,()=>n(a,l));const m=ne(b=>b.pendingRelationshipType),p=!lPn(a,r)',
     '[h,d]=X.useState(!1),[XeC,setXeC]=X.useState(()=>void 0);NUe(o,()=>n(a,l,XeC));const m=ne(b=>b.pendingRelationshipType),p=!lPn(a,r)'),
    ('u.jsxs("button",{onClick:()=>n(a,l),className:"px-10 py-3 rounded-lg text-base font-semibold bg-amber-700',
     'u.jsxs("button",{onClick:()=>n(a,l,XeC),className:"px-10 py-3 rounded-lg text-base font-semibold bg-amber-700'),
    ('children:"With Surprise on, she may turn out a little different from this."})]}),u.jsxs("div",{className:"rounded-lg border border-stone-700 bg-stone-800/40 px-[0.85rem] mb-4",children:[u.jsx($Ue,{label:"Surprise"',
     'children:"With Surprise on, she may turn out a little different from this."})]}),!t&&u.jsxs("div",{className:"rounded-lg border border-stone-700 bg-stone-800/40 px-4 py-4 mb-4",children:[u.jsx("h3",{className:"text-sm font-semibold text-amber-400 uppercase tracking-wide mb-3",children:"Customize Everything About Her"}),u.jsx(WWExactPanel,{exact:XeC,onChange:setXeC})]}),u.jsxs("div",{className:"rounded-lg border border-stone-700 bg-stone-800/40 px-[0.85rem] mb-4",children:[u.jsx($Ue,{label:"Surprise"'),
    ('Pick who she is. Next you\'ll say what she\'s like — the rest you\'ll discover by playing.',
     'Pick who she is. Next you\'ll say what she\'s like — and you can set any attribute, taste or hidden number by hand.'),
]


def patch(data):
    block = START + b"\n" + (HERE / 'exact.js').read_bytes() + END + b"\n"
    if START in data:
        if data.count(START) != 1 or data.count(END) != 1:
            raise ValueError('Unexpected exact-attribute markers')
        data = data[:data.index(START)] + block + data[data.index(END)+len(END)+1:]
    else:
        if data.count(ANCHOR) != 1:
            raise ValueError('Missing builder component')
        data = data.replace(ANCHOR, block + ANCHOR)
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
            print('patched', path.relative_to(ROOT))
