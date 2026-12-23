# Wife’s taunts

The December 21 desktop and site builds contain this dialogue. Choose **Settings → Wife’s taunts** to change the tone. Commanding is the default. Off leaves the original dialogue in place. Switching tones does not erase log entries.

For spouses, the dialogue runs after a successful intimate patron encounter that the player openly witnessed. It uses the game's comfort assessment, excludes pressure and coercion, and remembers previous patrons. Morning remarks use the existing morning reflection when the couple is together. The feature adds no stat changes or extra random rolls.

Edit `dialogue.js`, then run `python3 mods/patron-dialogue/install.py` from the repository root to refresh all three copies. The hooks match Wayward 2026-12-21. Run `node mods/patron-dialogue/test.cjs` with Playwright and Chromium installed. Set CHROMIUM_PATH to use a system Chromium binary. Tests instrument the game in memory and block asset downloads.

## Independent patron decisions

A spouse with the latent dominant trait or a dominance affinity above 0.3 decides how to respond to patrons herself. The game checks her current traits each time, independently of the taunt setting. She can turn down an invitation. Her own preferences, her comfort with the guest, and the presence of other patrons still matter. The husband’s encouragement and restrictions no longer count toward her decision. Her answers do not count as the husband giving permission.

This applies to new decisions in existing saves. Resolve any prompt already open when you saved. Other relationships and wives below the threshold without the trait retain their usual prompts.
