# Wife’s taunts

The December 21 desktop and site builds contain this dialogue. Choose **Settings → Wife’s taunts** to change the tone. Commanding is the default. Off leaves the original dialogue in place. Switching tones does not erase log entries.

For spouses, the dialogue runs after a successful intimate patron encounter that the player openly witnessed. It uses the game's comfort assessment, excludes pressure and coercion, and remembers previous patrons. Morning remarks use the existing morning reflection when the couple is together. The feature adds no stat changes or extra random rolls.

Edit `dialogue.js`, then run `python3 mods/patron-dialogue/install.py` from the repository root to refresh all three copies. The hooks match Wayward 2026-12-21. Run `node mods/patron-dialogue/test.cjs` with Playwright and Chromium installed. Set CHROMIUM_PATH to use a system Chromium binary. Tests instrument the game in memory and block asset downloads.

## Independent patron decisions

A spouse with the latent dominant trait or a dominance affinity above 0.3 decides how to respond to patrons herself. The game checks her current traits each time, independently of the taunt setting. She can turn down an invitation. Her own preferences, her comfort with the guest, and the presence of other patrons still matter. The husband’s encouragement and restrictions no longer count toward her decision. Her answers do not count as the husband giving permission.

This applies to new decisions in existing saves. Resolve any prompt already open when you saved. Other relationships and wives below the threshold without the trait retain their usual prompts.

## Authority during tavern service

A dominant spouse can decline an interruption. The usual patron panel gives the player an objection instead of a veto. The response uses the native refusal event and cannot be forced through by sending her on an errand or ejecting her current guest. This only applies while she is comfortable in an ordinary patron interaction. Rescue, pressure, distress, and refusal conditions keep the original paths. Each participant can still decide to stop.

A witnessed encounter remembers whether the player objected, what she asked him to do and how he answered. If she brings it up later, she can tease him about that particular order. The usual conversation timing and reply mechanics still apply.

She can ask the player to clean the taproom, or to give her space when there is no cleaning to do. Complying raises trust and adds one mood, lowers resentment by one and nudges her control affinity through the normal growth function. Cleaning uses the normal timed job. Disagreeing lowers mood by two and increases resentment by one or two. Ignoring her costs one mood and adds one resentment. Neither forces the meeting to end.

The wife remembers the last reply, patron, day, and consecutive agreements in her relationship state. Confidence, control and repeated compliance make her firmer. Openness and loyalty affect whether she speaks publicly. Firm spouses may initiate an order once per shift while the player works the floor. Answering a second time during the same meeting cannot change stats again. The taunt setting controls wording independently of her decisions.

## Taproom memory

A dominant adult spouse remembers successful, comfortable intimate meetings with adult patrons. Each separate night adds three boldness on a return visit, up to nine extra points within the usual 100-point limit. A regular may recognize the keeper when greeted. Private meetings can build familiarity without creating witnesses.

An outspoken wife can address a nearby table once a shift after a meeting the player watched openly. Guests present can pass the story to another customer during greetings or orders on a later shift. The game tracks up to 32 regulars and 48 listeners per spouse. One retelling is allowed per night, and the story goes quiet after seven nights without another public remark.

Objecting to her bar order brings up her expectations even in a single-companion game. If she sees the player flirt with someone else in the taproom, the first incident per shift costs one trust and two mood, with one resentment on the first occasion and two thereafter. The normal verb availability rules still apply. The Off setting silences extra banter and leaves a neutral reaction to witnessed flirting. Relationship effects and familiarity remain active.

Edit social.js for these rules and rerun the installer above. Existing saves start with empty taproom memories.

## Guest courtship and dominant initiative

Adult female patrons visiting without a husband can show interest at greeting. The usual Flirt, Hold hands and Kiss actions use the game's relationship rolls in ask mode. While drinking, they can flirt with an available interested guest. If he reciprocates, she may ask for a kiss at least eight minutes later. A refusal ends her pursuit for that visit. These encounters use the ordinary social verbs and do not start the wife-specific scene engine.

Dominant adult wives give more weight to approaching a patron and can approach even with low openness. Interested company gets a warm reception and a 28-point willingness bonus on comfortable requests without a hard boundary. The game still checks the individual request. A well-received meeting no longer adds distress from its stage alone. The general request for backup no longer fires for dominant wives. Specific fear, withdrawal and rescue events still work. Resolve any prompt already open when loading an older save.

## Initiative and growth

The existing dominant threshold is Control above +0.3 or the latent dominant trait. Higher tiers begin above +1, +1.4 and +1.8 on the native −2 to +2 scale. Control increases approach weight and her chance of taking the next step. Each pair among latent dominant, likes cheating, enjoys making him jealous, latent exhibitionist and public thrill seeker adds to her interest. Jealousy matters more when the player is watching. Exhibition and public thrill seeking matter more in the taproom.

Once per shift, a comfortable, successful intimate meeting she initiated or advanced can raise Control through the normal affinity curve. Being watched can also raise Exhibition for a character with either public trait. Growth starts with the first qualifying meeting after updating an existing save.

