"""Refresh the embedded dialogue in the December 21 standalone builds."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
START, END = b"/*PATRON-DIALOGUE-BEGIN*/", b"/*PATRON-DIALOGUE-END*/"
HOOKS = [
    ('sfwMode:!1,lookAheadPictures:', 'sfwMode:!1,patronTone:"commanding",lookAheadPictures:'),
    ('sfwMode:c.target.checked})})]}),', 'sfwMode:c.target.checked})})]}),patronToneControl(t),'),
    ('n!=null&&n.suppressReactionWindow||(U=eP(U)),',
     'U=patronTaunt(U,s,m,n?.location??ut),n!=null&&n.suppressReactionWindow||(U=eP(U)),'),
    ('silent?e:j(e,a),i=>({...i,lastPatronContext:',
     'silent||n.tauntNumber?e:j(e,a),i=>({...i,lastPatronContext:'),
    ('&&(m=uxn(m,o)),m}', '&&(m=uxn(m,o)),patronMorning(m,n)}'),
]


def patch(data):
    block = START + b"\n" + (HERE / 'dialogue.js').read_bytes() + END + b"\n"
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
