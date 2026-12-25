"""Embed the second companion in the standalone December builds."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
START, END = b'/*STAFF-BEGIN*/', b'/*STAFF-END*/'
HOOKS = [
    ('function Uk(e,t){if(e.modPicture)', 'function Uk(e,t){if(t.type==="staff_recruit"||t.type==="staff_duty")return staffAction(e,t);if(e.modPicture)'),
    ('onClick:()=>s(O.id),className:["group w-full', 'onClick:()=>{if(ne.getState().staffPick?.id===O.id)ne.setState({staffPick:null});s(O.id)},className:["group w-full'),
    ('beginNewGame:()=>{e({selectingArchetype:', 'beginNewGame:()=>{e({staffPick:null,selectingArchetype:'),
    ('function UF(e){return{...e,freeWill:', 'function UF(e){e=addStaff(e,ne.getState().staffPick);return{...e,freeWill:'),
    ('pendingStarterId:null,undoStack:[],lastTurnSeq:0})},chooseStarter:', 'pendingStarterId:null,staffPick:null,undoStack:[],lastTurnSeq:0})},chooseStarter:'),
    ('pendingCustomArchetype:null,undoStack:[],lastTurnSeq:0})},returnToTitle:', 'pendingCustomArchetype:null,staffPick:null,undoStack:[],lastTurnSeq:0})},returnToTitle:'),
    ('children:$.blurb})]}),u.jsxs("div",{className:"space-y-3 mb-6"', 'children:$.blurb})]}),u.jsx(StaffPanel,{creating:true,first:E}),u.jsxs("div",{className:"space-y-3 mb-6"'),
    ('patronToneControl(t),u.jsxs("label"', 'patronToneControl(t),u.jsx(StaffPanel,{}),u.jsxs("label"'),
    ('function Pye(e){return Cn(e)?yRt(e).filter', 'function Pye(e){return Cn(e)||e.primaryCharacterId===staffId?staffJobs(e,yRt(e)).filter'),
    ('for(const O of m)d=c(d,O);', 'if(m.includes(staffId)&&l(staffId))d=Rt(d,staffId,DSn);for(const O of m)d=c(d,O);'),
    ('D=Yon(D);const z=XI(D)', 'D=staffMorning(Yon(D));const z=XI(D)'),
    ('t=xIn(t),t.gameOver', 't=staffPay(xIn(t)),t.gameOver'),
]

def patch(data):
    block = START+b'\n'+(HERE/'staff.js').read_bytes()+END+b'\n'
    if START in data:
        data = data[:data.index(START)]+data[data.index(END)+len(END)+1:]
    anchor = b'function UF(e){'
    assert data.count(anchor)==1
    data = data.replace(anchor,block+anchor)
    for old,new in HOOKS:
        if data.count(new.encode())==1:
            continue
        if data.count(old.encode())!=1:
            raise ValueError(old)
        data=data.replace(old.encode(),new.encode())
    return data

paths=[ROOT/name for name in ('index.html','site/index.html','wayward-2026-12-21.html')]
outputs=[patch(path.read_bytes()) for path in paths]
for path,data in zip(paths,outputs):
    path.write_bytes(data)
