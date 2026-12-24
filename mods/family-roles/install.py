"""Install adult family roles into all three Wayward 2026-12-21 entry points."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BUILDS = ("index.html", "wayward-2026-12-21.html", "site/index.html")
START = "/*FAMILY-ROLES-BEGIN*/"
END = "/*FAMILY-ROLES-END*/"

HOOKS = [
    # Register roles in the same table as the existing choices. The legacy
    # step_sibling record remains available to saved games and visiting kin.
    ('step_sibling:{roleNoun:"step-sister"',
     'sibling:{roleNoun:"sister",playerRoleNoun:"brother",warmth:"familial",intimateByDefault:!1,herEndearments:[],intimacyFloor:0},'
     'child:{roleNoun:"daughter",playerRoleNoun:"father",warmth:"familial",intimateByDefault:!1,herEndearments:[],intimacyFloor:0},'
     'step_sibling:{roleNoun:"step-sister"'),
    ('{id:"step_sibling",label:"Step-sister",blurb:"Family by marriage, no blood. Her own room.",released:!0}',
     '{id:"sibling",label:"Sister",blurb:"Your adult sister helps run the tavern. She has her own room.",released:!0},'
     '{id:"child",label:"Daughter",blurb:"Your adult daughter helps run the tavern. She has her own room.",released:!0}'),
    # New Game previews and character cards share these biography fragments.
    ('step_sibling:{text:e,alternate:t},', 'sibling:{text:e,alternate:t},child:{text:e,alternate:t},step_sibling:{text:e,alternate:t},'),
    ('step_sibling:{text:"Her step-brother owns', 'sibling:{text:"Her brother owns the tavern."},child:{text:"Her father has taken over the tavern."},step_sibling:{text:"Her step-brother owns'),
    ('step_sibling:{text:"She came to help him run it."}', 'sibling:{text:"She came to help him run it."},child:{text:"She came to help him run it."},step_sibling:{text:"She came to help him run it."}'),
    ('step_sibling:{text:"Her step-brother grew', 'sibling:{text:"Her brother knows the trade as well as she does.",alternate:"Her brother runs a tavern nearby."},child:{text:"Her father knows how well she keeps the books.",alternate:"Her father runs a tavern nearby."},step_sibling:{text:"Her step-brother grew'),
    ('step_sibling:null,childhood_friend:null', 'sibling:null,child:null,step_sibling:null,childhood_friend:null'),
    ('step_sibling:{text:"She followed her step-brother', 'sibling:{text:"She joined her brother at the tavern because the place felt like a puzzle she could learn."},child:{text:"She joined her father at the tavern because the place felt like a puzzle she could learn."},step_sibling:{text:"She followed her step-brother'),
    # The game already links siblings. Add the missing parent edge and
    # omit the random father NPC when the player is her father.
    ('case"sibling":return[{kind:"sibling_of",from:"player"', 'case"child":return[{kind:"parent_of",from:"player",to:t}];case"sibling":return[{kind:"sibling_of",from:"player"'),
    ('for(const z of c)S(z.as)||Math.random()', 'for(const z of c)e.playerRelation==="child"&&z.as==="father"||S(z.as)||Math.random()'),
    ('case"stepfather":case"stepmother":I[z.role]&&b(', 'case"stepfather":case"stepmother":e.playerRelation==="child"&&z.role==="stepmother"?b("partner_of","player",Z):I[z.role]&&b('),
    ('i=oot.has(fo(e,s));return PM(r+(i?', 'i=oot.has(fo(e,s));if(fo(e,s)==="child")return familyParentAge(e,s,r,a);return PM(r+(i?'),
    # Preserve the existing familial relationship rules and own-room start.
    ('t==="step_sibling"?"taboo":"unattached"', '["sibling","child","step_sibling"].includes(t)?"taboo":"unattached"'),
    ('const o=Gwt(n,t);return n==="in_law"', 'const o=Gwt(n,t);if(n==="familial")return familyLines(sw(e),o);return n==="in_law"'),
    ('let c=i.split("{w}").join(w(e).name).split("{p}").join(l?vS', 'let c=familyLine(sw(e),i).split("{w}").join(w(e).name).split("{p}").join(l?vS'),
    ('return O.sort((H,L)=>L.score-H.score),O}function Hqt', 'return O.sort((H,L)=>L.score-H.score),familyReflections(sw(e),n,O)}function Hqt'),
    ('a step-sister with her step-brother, a woman with the man she works for.', 'a family tie or a working relationship, for example.'),
    ('A step-sister, a friend or a woman you employ can', 'A family member, a friend or a woman you employ can'),
    ('A step-sister, a friend or a woman you employ gives', 'A family member, a friend or a woman you employ gives'),
]


def patch(data):
    js = (HERE / "roles.js").read_text(encoding="utf-8")
    block = START + "\n" + js + END
    if START in data:
        if data.count(START) != 1 or data.count(END) != 1:
            raise ValueError("Unexpected family role markers")
        data = data[:data.index(START)] + block + data[data.index(END)+len(END):]
    else:
        anchor = 'const _Y=[{id:"spouse"'
        if data.count(anchor) != 1:
            raise ValueError("Expected the December 21 relationship picker")
        data = data.replace(anchor, "\n" + block + "\n" + anchor)
    for old, new in HOOKS:
        if new in data:
            continue
        if data.count(old) != 1:
            raise ValueError("Unexpected game version at " + old)
        data = data.replace(old,new)
    return data


if __name__ == "__main__":
    originals = {ROOT / name:(ROOT / name).read_bytes() for name in BUILDS}
    updated = {path:patch(data.decode()).encode() for path,data in originals.items()}
    for path,data in updated.items():
        if originals[path] != data:
            path.write_bytes(data)
