# Every Attribute (exact)

Two places get a **Customize everything** card:

- **Build Your Character**: a card called **Every Attribute (exact)** after "Set personality".
- **What is [name] like?** (Elena, Mara, Pippa): a card called **Customize Everything About Her** under her story.

Both cards let you set by hand:

- all 14 attributes: Strength, Deftness, Vigor, Wit, Composure, Charm, Honesty,
  Libido, Loyalty, Caution, Heart, Sex and love, Openness, Confidence
- all 12 affinities: Romantic, Oral, Vaginal, Anal, Breasts, Exhibition,
  Several men, Control, Prostitution, Drinking, Forbidden, Money
- starting stats and skills: Energy, Mood, Arousal, Trust in you, Annoyance,
  Cooking, Serving
- the hidden numbers: self-concept (openness, confidence), the four growth
  rates, volatility and strict raising
- her inner currents: the 19 hidden traits

Every row starts on **Auto**: it rolls like the base game. Set a row by hand and
that value wins over the bands, the "What is she like?" picks, Surprise and the
currents. On the Elena, Mara and Pippa screen, the values apply when you press
Begin. In the builder, values are saved with the custom character
(`inputs.exact` in `wayward-custom-wives`).

Edit `exact.js`, then run `python3 mods/full-attributes/install.py` from the
repository root to refresh `index.html`, `wayward-2026-12-21.html` and
`site/index.html`. The hooks match Wayward 2026-12-21.
