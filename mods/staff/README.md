# Tavern staff

On the new game screen, choose the first character and relationship, then use **Second companion** to pick another built-in character. The second slot supports Daughter, Sister, Friend and Employee. Choosing None keeps the original one-companion game. Both relationships are to the player. Selecting Daughter sets a minimum age gap of 18 years, raising the player's age if necessary.

In an existing game, open **Menu → Settings → Second companion** and choose **Recruit** when no event, scene or outing is active. Recruitment can be undone like other actions. Save the game to keep the new roster. Employees draw the normal weekly wage and can quit over unpaid wages. Family and friends do not draw wages.

Under **Settings → Tavern staff**, choose a work priority for each character. Each considers her preferred jobs first, then falls back to other available jobs. Both use the game's normal task timers, decision system, customer queue, kitchen stock and till. Find either character in her current room to talk. The first remains the main character for story events.

Run `python mods/staff/install.py` after changing staff.js. The installer updates the three standalone builds and expects the family roles and patron dialogue patches. Run `CHROMIUM_PATH=/usr/bin/chromium node mods/staff/test.cjs` with Playwright installed to exercise the mobile controls and game mechanics.

## Second companion’s room

Her bedroom appears under her name on the house map. It does not use a rental slot or change the first companion’s bedroom. You can also knock from your bedroom. She can answer, decline or be asleep or away. Use **Back to your bedroom** to leave.

Closing up sends her to her own bed using the normal bedtime routine. She returns to the taproom the next day. Older two-companion saves receive the room when loaded.
