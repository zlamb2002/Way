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
