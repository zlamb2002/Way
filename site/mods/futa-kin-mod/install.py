#!/usr/bin/env python3
"""Futa & Kin mod for Wayward (built for game version 2026-12-21).

    python3 install.py [GAME_FOLDER_OR_HTML ...]      install (default: the folder above this one)
    python3 install.py --uninstall [GAME_FOLDER ...]  put the original game files back

What it changes:
  1. Futa companions. A character whose image tags include "futanari" (New Game -> Build a
     character -> Additional tags) is treated as futa: fingering becomes stroking her cock,
     cunnilingus becomes sucking her cock, her climaxes and nude/sex narration mention her
     cock, and the matching menu labels change. "large penis" in her tags makes it big.
  2. Sit with her relatives. When one of her family drops into the taproom during service,
     a "Sit with <name>" action brings her over and plays one of the game's family moments.
  3. Relatives as patrons. A visiting relative is also seated as a customer, so the visitor
     shows up for "Encourage toward…" and the rest of the patron system.

Each html file is backed up once to <name>.pre-futa-kin-mod before it is changed. Installing
again is safe: anything already in place is skipped.
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BACKUP_SUFFIX = ".pre-futa-kin-mod"
MARK_BEGIN, MARK_END = "/*FUTA-KIN-MOD-BEGIN*/", "/*FUTA-KIN-MOD-END*/"


class Patch:
    def __init__(self, name, anchor, replacement, done_marker):
        self.name, self.anchor, self.replacement, self.done = name, anchor, replacement, done_marker


def patches():
    with open(os.path.join(HERE, "visits.js"), encoding="utf-8") as f:
        visits = f.read()
    return [
        Patch("expose game state", "const ne=sf()(HH((e,t)=>({state:qb(),",
              "const ne=window.__ww=sf()(HH((e,t)=>({state:qb(),", "const ne=window.__ww="),
        Patch("companion text", "const n=hVt(e,t),o=(Oe(e).contact.herClimaxes",
              "const n=window.__futa.climax(e,t,hVt(e,t)),o=(Oe(e).contact.herClimaxes",
              "window.__futa.climax(e,t,"),
        Patch("family visit actions", 'if(t.type==="family_visit")return Yl(e,"family_visit");',
              'if(t.type==="kin_sit_with")return KIN_SIT(e,t.personId);'
              'if(t.type==="family_visit")return Yl(e,"family_visit");', "return KIN_SIT("),
        Patch("taproom buttons", 'characterId:S})}),u.jsx(rq,{}),u.jsx(Sbe,{}),',
              'characterId:S})}),...KIN_BUTTONS(y,e),u.jsx(rq,{}),u.jsx(Sbe,{}),',
              "...KIN_BUTTONS(y,e)"),
        Patch("visiting patrons", "function Qon(e,t){let n=Gon(e,t);return n=Xon(n,t),P4e(n)&&(n=Kon(n,t)),n}",
              "\n" + visits + "\nfunction Qon(e,t){let n=Gon(e,t);return n=Xon(n,t),P4e(n)&&(n=Kon(n,t)),KIN_SYNC(n)}",
              "function KIN_SYNC("),
        Patch("patron departure", "o=cx(o,hv(o,t)),{...o,visitingPeople:",
              "o=KIN_LEAVE(cx(o,hv(o,t)),t),{...o,visitingPeople:", "o=KIN_LEAVE("),
        Patch("patron pictures", "p=e.sceneOverride,_=((x=s==null?void 0:s.joinedPatronIds)",
              "p=window.__kinf.scene(e.sceneOverride,s),_=((x=s==null?void 0:s.joinedPatronIds)",
              "window.__kinf.scene(e.sceneOverride,s)"),
    ]


def targets(args):
    parent = os.path.dirname(HERE)
    paths = args or [os.path.dirname(parent) if os.path.basename(parent) == "mods" else parent]
    out = []
    for p in paths:
        if os.path.isdir(p):
            out += [os.path.join(p, f) for f in sorted(os.listdir(p))
                    if f.endswith(".html") and (f == "index.html" or f.startswith("wayward-"))]
        elif p.endswith(".html"):
            out.append(p)
    return out


def install(path, js):
    with open(path, encoding="utf-8", newline="") as source:
        original = s = source.read()
    if "wayward" not in s.lower() or "</body>" not in s:
        return f"skipped (not a Wayward game file)"
    report, missing = [], []
    for p in patches():
        if p.done in s:
            report.append(f"  = {p.name} (already in place)")
        elif s.count(p.anchor) == 1:
            s = s.replace(p.anchor, p.replacement)
            report.append(f"  + {p.name}")
        else:
            missing.append(p.name)
    if missing:
        return ("NOT CHANGED: this game version does not match the mod (could not find: "
                + ", ".join(missing) + "). The mod was built for Wayward 2026-12-21.")
    block = "<script>" + MARK_BEGIN + "\n" + js + "\n" + MARK_END + "</script>\n"
    s = re.sub(r"<script>" + re.escape(MARK_BEGIN) + r".*?" + re.escape(MARK_END) + r"</script>\n", "", s, flags=re.S)
    # also drop an older copy installed by the author's dev script
    s = re.sub(r"<script>/\*FUTA-BEGIN\*/.*?/\*FUTA-END\*/</script>\n", "", s, flags=re.S)
    i = s.rfind("\n", 0, s.rfind("</body>")) + 1
    s = s[:i] + block + s[i:]
    report.append("  + futa text script")
    if s == original:
        return "installed (already up to date)"
    bak = path + BACKUP_SUFFIX
    if not os.path.exists(bak):
        shutil.copy2(path, bak)
        report.append(f"  backup: {os.path.basename(bak)}")
    with open(path, "w", encoding="utf-8", newline="") as output:
        output.write(s)
    return "installed\n" + "\n".join(report)


def uninstall(path):
    bak = path + BACKUP_SUFFIX
    if not os.path.exists(bak):
        return "no backup found, nothing to undo"
    shutil.copy2(bak, path)
    os.remove(bak)
    return "restored the original"


def main():
    args = sys.argv[1:]
    undo = "--uninstall" in args
    args = [a for a in args if a != "--uninstall"]
    files = targets(args)
    if not files:
        sys.exit("No game files found. Run this from the game folder's mods/futa-kin-mod/, or pass the game folder.")
    js = "\n".join(open(os.path.join(HERE, f), encoding="utf-8").read() for f in ("futa_text.js", "kinf.js"))
    if "</script" in js.lower():
        sys.exit("futa_text.js must not contain </script")
    failed = False
    for f in files:
        result = uninstall(f) if undo else install(f, js)
        print(f"{os.path.basename(f)}: {result}")
        failed |= not undo and not result.startswith("installed")
    if failed:
        sys.exit(1)
    if not undo:
        print("\nDone. Reload the game in your browser with Ctrl+Shift+R.")


if __name__ == "__main__":
    main()
