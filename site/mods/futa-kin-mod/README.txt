Futa & Kin mod for Wayward
==========================
Ported from v2026-11-09 to Wayward v2026-12-21.
Both HTML files in this repository already include this mod. Open index.html
to play. No Python or extra downloads are required to run the mod.
The original New release ZIP remains the unmodified game.

WHAT IT DOES

1. Futa companions
   Any character whose image tags include "futanari" is treated as a futa.
   For a character you build: New Game -> Build a character -> Additional tags,
   e.g.   (futanari:1.2), (small penis:1.2)
   or     (futanari:1.2), (large penis:1.2)      ("large penis" makes her big)

   With a futa companion:
   - "Slide your hand up her skirt" becomes "Stroke her cock", and fingering
     scenes become you stroking her cock.
   - "Go down on her" becomes "Suck her cock", and cunnilingus scenes become you
     sucking her cock.
   - Her climaxes get a line about her cock that fits the act.
   - Nude, sex and orgasm narration sometimes mentions her cock.
   Anal fingering is unchanged. Elena, Mara and Pippa are not affected unless you
   give a built character the tag.

2. Sit with her relatives
   When one of her family drops into the taproom during service and she is there
   too, a "Sit with <name>" action appears. It brings her over and plays one of the
   game's own family moments for that relative, with the same choices and the same
   effect on her mood and their regard for her. Once per relative per visit.

3. Relatives as patrons
   A relative who is visiting the taproom is also seated as a customer, so she or he
   shows up in "Encourage toward..." and in the rest of the patron system, and leaves
   when the visit ends.
   With a female relative as the patron:
   - lines that name her say she/her instead of he/him;
   - the acts become things two women can do, with the companion futa: the relative
     strokes or sucks her cock, grinds on it, the companion fucks her, the companion
     comes;
   - patron scenes ask the image pack for  kinf_y_<act>  (sister, cousin) or
     kinf_o_<act>  (mother, aunt) pictures, acts: chatting, flirting, touching,
     groping, kissing, handjob, blowjob, rubbing, sex, finish. A pack without them
     shows its nearest other picture.

INSTALL ON AN UNMODIFIED DECEMBER BUILD (Python 3)

   1. Put this folder in the game folder as  mods/futa-kin-mod/
      (so you have <game>/mods/futa-kin-mod/install.py next to <game>/index.html)
   2. Run:   python3 mods/futa-kin-mod/install.py
      (on Windows: double-click install.py, or run  py mods\futa-kin-mod\install.py)
   3. Reload the game in your browser with Ctrl+Shift+R.

   It changes index.html and wayward-2026-12-21.html. Each is backed up first as
   <name>.pre-futa-kin-mod. Running it again is safe. Your saves are not touched.

   Updating the game replaces index.html; just run the installer again afterwards.
   If a new game version no longer matches, the installer says so and changes nothing.

UNINSTALL ON AN UNMODIFIED DECEMBER BUILD (Python 3)

   python3 mods/futa-kin-mod/install.py --uninstall

PICTURES

   The mod changes text and menus only. Pictures of a futa character come from her
   image pack (title screen -> Image packs). Packs for two futa characters, Wren and
   Isolde, are distributed separately. Their pictures are AI-generated with
   MOSS-Image and the Friendly Sketch style LoRA (friendlysketch).
