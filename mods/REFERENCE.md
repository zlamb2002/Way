# Wayward mod reference

What a mod can name: the player's actions, the events, and the save's own
fields. `wayward.d.ts` has every one of them as types; this is the same
list to read.

## What is kept working, and what is not

The **api** (`api.*` in `setup`, the `wayward` object) and the **events** are
what we keep working. When one has to change in a way that breaks a mod,
`wayward.version` goes up and the changelog below says what changed.

The **action types** and the **save state's fields** below are a reference,
not a promise. They are how the game works today, and any build may change
them. A mod that reaches into them, or into anything the api does not hand
it, may break with an update, and the game will not hold back a change for
it. If you need something that is not in the api, ask for it in the
Discord's modding channel.

## Changelog

Additions keep `wayward.version` where it is; a change that breaks a mod raises it.

| Game | api | What changed |
|---|---|---|
| 2026-12-16 | 2 | Added: the module `wayward.house` (`HouseApi`): `flirtChance` (a man's chance this minute to flirt with her, as the night's roll has it), `bathRepeat` and `clearBathRepeats` (a bath service's repeat cut for a man), `bringBack` (a man of `patronRecords` comes in as a regular does); rolls `wayward.house.renter_stays` (`RenterStaysContext`) and `wayward.house.sight` (what you see from where, `SightContext`). |
| 2026-12-16 | 2 | Added: the module `wayward.her-word` (`HerWordApi`): rolls `wayward.her-word.tells` (whether she tells a secret all, part or none; `HerWordTellsContext`) and `wayward.her-word.asks-not-alone` ("Don't leave me alone out there"; `HerWordAsksNotAloneContext`), and reads `lieCover` (how well a lie holds) and `confessionManner` (`ConfessionManner`). |
| 2026-12-20 | 2 | Added: `garments` on `addOutfit`, its own pieces from the game's garments (`trousers` and `shorts` have no hem to lift), read as a picture pack's item names them. |
| 2026-12-19 | 2 | Added: `cast` on a scene picture's request (`onImageRequest`): who is in it, so a filter tells your picture from a patron's. |
| 2026-12-16 | 2 | Added: `wayward.fn('patronMayPursue')`, whether the game lets a patron into a moment with her. |
| 2026-12-16 | 2 | Added: `wayward.confrontation`, the confrontation's card as a menu: an option lets it pass as Let it go, then its outcome goes on. |
| 2026-12-16 | 2 | Added: the game's own situations as menus, `wayward.situation.<its id>`: an option there ends the situation with its outcome. Changed: changes that would leave a menu with nothing to pick hold back. |
| 2026-12-16 | 2 | Added: `wayward.go_out` and `wayward.who_goes`, Go out… and a town errand's Who goes. An option there adds its row; its outcome goes on, and sends nobody out. |
| 2026-12-16 | 2 | Added: `wayward.talk.other_men`, `wayward.talk.men_coin` and `wayward.talk.what_if`, her talk menus Other men, Money from the men and What if. |
| 2026-12-16 | 2 | Added: `wayward.patron_scene`, a man's scene with her as a menu, and `patronId` and `stage` on `ModMenuCtx.scene`. |
| 2026-12-16 | 2 | Added: her dare lists are menus, `wayward.talk.dare.with_you`, `.with_herself`, `.with_someone`, and an errand's `wayward.talk.dare.errand`: a dare of your own is an option there, and one of the game's is changed or taken off by its id. Changed: `api.addDare`'s and `api.replaceDare`'s warnings point at them. |
| 2026-12-16 | 2 | Added: `api.changeOption(menu, id, change)` (`ModMenuChange`) and `api.removeOption(menu, id)`: change an option already on a menu, the game's own or another mod's, by its id there (new words, `shown`, `available`, a `run` in place of its own, with a `gate`), or take it off. A menu's way out only takes new words. Each returns the way to undo it. |
| 2026-12-16 | 2 | Fixed: Undo after `wayward.reroll()` goes back to the dice the click started on, as after any click; before, it kept the reroll's fresh dice. |
| 2026-12-16 | 2 | Changed: the dares, paid offers and the game's reasons have their own modules' APIs: `api.use('wayward.dares')` (`DaresApi`: `add`, `replace`, `addFamily`, `text`), `api.use('wayward.paid-offers')` (`PaidOffersApi`: `add`, `replace`), `api.use('wayward.her-reasons')` (`HerReasonsApi`: `reason`, `ids`). `api.addDare`, `replaceDare`, `addDareFamily`, `dareText`, `addOffer`, `replaceOffer`, `gameReason` and `gameReasonIds` still work in this dev build, with a console warning once each, and go after it. |
| 2026-12-16 | 2 | Added: `api.addOption(menu, option)` (`ModMenuOption`): an option of your own on one of the game's menus, by its name: the event cards, her talk menus and "She said no", the sex scene's list, and the moments in a box (what she has on, mussed, the back-room door). The guide lists them. |
| 2026-12-16 | 2 | Added: `api.keepPicture(key, url)`: a picture from elsewhere (your own backend, a file), by its address, kept under `mod__mp-<your mod's tag>-<key>__v-0` as `drawPicture` keeps its own; served by `onPictureLookup` and `showPicture`, and kept in the browser across reloads. |
| 2026-12-16 | 2 | Added: `api.drawPicture(req)` (`ModDraw`, `ModDrawing`, `ModDrawn`): a picture drawn from words your mod made in play, through the game's image server, its kept pictures and its prompt gate, kept under `mod__mp-<your mod's tag>-<key>__v-0`; three of a mod's at once, the rest wait their turn; `cancel()`. `api.showPicture({ url } \| { key }, { until })` (`ShownUntil`): a picture in her picture box until the game shows another (`next`) or the scene ends (`scene-end`), without changing what a key serves. Changed: `onPictureLookup` may answer `{ key }` with a mod's own picture's key (`mod__mp-…`), and such a picture is served whatever image filters are on. |
| 2026-12-15 | 2 | Added, a module's own API (the core api names no module; each declares and publishes its own): `api.declareRoll`, `api.declarePool`, `api.declareEvent`, `api.declareChoice` (the game's own modules), `api.declareList` (`ModList`), `api.publish` (`ModCaller`), and `api.use('<module id>')` for another module's API; `tuneRoll`, `addLines`, `on` and `addChoice` take a module's declared `<module>.<name>`. The collector is the module `wayward.collector`: rolls `wayward.collector.comes` (whether he comes tonight; the game's is 1 or 0, and a sure answer draws nothing) and `wayward.collector.interest` (the weekly rate, one number for the interest, the part of a payment that keeps pace and the parcel's grace); `addDemand`, `replaceDemand` and `isHim` on his API (`CollectorApi`, `CollectorDemand`, `CollectorDemandContext`); the event and choice `wayward.collector.visit`; the line pools `wayward.collector.demand.*`, `.menace.*`, `.leaves.*`. `ModOutcome.debtChange`. The listing's `lists`. |
| 2026-12-15 | 2 | Added: `api.addPicture(picture)` (`ModPicture`): a picture drawn from your words, with or without her, shown by a situation step's `picture` or an outcome's (`GameState.modPicture`, until the next action). Drawn with the job `mod`; with `plan`, offered in the image studio. The listing's `pictures`. Changed: a prompt with words that make someone a child is refused, in a mod's picture and in any filter's change (the change is dropped). |
| 2026-12-15 | 2 | Added: `api.addPictureState(state)` (`ModPictureState`): a state of your mod's that changes her pictures. Her value is in the picture's key (`ms-<tag>-<value>`) and in the request's `scene.modStates`; with `plan`, the image studio offers her set in each value. The listing's `pictureStates`. |
| 2026-12-13 | 2 | Fixed: a forced yes (`score.force(label, 'yes')`) begins the act on every ask of his, including the ones where her own hesitant answer is a no; the scene is pressed on her where she would have refused. |
| 2026-12-13 | 2 | Changed: `api.lookOf` reads patrons (`{ kind: 'patron', name }`) and the women of her people (`{ kind: 'person', id }`) too, and gives `sex`. `ModLook.fingerprint` is now optional (`string | undefined`): a man patron's face has none. |
| 2026-12-13 | 2 | Types: `wayward.apply` and an `onTick` answer take `startSituation`; `addLines` takes each pool in its own shape (`RegisterPool` by register, `ListPool` a list, `HerAnswerPool` by close and distant); a `reputation` event's `field` is one of the six numbers (`ReputationField`). The situation, picture, look-rule, load and listing types now carry their docs. |
| 2026-12-13 | 2 | Added: `api.addArchetype(woman)` (`ModArchetype`): a woman on the new-game picker, cut on one of the game's, her numbers inside their span. The listing's `women`. |
| 2026-12-13 | 2 | Added: `api.addLines('latentTell.<current>.<fact>', lines)`: her thoughts that give a current away; one that comes to her reveals it. |
| 2026-12-13 | 2 | Added: `api.gameReason(id)` and `api.gameReasonIds()`: the game's own reasons, to run in a mod's reason on its own ask. |
| 2026-12-13 | 2 | Added: `api.addLatent(ModLatent)`: a current of her nature, a gate shifted -12..12 and her chance of it at a new game. The listing gains `currents`. |
| 2026-12-13 | 2 | Added: `ModVerb` `by`, `together`, `closer`, `leansOn`, `fills`, and `ModVerbCtx` (`run`'s fourth argument, `available`'s third) (`actor`, `target`, `room`). `by: 'anyone'` puts it before the room's chooser. |
| 2026-12-13 | 2 | Added: `ModSituation.weight(state)`, its chance each minute its trigger holds. Changed: a situation's text, labels and descriptions with a name in braces are refused (nothing fills them); the content lint's tells are noted. |
| 2026-12-13 | 2 | Added: `api.addLines('patronIdle.<situation>', lines)` and `'patronIdle.persona.<tag>'`: what the patrons are seen doing while he waits. |
| 2026-12-13 | 2 | Added: `api.tuneRoll(name, fn, order)` (`RollName`, `TunedRolls`): `doseNoticeChance` and `nightEventRoll`, the game's chance in, the one to use out, 0 to 1. |
| 2026-12-13 | 2 | Added: `{ before, after }` (`BeforeActionOrder`) on `api.addReason`, `api.onTick` and `api.onDelta` (#45). Each mod panel and page draws in its own error boundary. |
| 2026-12-13 | 2 | Checked: a reason's `ask.def`, a button's `shown(state)` and a plan condition's `holds`/`meets` get frozen copies, as every hook does. A household, friends, siblings, home, strictness or customs entry of the wrong shape is refused, `addContent` or `replaceContent`. `{ mod }` on a `wayward.*` call may not name one of the game's own modules. `wayward.table('outfits')` is every outfit worn in play: the game's, visitors' (`visit_`), packs' (`pk_`) and mods' (`md_`). |
| 2026-12-13 | 2 | Added: `api.addOutfit` (`ModOutfit`): a dress of your own, cut on one of the game's outfits, on the clothier's rail when priced; the `giveOutfit` outcome field hangs an outfit in her wardrobe. With the mod off she wears its base. `outfits` on each `ModListing`. |
| 2026-12-13 | 2 | Added: the `tillGold` outcome field: gold to the till whole (none of it hers), or out of it; from a man's purse with `sourcePatronId`. |
| 2026-12-12 | 2 | Added: `slot` on a panel (`ModPanelSlot`: `actions`, `portrait`, `story-top`), and `api.addButton` / `wayward.addButton` (`ModButton`, `ModButtonSlot`: `her-card`, `scene-menu`, `picture`, `pause-menu`): a mod's button on the game's surfaces, in their style, three then More…. `buttons` on each `ModListing`. |
| 2026-12-12 | 2 | Added: her day as `api.addLines` pools: `dayAnswer.said.<crowd>.<tone>`, `dayAnswer.saidGuest.<tone>`, `dayAnswer.opener.<tone>`, `dayTelling.<subject>`, `dayTelling.frame`. A line a woman who does not run the tavern says may not speak of her job. |
| 2026-12-12 | 2 | Added: `herAnswer.<family>.no` and `.offended` pools for `api.addLines`: her no to his advance, by register then band (`close`, `distant`); also her no to a dare on him. |
| 2026-12-12 | 2 | Added: `api.addLines(pool, lines)` (`LinePool`, `LineRegister`): add lines to her knock, bed and small-talk pools, by name, after the game's own; a register the pool does not write, or a name the game does not fill, is refused. |
| 2026-12-12 | 2 | Added: the `visit` event: one of a woman's people came or went, with whose and what they are to her. |
| 2026-12-12 | 2 | Added: `wayward.redo()` and `wayward.reroll()`. |
| 2026-12-12 | 2 | Added: `api.feature(name, setup)`, a part of a mod others can replace whole, and `replaces` on a mod: the modules or features it stands in for are off while it is on. |
| 2026-12-12 | 2 | Added: `wayward.fn(name)` and `wayward.table(name)`, the game's own functions and tables by names that stay: `effectiveAttributes`, `opposedRoll`, `opposedOdds`; `outfits`, `garments`, `sceneVariants`, `inBedVariants`, `taskLines`, `roomLines`. |
| 2026-12-12 | 2 | Added: `family` and `parts` on a picture request. A filter may hand back `parts` and the game rebuilds the prompt from them. |
| 2026-12-12 | 2 | Added: `score.force(label, 'yes' \| 'no')` on a reason's score: decides her answer whatever the score says. Her own answer is kept on the result (`unforced`); a forced yes she would have refused is hesitant. A mod that forces is listed as "forces her answers (a cheat)". |
| 2026-12-12 | 2 | Added: `api.shelve(ids)`: takes the game's own buttons (verb or talk topic ids, or a prefix ending in `*`) off the player's lists on her card and a patron's and her talk menus while the mod is on; the ways out and the stops are refused. Listed as `shelves` on each `ModListing` and on the Modules screen. |
| 2026-12-12 | 2 | Changed: a change that ends a sex scene but leaves its card up, or puts up a sex scene card with no scene, is refused (`set`, `edit`, `apply`, `onLoad`, a tick's outcome). The card's own choices come from the scene, so the player was stuck. |
| 2026-12-09 | 2 | Added: `conflicts` on each `ModListing` (`wayward.mods()`): the modules it clashed with over one thing, on both sides (`kept` for the one that loaded first). The Modules screen lists them as Clashes; before, only the refused module said so. |
| 2026-12-09 | 2 | Added: `api.onPictureLookup(fn)` / `wayward.onPictureLookup` (`ModPictureLookup`, `PictureLookupAnswer`): answer the picture lookup with another key or a url. A look rule now moves only the keys of a woman whose words it changes. |
| 2026-12-09 | 2 | Added: `api.addSituation` (`ModSituation`, `ModSituationStep`, `ModSituationChoice`) and the outcome field `startSituation`: a mod's multi-step scene in the situation card. `api.addLookRule(fn, { version })` / `wayward.addLookRule` (`ModLookWords`, `LookRuleAnswer`): change her look words for every picture and `lookOf`; a scene's key carries the live rules. |
| 2026-12-09 | 2 | Added: `api.provide(name, value)` and `api.use(name)` (also `wayward.use`): mods share live values by `<mod>.<name>`, read only while the provider is on. |
| 2026-12-09 | 2 | Changed: `api.onTick` may hand back an outcome (`TickAnswer`), applied in its minute, before the next; none while an event waits. A hook handing back nothing, or anything but an object, works as before. |
| 2026-12-09 | 2 | Added: `{ join: true }` on `wayward.edit` and `wayward.apply`: the change rides in the step just taken, so one Undo takes back both. |
| 2026-12-09 | 2 | Added: `{ before, after }` on `onImageRequest`, as on `beforeAction`. `onDelta` factors multiply and reasons add, so their order never changes the result. |
| 2026-12-09 | 2 | Added: `loadAfter` on a mod: at startup it loads after the mods it names, without needing them. |
| 2026-12-09 | 2 | Added: `wayward.mods()` (`ModListing[]`): every installed module, on or off, its version, hooks and errors, as the Modules screen lists them. |
| 2026-12-09 | 2 | Added: `api.onLoad(fn)` (`ModLoad`: `state`, `madeWithIt`, `madeWithVersion`): fix the save itself as it loads, on every load path, checked as any change; no Undo step. |
| 2026-12-09 | 2 | Added: `api.onPictureCast(fn)` / `wayward.onPictureCast(fn, { mod })` (`ModPictureCast`, `CastMan`, `PictureCastAnswer`): who is in a picture (her, the man with her, the men who joined), answered with a short id that goes into the picture's key, so two men a mod draws apart are two pictures. A scene's key only; with no answer, keys are unchanged. |
| 2026-12-09 | 2 | Fixed: an outcome from an action, an event choice, an option or `wayward.apply` now starts its `startScene` (with `startScenePlace`, `startSceneFinish`) and applies `outfitChange`, `exposureChange` and `scene`, as the game's own do; they were dropped with no word. A scene with an act no module that is on has, or over one going on, is refused with a warning. Added: dare field `thenScene` (`{ act, place?, finish? }`), her yes leading into a scene with him through the dare's gate. Fixed: the Modules screen read a mod off when two of the mods it needs led to the same one. Changed: a `wayward.set` to the value already there changes nothing and is no Undo step. Documented: `goldChange` (+) is put in her hand and split as the game's tips are. Added: `onImageRequest` option `waitSeconds` (1 to 300, default 15), how long a picture waits for that filter. |
| 2026-12-07 | 2 | Added: dare field `needs` (`job`, `home` or `us`, type `TalkNeeds`, a talk topic's licence). Changed: a dare is offered only to a woman it is licensed for, and a `with_someone` dare only to one with an `us` with him, so a visiting relative is not offered one toward the men in the room from any list (the free-roam list offered them); one that sends her up to a man's room (`requiresDiscreetRenter`) takes the rule her moment's "Tell her to go up to his room" takes (an `us`, or close enough to him). The game's dares whose lines have her working say `job`. |
| 2026-12-06 | 2 | Added: gate field `servesHer`. Changed: rules that named a game act read the act's facts, so a mod's act takes them: his hand inside her (`inside` above 0, `handled` 0) needs her wet as fingers do and takes no cold brake beside it; an act only looked at is judged as anyone's in public, not the couple's, and counts as display for a latent exhibitionist's reading of license; a kiss is its tier (courting, kiss). |
| 2026-12-06 | 2 | Added: gate field `seen` (`{ weight, band, displayOnly, beforeFamily }`): being seen. Changed: a mod's gate left without them takes the game's weight and band at its tier, where a sex act took 2.7 and obscene and any other 0.85 and improper; display-only is read from its facts (it was false). |
| 2026-12-06 | 2 | Added: gate field `marriageWall` (0..45): the marriage's default "don't" on it. Changed: a mod's gate left without one now meets the game's wall at its tier (it met none). |
| 2026-12-06 | 2 | Added: gate field `lines` (`{ incredulous, notHere, notHereKind, whatIf }`, type `GateNotHereKind`): her words for it; a gate with `whatIf` is offered in the what-if talk. Left out, her generic line. |
| 2026-12-06 | 2 | Added: gate field `dare` (`{ ask, openness, confidence }`, type `GateDareAsk`): what a dare through it asks, and how far a yes grows her; left out, the game's lowest for its ask. A dare asking `company` or `alone` through a sex gate is now refused. |
| 2026-12-06 | 2 | Added: gate fields `resentment`, `standard`, `proper`, `kissWeight`, `house` and `actionKey` (her weights per gate; left out, the cautious end). |
| 2026-12-05 | 2 | Added: `api.addOffer(offer)` (`ModOffer`) and `api.replaceOffer(id, change)` (`OfferChange`): the game's paid offers are the built-in "Paid offers" module; a mod's is a brief act through a touch gate, placed among the game's. |
| 2026-12-05 | 2 | Added: `api.onDelta(fn)` (`ModDelta`, `DeltaFactors`): scale a click's changes to every woman's mood, arousal, energy, trust, tabooWarming, annoyance and the tavern's service, notoriety, renown, 0..2, in the same Undo step; never gold. `api.onTick(fn)` (`ModTick`): every minute, read only. |
| 2026-12-05 | 2 | Added: `api.tuneAct(id, change)` (`ActTune`): one of the game's acts' words and feel (held to half and double), while the mod is on; one mod per field per act. |
| 2026-12-05 | 2 | Added: `api.lookOf(state, ref)` / `wayward.lookOf(ref)` (`ModLook`): a woman's look as her pictures read it, fresh and frozen, with a `fingerprint` that changes with it. |
| 2026-12-05 | 2 | Added: `api.addPage(page)` and `api.openPage(id)` (`ModPage`): a mod's own page, titled with the mod's name, opened only from a player's click or its button on the Modules screen. |
| 2026-12-05 | 2 | Added: `api.labelPictureButton(job, label)` (`PictureButton`: `scene`, `redraw`, `more`; one mod a button, the first to ask while it is on, another's refused and listed), and `ModImageRequest.job` `more` (another version, the + button). |
| 2026-12-05 | 2 | Added: `api.addChoice(event, choice)` (`ModEventChoice`, `ModChoiceEvent`): a mod's button after a listed event's own (alert kinds as `alert:<kind>`, and `patron_brag`); picked, it is the event's own pass, then the mod's outcome. |
| 2026-12-05 | 2 | Added: `ModImageRequest.job` (read only: `scene`, `redraw`, `ahead`, `portrait`, `builder`, `studio`), and `workflow` takes the id of a workflow the player installed on the image server. |
| 2026-12-05 | 2 | Added: `api.notify(text, { tone })` / `wayward.notify` (`NoticeTone`): `info` and `good` as a line in the story log, `warn` (or a notice outside a click) at the top; one a click, up to 200 characters. |
| 2026-12-05 | 2 | Added: `api.saved.version(n, migrate)`: what a mod kept under an older version is read through its `migrate(old, from)`; the save records the version once the mod next keeps it (`GameState.modSavedVersion`). |
| 2026-12-05 | 2 | Added: the `reputation` event (one of the tavern's names in town moved) and the `character` event (a woman came into the house or left it). |
| 2026-12-05 | 2 | Added: every call into a mod is timed per click; one slow on 3 of the last 20 clicks (over 50 ms) is named on screen, and the Modules screen shows each mod's time. `wayward.profile(on?)` (`ModTimes`) lists each module's time, the game's own too when on. |
| 2026-12-05 | 2 | Added: an act's `finalityTier`, the line it counts as crossed when not its gate's (0 to 3; another value is refused). The game's acts count by their gates too, as before. |
| 2026-12-05 | 2 | Added: `api.addDare` (`ModDare`, the game's dare shape, checked when added), `api.replaceDare`, `api.addDareFamily` (`ModDareFamily`) and `api.dareText` (`DareLines`). A dare may name `ask`. The game's dares come from the built-in `wayward.dares`, always on. Turned off, a mod's dares leave the menu and one pending in a save ends quietly. |
| 2026-12-05 | 2 | **Changes mods:** content conflicts (A2). The first module to add an entry keeps it; another's household, answer-keyed entry, custom, dial or preset with the same key or id is refused and listed (before, the later module's won). Added: `api.replaceContent(section, id, entry)` swaps one whole entry another module added, or one roll shift term by id (`intent.interested/world:vice`) (`ContentEntry`); listed as `replaces` on the Modules screen. A mod's second option source with an id it already has is refused and listed (it was dropped unseen). |
| 2026-12-05 | 2 | Added: a `run`'s outcome takes `saved` (`ModOutcome`), the mod's own part of the game kept in that step; `api.saved.of(state)` reads it from the state a `run`, reason or check is given. `api.saved.set` inside the game's step throws (what it kept there was lost). Every example in the guide is checked against `wayward.d.ts` and loaded. |
| 2026-12-04 | 2 | **Breaks mods:** everything a mod adds with an id (reasons, acts, gates, actions, body rules, conditions, family-visit moments, world dials and presets) is named `<the mod's id>.<name>`; another id is refused and listed on the Modules screen. A body rule needs an `id`. A gate's `tastes` are her tastes only (`romantic`, `oral`, `vaginal`, `anal`, `breast`, `exhibition`, `group`, `prostitution`, `drinking`, `taboo`, `money`, `submission`, `domination`); another word is left out with a warning. A mod whose needed mod failed to load is not set up and is off. Added: `apiVersion` on a mod; `requires` takes `{ id, version }` (`ModNeed`); `api.saved` (`ModSaved`), a mod's own part of the save, following Undo. Each save keeps its own set of mods (loading one turns its mods on and the others off). Everything a mod adds is read in one order: the game's own modules first, then the player's in load order. |
| 2026-12-04 | 1 | `ModGate` takes the whole gate: `fromAStranger`, `maritalWords` and `facts` (`ActTier`, `ActAxes`) added; every field but `id` may be left out and takes the cautious end (the hardest bar, a hard boundary, facts as sex with him inside her). The game's own gates come from the built-in `wayward.sex` through `addGate`. |
| 2026-12-03 | 1 | Added: `api.beforeAction` / `wayward.beforeAction` (change or stop the player's click before it runs), `wayward.act`, `wayward.undo`, `wayward.advanceTime`, `api.random` (a mod's own dice, the same after Undo). `wayward.random` is now seeded from the game's dice. The `answer` event has `walls` and `inTheWay`. Picture requests have `seed`; `onImageRequest(fn, { version })` redraws pictures drawn under another version. A change a mod makes while it hears an event is in that action's Undo step. A mod may give `requires` (the mods it needs). The game's acts are the built-in module `wayward.sex`, always on; `wayward.anal` requires it. Added: `api.addContent` (`ModContent`: her people and family-visit moments), the game's own coming from the built-in `wayward.her-people`, always on. A save records the mods on when it was made, and loading it without one asks first. `addContent` takes the world's sections too (`customs`, `worldDials`, `worldPresets`, `worldShifts`), the game's own from the built-in `wayward.world`, always on. |
| 2026-11-30 | 1 | First release of the api. |

## Events

Heard with `api.on(type, fn)`. These shapes are kept; see the guide for when each fires.

| `type` | Fields |
|---|---|
| `answer` | `who`, `asker`, `gate`, `outcome` (`eager`, `hesitant`, `refuse`, `offended`), `score`, `threshold`, `walls` (`{ label, points, reason? }`, most first), `inTheWay?` (`resentment`, `standard`, `the_room`) |
| `line` | `text`, `slot`, `seen`, `tone?`, `category?` |
| `scene` | `change` (`start`, `act`, `end`), `who`, `with`, `act` |
| `phase` | `from`, `to` |
| `day` | `day` |
| `time` | `from`, `to` (`{ day, slot }`), `minutes` |
| `reputation` | `field` (`service`, `notoriety`, `renown`, `shelfWord`, `tradeWord`, `richWord`), `from`, `to` (0 to 100) |
| `character` | `change` (`arrived`, `left`), `who` (a woman coming into the house or leaving it) |
| `visit` | `change` (`arrived`, `left`), `who`, `of` (whose people), `kin` (`sister`, `father`, `friend`), `label` (`her father`) |
| `<module>.<name>` | a module's own event (`declareEvent`): its fields are that module's; the collector's `wayward.collector.visit` has `change` (`came`, `demanded`, `left`), `owing`, `found?` (`him`, `her`, `nobody`), `demand?` (his, or a mod's id), `cleared?` (off the debt while he was here) |

