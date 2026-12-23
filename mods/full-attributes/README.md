# Every Attribute (exact)

The "Build Your Character" page gets a new card: **Every Attribute (exact)**.
It lets you set by hand:

- all 14 attributes: Strength, Deftness, Vigor, Wit, Composure, Charm, Honesty,
  Libido, Loyalty, Caution, Heart, Sex and love, Openness, Confidence
- all 12 affinities: Romantic, Oral, Vaginal, Anal, Breasts, Exhibition,
  Several men, Control, Prostitution, Drinking, Forbidden, Money
- the hidden numbers: self-concept (openness, confidence), the four growth
  rates, volatility and strict raising
- her inner currents: the 19 hidden traits

Every row starts on **Auto**: it rolls like the base game. Set a row by hand and
that value wins over the bands, the "What is she like?" picks, Surprise and the
currents above. Values are saved with the custom character (`inputs.exact` in
`wayward-custom-wives`) and applied when a game starts with her.

Edit `exact.js`, then run `python3 mods/full-attributes/install.py` from the
repository root to refresh `index.html`, `wayward-2026-12-21.html` and
`site/index.html`. The hooks match Wayward 2026-12-21.
