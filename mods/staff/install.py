"""Embed the second companion in the standalone December builds."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
START, END = b'/*STAFF-BEGIN*/', b'/*STAFF-END*/'
HOOKS = [
    ('const Kte=new Set(["taproom","back_room",','const Kte=new Set(["staff_room","taproom","back_room",'),
    ('u.jsx(aq,{}),u.jsx(of,{women:i.filter(_=>!_.out', 'u.jsx(aq,{}),u.jsx(StaffDoor,{dispatch:e}),u.jsx(of,{women:i.filter(_=>!_.out'),
    ('if(TYe(s))return u.jsx(f9e,{dispatch:e});const Ie=', 'if(TYe(s))return u.jsx(f9e,{dispatch:e});if($==="staff_room")return u.jsx(StaffRoom,{dispatch:e});const Ie='),
    ('u.jsx(aq,{}),ge&&(yU(s,"elena_room")','u.jsx(aq,{}),u.jsx(StaffDoor,{dispatch:e}),ge&&(yU(s,"elena_room")'),
    ('u.jsx(aq,{}),u.jsx(Ui,{children:"Tomorrow"})','u.jsx(aq,{}),u.jsx(StaffDoor,{dispatch:e}),u.jsx(Ui,{children:"Tomorrow"})'),
    ('u.jsx(of,{women:s}),u.jsx(nc,{dispatch:e,description:"Stay where you are."}),u.jsx(Et,{label:"Head down to the taproom"', 'u.jsx(of,{women:s}),u.jsx(nc,{dispatch:e,description:"Stay where you are."}),room==="staff_room"?u.jsx(Et,{label:"Back to your bedroom",onClick:()=>e({type:"go_to_bedroom"})}):u.jsx(Et,{label:"Head down to the taproom"'),
    # A personal room, independent of both rentable rooms and the first companion.
    ('const sh=["taproom","back_room","bedroom","elena_room",','const sh=["taproom","back_room","bedroom","elena_room","staff_room",'),
    ('Zdn=new Set(["bedroom","elena_room"])','Zdn=new Set(["bedroom","elena_room","staff_room"])'),
    ('elena_room:new Set(["bed","seating","shut_door"]),','elena_room:new Set(["bed","seating","shut_door"]),staff_room:new Set(["bed","seating","shut_door"]),'),
    ('function An(e){var n;const t=', 'function An(e){if(e.primaryCharacterId==="tavern_second")return "staff_room";var n;const t='),
    ('n||t.push(h1("elena_room",{kind:"her"}))','n||t.push(h1(e.primaryCharacterId==="tavern_second"?"staff_room":"elena_room",{kind:"her"}))'),
    ('const pbt=["back_room","bathroom","elena_room",','const pbt=["back_room","bathroom","elena_room","staff_room",'),
    ('function zI(e){return e==="bedroom"||e==="elena_room"||Fn(e)','function zI(e){return Ha(e)||Fn(e)'),
    ('function Z4t(e){return yCe(e)||e==="bedroom"||e==="elena_room"','function Z4t(e){return yCe(e)||Ha(e)'),
    ('function Kbt(e){return e==="bedroom"?"your bed":e==="elena_room"?','function Kbt(e){return e==="bedroom"?"your bed":Ha(e)?'),
    ('function eun(e,t,n){var s,r;', 'function eun(e,t,n){if(n==="staff_room")return staffRoomName(e);var s,r;'),
    ('elena_room:"her room",upstairs_hall:', 'elena_room:"her room",staff_room:"the second companion’s room",upstairs_hall:'),
    ('function _bt(e,t){switch(t)', 'function _bt(e,t){if(t==="staff_room")return staffRoomName(e);switch(t)'),
    ('function ca(e,t){switch(e)', 'function ca(e,t){if(e==="staff_room")return Xo(e);switch(e)'),
    ('function bbt(e,t){switch(e)', 'function bbt(e,t){if(e==="staff_room")return "my room";switch(e)'),
    ('||e==="elena_room"?"bedroom":e==="bathroom"', '||e==="elena_room"||e==="staff_room"?"bedroom":e==="bathroom"'),
    ('function WIn(e){var d;', 'function WIn(e){e=staffBedtime(e);var d;'),
    ('e=JYe(e),e=o8e(e),OOe(e)', 'e=JYe(e),e=o8e(restoreStaffRoom(e)),OOe(e)'),
    ('o!==s&&s==="elena_room"&&An(e)===s', 'o!==s&&(s==="elena_room"||s==="staff_room")&&An(e)===s'),
    ('case"knock_on_door":return LYe(qTn(e,t.room))', 'case"knock_on_door":return t.room==="staff_room"?staffKnock(e):LYe(qTn(e,t.room))'),
    # Map, door confirmation and room actions.
    ('elena_room:"Her Room",upstairs_hall:', 'elena_room:"Her Room",staff_room:"Staff Room",upstairs_hall:'),
    ('F==="elena_room"?_?{type:"knock_on_door"}', 'F==="staff_room"?{type:"knock_on_door",room:F}:F==="elena_room"?_?{type:"knock_on_door"}'),
    ('label:Xbe[te]??te','label:te==="staff_room"?staffRoomName(e):Xbe[te]??te'),
    ('children:Xbe[F]', 'children:F==="staff_room"?staffRoomName(e):Xbe[F]'),
    ('a.loc==="elena_room"?"Knock on her door"', 'a.loc==="elena_room"||a.loc==="staff_room"?"Knock on her door"'),
    ('children:L("elena_room")}),u.jsx("div"', 'children:L("elena_room")}),e.characters[staffId]&&u.jsx("div",{className:"flex-1 min-w-[5.5rem]",children:L("staff_room")}),u.jsx("div"'),
    ('case"elena_room":return u.jsx(Ejn,{...e})','case"staff_room":return u.jsx(StaffRoom,{dispatch:e.dispatch});case"elena_room":return u.jsx(Ejn,{...e})'),
    ('function Ejn({dispatch:e,wifeLoc:t,wife:n}){const o=ne(i=>i.state),s=nf("elena_room"),r=t==="elena_room",a=r&&Jo(o);',
     'function Ejn({dispatch:e,wifeLoc:t,wife:n,room="elena_room"}){const o=ne(i=>i.state),s=nf(room),r=t===room,a=r&&Tn(o,n.id,Jo);'),
    ('children:"Her room"}),u.jsx("p",{className:"text-sm text-stone-300 leading-relaxed",children:r?a?', 'children:room==="staff_room"?staffRoomName(o):"Her room"}),u.jsx("p",{className:"text-sm text-stone-300 leading-relaxed",children:r?a?'),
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