For a dominant adult wife, a visiting adult father or brother can qualify for this initiative when both Openness and Libido are at least 75. The game checks the active visit and her own family tree. A visitor must also be interested or curious and available. Normal comfort checks, individual decisions, boundaries and the 60% ceiling on taking the next step still apply.

## Role reversal

During service or last call, wait, greet, take orders or serve while both spouses are free in the taproom. An adult dominant wife can raise the subject after two qualifying meetings in her taproom memory. One regular on two nights or two different regulars both count. The interest threshold is 65, calculated as the mean of Libido and Openness plus ten times Control and five times each of Exhibition and Forbidden. SFW mode disables the invitations.

The first conversation explores interest. On a later shift she offers her apron and ribbon. Wearing them changes regulars’ greetings for the shift. Keeping your own clothes also allows introductions. The player has no equipment screen, so this uses a temporary saved flag. “Not tonight” defers a decision until a later shift. Ending the arrangement stops future invitations for that spouse in the save.

An available adult male regular must be drinking in the taproom and interested in company. The player can use the normal ask versions of Flirt, Hold hands and Kiss with eligible regulars. Their replies use the existing bond, charm and refusal rules. The wife recognizes agreed introductions and still reacts to other flirting.

A mutual flirt can lead to a date on a later shift. A returned kiss can lead to a separate private invitation if the back room is clean and empty. Either party may stop at the kiss. If both agree, oral or receptive anal sex opens the scene panel with separate pleasure bars. Choose a pace, focus on yourself, take a break, or request a change. If he declines, the option disappears for that scene. Each turn takes one tavern minute, with a 30-minute limit. Stop immediately to return to the bar. Time spent together updates your bond with him. Save and resume from the scene menu. The wife's relationship remembers the last 16 choices and up to 16 partners by name. No new images are required.

## Taproom preference

Either adult companion can prefer the taproom from the first shift with Openness of at least 65 and Confidence of at least 55, or an existing exhibition preference. A dominant wife can also develop the preference over time. One successful shift lowers her Openness requirement to 50. After two she generally prefers to stay on the floor.

Each shift counts once if a comfortable interaction reaches flirting or beyond, ends well and has at least one other adult patron watching in the taproom. The game saves progress separately for each companion. As attention becomes familiar, the audience weighs less in her decisions and interested patrons are more likely to approach. The game still tracks witnesses, reputation and gossip.

A discretion agreement, distress, coercion, a prior refusal, rescue, a paid deal or an existing private scene excludes the new public preference. Choosing a location does not grant permission for an act or automatically add onlookers to the encounter. The regular willingness and interruption checks still apply.

## Collector negotiations

After you spend at least one active minute with an adult male regular in a private scene and leave, word reaches the collector. A kiss, a pause or an immediate exit will not trigger this. Earlier saves start without the rumor.

At a regular debt visit, choose **Hear him out**. If the back room is available, he asks for a private encounter with you. The quote uses his usual minimum payment, capped at your outstanding balance. You can counter or pay in coin as usual. Stopping early leaves the debt unchanged. Completing the encounter records the credit in his ledger without taking money from the till. Safe mode disables this demand.

## Trust and Desire for you

Earned increases to a companion’s trust and lasting desire for the player use three times the normal gain before diminishing returns. Each companion keeps her own scores. Temporary feelings can still affect the displayed desire level. Starting values, saved scores, penalties, decay and patron familiarity keep their original rules.

## Work outfits and after-hours parties

During service and last call, adult staff with the game's exhibitionist or public thrill seeker trait, or high exhibition affinity, can work naked in the taproom and kitchen. The wardrobe remembers their previous clothing adjustments and restores them when the shift ends or they leave work, once any active encounter finishes. Safe mode disables both features.

Under **End of shift**, choose **Close for an after-party** or, after locking the doors, **After-hours party**. Your companion and at least two interested adult male patrons must be free in the taproom. Familiar regulars who are comfortable sharing are more likely to agree. The group uses the existing interaction controls and accepts up to four patrons if there are available positions. An invitation uses the night's attempt even if declined. A refusal leaves the doors as they were. Ordinary closing is unchanged.

## Adults-Only Tavern Night

During prep, select **Adults-Only Tavern Night** beside **Open Early**. Both adult employees are evaluated separately. Hosts need the game's exhibitionism condition, at least 65 effective openness and 25 energy, and no privacy restriction or distress. Safe mode disables the event. Each host can step down independently under **End of shift**. They also step down if they no longer qualify. When the last host stops, ordinary service resumes.

Each paying guest spends 10 coins from their wallet, recorded under **admissions** once per name that night. Returning through the door is free. Couples need to qualify together. Special visitors and room tenants follow their normal rules outside the door queue. The cover pays for entry only. While a host is on the floor, eligible flirting, offers, approaches and group joins receive twice their usual weight or chance. Normal willingness checks and refusals still apply.

The fourth paid admission adds two notoriety points and one permanent level of following, up to five levels. Event arrival rates start at 125% and rise by 10 percentage points per level, up to 175%. Regulars also have better odds of being selected. The usual room capacity still applies.
