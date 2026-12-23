# Wife’s taunts

The December 21 desktop and site builds contain this dialogue. Choose **Settings → Wife’s taunts** to change the tone. Commanding is the default. Off leaves the original dialogue in place. Switching tones does not erase log entries.

For spouses, the dialogue runs after a successful intimate patron encounter that the player openly witnessed. It uses the game's comfort assessment, excludes pressure and coercion, and remembers previous patrons. Morning remarks use the existing morning reflection when the couple is together. The feature adds no stat changes or extra random rolls.

Edit `dialogue.js`, then run `python3 mods/patron-dialogue/install.py` from the repository root to refresh all three copies. The hooks match Wayward 2026-12-21. Run `node mods/patron-dialogue/test.cjs` with Playwright and Chromium installed. Set CHROMIUM_PATH to use a system Chromium binary. Tests instrument the game in memory and block asset downloads.