## Player actions

What `wayward.act` takes and a `beforeAction` hook sees or hands back:
`{ type, ...fields }`. A reference, not a promise. Many open a menu or need
the moment to be right (a customer waiting, a scene going on); one that
makes no sense now does nothing, as the button would.

| `type` | Fields |
|---|---|
| `abandon_bench_work` |  |
| `answer_trade_offer` | `customerId: string; sell: boolean` |
| `apologize_out_of_stock` | `customerId: string` |
| `assay_purses` |  |
| `barter_deal` | `targetId: string; deal: Deal` |
| `brew_potion` | `ingredients: string[]; batch?: number` |
| `buy_bathhouse` |  |
| `buy_current_outfit` |  |
| `buy_outfit` | `outfitId: string` |
| `buy_quality_upgrade` | `upgradeId: string` |
| `buy_room2_upgrade` |  |
| `buy_room_upgrade` |  |
| `buy_storage` | `upgradeId: StorageUpgradeId` |
| `buy_supplies` | `item: keyof Supplies; quantity: number` |
| `carry_to_bed` | `characterId?: CharacterId` |
| `cast_heartsight` | `characterId?: CharacterId` |
| `cast_kindle_quell` | `direction: 'kindle' \| 'quell'; effort: ModifyEffortLevel; characterId?: CharacterId` |
| `cast_modify_attribute` | `targetId: string; attribute: keyof CharacterAttributes; direction: ModifyAttributeDirection; effort: ModifyEffortLevel; focus: ModifyFocusLevel` |
| `cast_sway` | `targetId: string; subjectKind: 'affinity' \| 'disposition'; subject: string; direction: ModifyAffinityDirection; effort: ModifyEffortLevel; focus: ModifyFocusLevel` |
| `cheat` | `cheat: Cheat` |
| `clean` |  |
| `clean_back_room` |  |
| `close_barter` |  |
| `cook` |  |
| `eat_a_bite` |  |
| `end_day` |  |
| `end_his_stay` | `room: 1 \| 2` |
| `engage_patron` |  |
| `enter_bathhouse` |  |
| `enter_bathroom` |  |
| `errand_interrupt_continue` |  |
| `errand_return_now` |  |
| `experiment` |  |
| `family_visit` |  |
| `fix_wife_up` | `characterId?: CharacterId` |
| `go_errand` | `errand: ErrandType; aim?: OutingAim` |
| `go_out_menu` |  |
| `go_shopping` |  |
| `go_to_back_room` |  |
| `go_to_bed_early` | `underway?: true` |
| `go_to_bedroom` |  |
| `go_to_kitchen` |  |
| `go_upstairs` | `room?: 'upstairs_hall' \| 'upstairs_room_2'` |
| `greet` | `customerId: string` |
| `have_elena_bathe` |  |
| `her_cry` |  |
| `her_hail` |  |
| `her_stall` |  |
| `hire_crier` |  |
| `house_screen_set` | `draft?: HousePlan; price?: HousePrice` |
| `house_talk` |  |
| `join_bath` |  |
| `knock_on_door` | `room?: LocationId` |
| `leave_her_there` | `characterId?: CharacterId` |
| `leave_shop` |  |
| `list_for_sale` | `good: TradeGood; count: number` |
| `lock_doors` |  |
| `mark_not_for_sale` | `good: TradeGood; kept: boolean` |
| `market_stall` |  |
| `open_barter` | `targetId: string` |
| `open_tavern` |  |
| `open_the_door` | `room?: LocationId` |
| `outreach_bill` |  |
| `outreach_crier` |  |
| `outreach_hail` |  |
| `paint_sign` | `goods: SignGood[]` |
| `patron_interaction_choice` | `choiceId: string` |
| `pay_debt` | `amount: number` |
| `peek_inside` | `room?: LocationId` |
| `pick_her_look` | `of: CharacterId; personId: string; lookId: string \| null` |
| `practice_magic` |  |
| `relax_in_bath` |  |
| `resolve_event` | `choiceId: string` |
| `resolve_remark` | `remarkId: string` |
| `return_to_bench` |  |
| `return_to_taproom` |  |
| `rouse_her` | `characterId?: CharacterId` |
| `scene_action` | `actionId: string` |
| `scrape_hides` |  |
| `serve` | `customerId: string` |
| `set_dare_reason` | `dareReason: DareReason \| undefined` |
| `set_demeanor` | `demeanor: AskTone` |
| `set_free_will` | `group: FreeWillGroup; on: boolean` |
| `set_her_tip_share` | `share: TipShare` |
| `set_room_listing` | `listing: RoomListing` |
| `set_supply_price_limit` | `item: keyof Supplies; value: number \| undefined` |
| `set_supply_target` | `item: keyof Supplies; value: number` |
| `set_trade_offers` | `on?: boolean; herBelow?: number` |
| `set_trade_row` | `row: TradeRow; mode?: RowMode; asking?: Asking` |
| `set_world` | `preset: string` |
| `set_world_dial` | `id: string; value: number` |
| `sleep` | `underway?: true` |
| `source_option` | `key: string; minutes: number` |
| `step_away_from_bench` |  |
| `stock_up` | `skip?: Array<keyof Supplies>` |
| `stop_chore` |  |
| `stop_magic_sitting` |  |
| `stop_soak` |  |
| `stop_trip` |  |
| `study_magic` |  |
| `table_call_her` |  |
| `table_join` |  |
| `table_leave` |  |
| `take_nap` |  |
| `take_order` | `customerId: string` |
| `talk_men_coin` |  |
| `talk_to_wife` | `characterId?: CharacterId` |
| `throw_out` | `good: TradeGood; count: number` |
| `throw_out_patron` | `customerId: string` |
| `try_outfit` | `outfitId: string` |
| `use_potion` | `cupId: string; route: 'drink' \| 'offer' \| 'slip'; targetId: string` |
| `use_privy` |  |
| `verb` | `verb: VerbId; target?: PersonRef; mode?: VerbMode; about?: VerbAbout` |
| `wait` | `minutes?: number; until?: 'customer' \| 'done' \| 'needed'` |
| `wake_her` | `characterId?: CharacterId` |
| `who_goes_menu` | `errand: TownErrand` |
| `wife_topic` | `topicId: string; targetCustomerId?: string` |
| `work_in_tavern` | `minutes?: number; until?: 'needed'` |
| `work_leather` |  |

## The save state's fields

`wayward.state` and `wayward.get(path)` read these; `set` and `edit` change
them, checked. A reference, not a promise. `wife` in a path stands for
`characters[primaryCharacterId]`. The types are in `wayward.d.ts`.

| Field | Type |
|---|---|
| `slot` | `number` |
| `phase` | `GamePhase` |
| `day` | `number` |
| `locations` | `Record<LocationId, Location>` |
| `economy` | `Economy` |
| `supplies` | `Supplies` |
| `readyFood` | `number` |
| `readyFoodQuality?` | `number` |
| `customers` | `Customer[]` |
| `player` | `Player` |
| `stillroom?` | `StillroomState` |
| `characters` | `Record<CharacterId, Character>` |
| `primaryCharacterId` | `CharacterId` |
| `relationships?` | `RelationshipAssignment[]` |
| `circles?` | `Partial<Record<CharacterId, HerCircle>>` |
| `visitingPeople?` | `PersonVisit[]` |
| `tellings?` | `Telling[]` |
| `log` | `LogEntry[]` |
| `logSeq?` | `number` |
| `tavernCleanliness` | `number` |
| `tavernReputation` | `TavernReputation` |
| `patronRecords` | `PatronRecord[]` |
| `customersServedToday` | `number` |
| `servesToday?` | `{ count: number; qualitySum: number; spills: number; herSpills?: number; his?: number }` |
| `customersLostToday` | `number` |
| `outWhileOpen?` | `Record<number, number>` |
| `goldEarnedToday` | `number` |
| `facesTonight?` | `{ night: number; names: string[] }` |
| `recentDailyEarnings?` | `number[]` |
| `incomeBreakdownToday` | `Partial<Record<IncomeCategory, number>>` |
| `herTipsToday?` | `number` |
| `pendingEvent?` | `PendingEvent` |
| `barterWith?` | `string` |
| `activeScene?` | `ActiveSceneState` |
| `relationshipStartSlot?` | `number` |
| `suggestedRestUntilSlot?` | `number` |
| `situationLastFiredDay?` | `Record<string, number>` |
| `pendingRentNotice?` | `{ ... }` |
| `pendingCollectorVisit?` | `boolean` |
| `lastCollectorVisitDay?` | `number` |
| `collectorArrivalSlot?` | `number` |
| `collectorAskedForHimSlot?` | `number` |
| `collectorHandledWhileAway?` | `boolean` |
| `collectorPosture?` | `'cash_first' \| 'minimize' \| 'her_call'` |
| `collectorStatedPlan?` | `PatronInteractionStage` |
| `collectorNeg?` | `{ ... }` |
| `collectorCrewUnlocked?` | `boolean` |
| `lastCollectorCrewShiftDay?` | `number` |
| `collectorWarnedDay?` | `number` |
| `collectorTruthToldDay?` | `number` |
| `collectorTruthAcknowledgedDay?` | `number` |
| `collectorReassuredDay?` | `number` |
| `collectorPromiseBrokenDay?` | `number` |
| `collectorDismissedDay?` | `number` |
| `collectorToldMaxStage?` | `PatronInteractionStage` |
| `eventsTonight` | `number` |
| `gameOver` | `boolean` |
| `gameOverReason?` | `string` |
| `errandSession?` | `ErrandSession` |
| `awayEvents` | `AwayEventRecord[]` |
| `alertQueue?` | `Alert[]` |
| `recentAlerts?` | `AlertHistoryEntry[]` |
| `rescuePending?` | `{ ... }` |
| `ownedOutfits` | `string[]` |
| `activeShoppingSession?` | `ShoppingSession` |
| `supplyTargets?` | `Record<keyof Supplies, number>` |
| `supplyPriceLimits?` | `Partial<Record<keyof Supplies, number>>` |
| `herTipShare?` | `TipShare` |
| `freeWill?` | `FreeWill` |
| `hisBusyUntil?` | `number` |
| `toneHistory?` | `PlayerToneEntry[]` |
| `chores?` | `HisChores` |
| `soak?` | `HisSoak` |
| `hisTrip?` | `HisTrip` |
| `bonds?` | `Bond[]` |
| `companies?` | `Company[]` |
| `initiative?` | `Record<string, { slot: number; day: number; count: number }>` |
| `pendingForcedPatron?` | `{ ... }` |
| `lastAnotherPatronNoticedSlot?` | `number` |
| `lastHusbandObserverSlot?` | `number` |
| `askHistory?` | `Record<string, number>` |
| `assertionHistory?` | `Record<string, number>` |
| `recentIdleLines?` | `string[]` |
| `dailyLineFireCounts?` | `Record<string, number>` |
| `outreach?` | `Partial<Record<OutreachDraw, number>>` |
| `sign?` | `HouseSign` |
| `wordCarriedToday?` | `{ local: number; road: number }` |
| `tradeCarriedToday?` | `number` |
| `tillTheft?` | `{ night: number; thief: string; gold: number; seenBy?: string; told: boolean }` |
| `scenarios?` | `ScenarioState` |
| `tavern?` | `TavernState` |
| `narrationMemory?` | `NarrationMemory` |
| `weather?` | `WeatherDay` |
| `world?` | `WorldSetting` |
| `rngState?` | `number` |
| `proximityMode?` | `boolean` |
