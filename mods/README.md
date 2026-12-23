# Making mods for Wayward

A mod is a JavaScript file. It can change how people in the game answer,
add things the player can do, add acts, listen to what happens, keep its own
settings and put its own box on the screen. It runs with the game's full
access, so only add mods from people you trust.

Nothing needs building. A mod is plain JavaScript and runs as it is.

## Try the example first

This folder has a working mod, `example/notebook.js`.

1. Rename `load-order.example.js` to `load-order.js`. It already lists the example.
2. Start the game (`index.html`, next to this folder).
3. Open **Modules** on the title screen. "Tavern notebook" is listed and on.
4. Start or load a game. On her card, **Look after her** has a new
   button, "Give her a flower". At the foot of the actions column, a box
   called **Notebook** counts her answers today.

Copy `example/notebook.js` to start your own. Every part of it is explained
below.

## Your first mod, step by step

1. In this `mods` folder, make a file `hello.js`:

   ```js
   (window.__WAYWARD_MODS__ ||= []).push({
     id: 'yourname.hello',
     name: 'Hello',
     description: 'My first mod.',
     setup(api) {
       // A box on the screen.
       api.addPanel({
         id: 'hello', title: 'Hello',
         render(el) { el.textContent = 'My first mod is running.' },
       })
       // A reason she weighs when asked for a kiss.
       api.addReason({
         id: 'yourname.hello.first', name: 'My first reason',
         apply(score, ask) {
           if (ask.act === 'kiss_real') score.points('my first reason', 10)
         },
       })
     },
   })
   ```

2. Open `load-order.js` (renamed from `load-order.example.js`) and add
   `'hello.js',` to its list.
3. Reload the game page (F5). The game reads mods when the page loads, so
   reload after every change to a mod.
4. Open **Modules**. "Hello" is listed under Added and reads On. Click its
   name: "My first reason" is listed under Reasons.
5. Start or load a game. A box called **Hello** is at the foot of the
   actions column (on a phone, under the actions).
6. To see the reason at work: **Settings**, turn on **Developer mode**. A
   button called **inspector** appears at the top right of the game. Open it
   and choose `kiss_real` in its first list. Under CONTRIBUTIONS, every reason
   behind her answer is listed with its points: "my first reason +10.0" is
   among them. Turn the mod off on the Modules screen and the line is gone.

## When a mod does not show up

| What you see | What to check |
|---|---|
| It is not on the Modules screen | the file is called `load-order.js`, not `load-order.example.js`; your file is listed in it, with the path inside `mods/`; you reloaded the page |
| "From the mods folder (mods/load-order.js), these did not run: ..." | that file is missing, or has a syntax error. Your editor or `npx tsc` shows where |
| "It failed to load: ..." under your mod | its `setup` threw; the message says why |
| "Its hooks failed ..." or "Its hooks stopped after 3 errors" | one of its hooks or panels throws. After 3 errors its hooks stop until you reload |
| Nothing at all happens | press F12 and open the Console tab: errors and your own `console.log` lines show there |

In that console, `wayward.help()` lists what you can read and change, and
`wayward.get('wife.stats')` shows a part of the game. A mod can do the same.

## Adding a mod

There are two ways.

- **The mods folder.** Put your file in this `mods` folder and list it in
  `load-order.js`, in the order your mods should load. Paths are inside
  `mods/`, so `'mine.js'` or `'feet/feet.js'`. A file listed there can list
  more files itself. A new version of the game never ships a `load-order.js`,
  so unzipping an update over your folder keeps your list.
- **The Modules screen.** Open **Modules** (title screen or pause menu) and choose
  **+ Add .js**, or drop one or more `.js` files on the screen. Adding a file
  with the same `id` as a mod already there replaces it and keeps its place
  and its on/off choice. The screen keeps mods in the browser's storage for
  the page. A private window, or a shield or setting that blocks site data,
  refuses it; the screen then says the mod is not kept, and it is gone once
  the game reloads. Use the mods folder there: it needs no storage.

Mods from the folder load first, then those added on the screen. Everything
the game reads from mods (reasons, acts, actions, body rules, option sources,
content) it reads in one order: the game's own modules first, then yours in
the order they loaded. If a mod
fails to load (a missing file, a syntax error), the Modules screen names it.
Every mod can be turned off on the Modules screen, except the game's own
that it cannot run without (they read **Always on**).

## The shape of a mod

```js
(window.__WAYWARD_MODS__ ||= []).push({
  id: 'yourname.rainy-days',   // unique and stable: the on/off choice is kept by it
  name: 'Rainy days',          // shown on the Modules screen
  author: 'yourname',
  version: '1.0',
  description: 'On a rainy day she is a little warmer to a kiss.',
  apiVersion: 2,                // the api you wrote it for: wayward.version
  requires: [],                // other mods it needs, by id (optional)
  setup(api) {
    // add what your mod does here, through api
  },
})
```

`setup` runs once, when the game starts. Everything your mod does, it adds
through `api`. A mod whose `setup` throws is listed with the error and adds
nothing. `setup` may be `async`: if it fails later, what it added is taken
back and the Modules screen shows the error.

A mod turned off still has its `setup` run when the game starts, so a save
that names one of its gates or acts can still read them. Nothing else of it
runs while it is off: its reasons, hooks, panels, option sources, content
and actions are skipped. To stop a mod's code running at all, remove it
(the **Remove** under its name on the Modules screen) or take it out of
`load-order.js`.

Everything your mod adds with an id (reasons, acts, gates, actions, body
rules, conditions, moments, dials, presets) is named `<your mod's id>.<name>`,
so it never clashes with someone else's: in a mod `yourname.rainy-days`, a
reason is `yourname.rainy-days.rain`. Another id is refused, and so is an id
the game or another mod already has: the Modules screen lists, under your
mod, what was not added and why. Panels and option sources are kept per
mod, so their ids only need to differ within your mod. In the examples
below, your mod's id is `yourmod`. A second mod with an `id` already loaded
is not loaded, and the Modules screen names it.

`requires` names the mods yours builds on, by id, or as
`{ id: 'someone.weather', version: '1.2' }` when yours needs that version
or later (versions compare part by part: 1.10 is after 1.9). If the one
installed is older, yours is listed with that and its `setup` is not run.

`apiVersion` is the `wayward.version` you wrote your mod for. A game whose
api is older does not set your mod up and says why; a newer one sets it up
and lists a warning, so the player knows to check for an update and you know
to read `REFERENCE.md`'s changelog.

Yours loads after the mods it requires, and is off while any of them is
off. If one is missing, yours is listed with what it needs and does nothing.
If one failed to load, yours is listed with that, and its `setup` is not
run.

`loadAfter: ['someone.weather']` puts yours after mods it works with but
does not need. At startup (the mods folder and the Modules screen's) it
waits until each one named has loaded, so it comes after them in every
list: reasons, hooks, content. One that is not installed holds it only
until startup is done; a mod added later loads at once.

The game's own content comes as built-in mods too: **Sex** (`wayward.sex`, the acts) is always on and has no switch, so a
mod can build on it without naming it. **Anal** (`wayward.anal`) and
**Reasons** (`wayward.her-reasons`, everything anyone asked weighs beyond
their nature) have switches. **Her people** (`wayward.her-people`, her family
and their visits) and **World** (`wayward.world`, the town's customs and
the world's dials) are always on too.

## Your editor checks your mod

This folder has `wayward.d.ts`, which lists every type a mod can use: the
api, the events, the game's state. It comes from the game's own code, so it
matches the version it shipped with. `tsconfig.json` tells your editor to
use it.

Open the `mods` folder in an editor that knows TypeScript (VS Code, for
one). In any `.js` file here, the editor then:

- lists what `api`, `ask`, `score` and the rest offer as you type, with what each does;
- underlines a mistake: a missing field, a wrong type, a misspelled event or act;
- narrows an event by its type: in `api.on('answer', e => ...)`, `e` has `outcome` and `gate`.

To check every mod in the folder at once, run `npx tsc` in it (needs
Node.js). No output means no problems.

Where the editor cannot know a shape, such as what you put in storage, say
it with a JSDoc comment before the value in parentheses, as the example does
(the parentheses make it say what the value is, not check it):

```js
const t = /** @type {{ yes: number, no: number } | undefined} */ (api.storage.get('today'))
```

Name any type from `wayward.d.ts` the same way: `/** @param {import('./wayward').Ask} ask */`.

## Writing a mod in TypeScript

Write `mymod.ts` the same way, with types:

```ts
type Ask = import('./wayward').Ask
const lateInTheWeek = (ask: Ask) => ask.state.day % 7 >= 5

;(window.__WAYWARD_MODS__ ||= []).push({
  id: 'yourname.weekend', name: 'Weekends',
  setup(api) {
    api.addReason({ id: 'yourname.weekend.late-week', name: 'The weekend', apply(score, ask) {
      if (lateInTheWeek(ask)) score.points('the weekend', 3)
    } })
  },
})
```

The game runs JavaScript, so turn it into `mymod.js` and list that in
`load-order.js`:

```
npx tsc mymod.ts wayward.d.ts --target es2022 --lib es2022,dom
```

Use `import('./wayward')` for types as above, never an `import` line: a
file with `import` or `export` becomes a module, and the game loads mods as
plain scripts.

## Changing her answers: reasons

When anyone is asked anything, she weighs a list of reasons: drink, mood,
who is asking, who can see, coin and many more. A mod adds its own.

```js
setup(api) {
  api.addReason({
    id: 'yourmod.rain',
    name: 'Rain on the windows',
    apply(score, ask) {
      if (ask.act === 'kiss_real' && ask.state.weather?.sky === 'rain') {
        score.points('rain on the windows', 5)
      }
    },
  })
}
```

`apply` reads the **ask** and writes to her **score**.

| `ask.` | What it is |
|---|---|
| `asker` | who asks: `{kind:'player'}`, `{kind:'patron', name}`, or null |
| `her`, `herId` | who answers, the whole character |
| `act` | what is asked, as a gate id (`kiss_real`, `touch_breasts`, ...) |
| `def` | that gate's definition: how hard it is, its kind |
| `how` | how the ask came: a customer's id, coin, a dare, mid-act |
| `state` | the whole game, as a frozen copy |

| `score.` | What it does |
|---|---|
| `points(label, n)` | points for (positive) or against (negative) her yes |
| `points(label, n, 'wall')` | a wall: walls of the same kind soften each other instead of adding up |
| `times(label, x)` | scales her whole yes: 0.8 takes a fifth off it |
| `force(label, 'yes')` / `force(label, 'no')` | decides her answer whatever the score says (a cheat) |

Her answer is the sum of every reason's points, then every `times`, against
how hard the act is. The label is what the game's answer breakdown shows.
Reasons run in the order mods load, the game's own first.

`force` is for cheats and for mods that decide an answer their own way. The
last mod in load order to force wins. Her own answer is still worked out and
kept: a forced yes she would have refused comes out hesitant, never eager,
and the breakdown says what forced it and what she would have said. A
forced yes always begins what was asked, even on the asks where her own
hesitant answer is a no, and what follows is pressed on her where she would
have refused. The Modules screen lists a mod that has forced an answer as a cheat.

### Writing your own "Reasons"

The game's own reasons are the built-in module "Reasons". Your mod can run
any of them in its own, through its API, `api.use('wayward.her-reasons')`:
`ids()` lists them, in the order the game weighs them, and `reason(id)`
gives one to `apply` with the score and ask your reason was handed. Together with `replaces` (below), a
mod can stand in for "Reasons" whole: keep the ones you want as they are,
change what they give, leave some out, add your own. Run as they are, they
give her exactly the answer the game gives.

```js
setup(api) {
  const reasons = /** @type {import('./wayward').HerReasonsApi} */ (api.use('wayward.her-reasons'))
  for (const id of reasons.ids()) {
    if (id === 'drink') continue  // drink weighs nothing in this house
    const r = reasons.reason(id)
    if (!r) continue
    api.addReason({ id: `yourmod.${id}`, name: r.name, apply: (score, ask) => r.apply(score, ask) })
  }
}
```

Some of the game's reasons hold even with "Reasons" turned off (who he is
to her, her own standard, the taboos, who could see): those keep running,
so leave them out of your copy.

## Adding something the player can do: actions

`api.addVerb` adds a button on a woman's card. Her answer goes through her
gate, the same way the player's own asks do: who he is to her, her
standards, who can see, what she has done before. Then `run` says what came
of it.

```js
setup(api) {
  api.addVerb({
    id: 'yourmod.rub_feet',
    label: 'Rub her feet',
    description: 'Take her feet in your lap and rub them.',
    family: 'care',
    minutes: 10,
    gate: 'touch_affection',
    rooms: { any: ['tables', 'seating', 'bed'], missing: 'There is nowhere to sit here.' },
    available(state, her) {
      return state.phase === 'service' ? 'Not while the tables wait.' : null
    },
    run(state, her, answer) {
      if (answer !== 'yes') return { logText: 'She tucks her feet under her chair. "Not now."' }
      return { logText: 'She sighs as you work the ache out of her feet.', wifeStatDeltas: { mood: 3 } }
    },
  })
}
```

| Field | What it is |
|---|---|
| `id` | your mod's id, a dot, a name |
| `label`, `description` | the button and the line under it |
| `family` | the group on her card: `touch` (default), `care` (Look after her), `talk` (Sweet talk) or `intimate` (Sex) |
| `modes` | `['ask']` (default), `['try']` or both. A try may land before she can stop it; her answer is then `unwelcome` |
| `rooms` | the room must have one of these: `tables`, `seating`, `bed`, ... and the line shown when it does not |
| `minutes` | 0 to 120 |
| `gate` | what her answer goes through: one of the game's gates (`touch_affection`, `kiss_real`, ...) or your own |
| `available(state, her, ctx)` | a reason it is not on offer now, shown on the greyed button, or `null` |
| `run(state, her, answer, ctx)` | `answer` is `'yes'`, `'no'` or `'unwelcome'`; return an outcome (below). `ctx` is who does it (`actor`), to whom (`target`), and the `room` |
| `by` | `'player'` (default): his alone. `'anyone'`: her people and the women of the house may choose it too (below) |
| `together` | `'room'` (default), or `'company'`: only while the two sit together |
| `closer` | its step on the closeness ladder, 1 to 7 or by name: `friendly`, `close`, `kiss`, `hands`, `under`, `mouth`, `sex` |
| `leansOn` | what wanting to do it rests on: `'romance'` or `'desire'` |
| `fills` | what it fills for her, by need (`company: 10`), 0 to 100: what anyone choosing it expects. Your outcome does the filling |

### An action anyone may do

With `by: 'anyone'`, the people in the room choose your action as they
choose the game's own: by how they feel toward her, how close they are
(`closer`), and what it rests on (`leansOn`). The game's rules hold: a
patron chooses nothing toward her, her family does nothing that rests on
wanting, and the women of the house only talk with each other. An
`intimate` action needs `leansOn`, and a `touch` or `intimate` one needs
`closer`. `run`'s `ctx.actor` says who it was. When it is not the player,
the outcome's `logText` is written only when he can see the room; the rest
of the outcome happens either way.

An outcome that moves things between her and the player (his stats, `trustDelta`,
`resentDelta`, `consentChange`, `becomeLovers`, `shareBed`, a `startScene`) is
about him, so branch on `ctx.actor` and leave those out when someone else
did it; the game refuses them then, as the mod's error:
`if (ctx.actor.kind !== 'player') return { logText, wifeStatDeltas: { mood: 2 } }`.

```js
api.addVerb({
  id: 'yourmod.fix_collar', label: 'Fix her collar', family: 'touch', by: 'anyone',
  closer: 'friendly', gate: 'touch_affection', minutes: 1,
  run: (state, her, answer, ctx) => answer === 'yes' ? { logText: 'Her collar is set straight.' } : null,
})
```

### Taking the game's own buttons off

A mod that gives its own way to do something can take the game's button for
it off the player's menus while the mod is on, so he is not shown both:

```js
setup(api) {
  api.shelve(['flirt', 'tease_her'])  // verb or talk topic ids; a prefix ends in *: 'remark_*'
}
```

A shelved button is gone from his lists on her card and a patron's and from
her talk menus (a topic and the button on her card it gives, at once), not
greyed; turn the mod off and it is back. The characters' own choices still
use it. The ways out and the stops are never shelved (getting up, Stop,
telling a man to step back, throwing a man out, Back): asking is refused,
with the reason in the mod's warnings. The Modules screen lists what each
mod shelves, so a player missing a button can find why. Shelving an ask
that is the only way to start an act from talk takes that way away: give
your own. The screen says so beside it ("removes your way to ask for
handjob"), and says when an umbrella topic takes every topic under it.

She remembers her answer like any other ask: a no greys the button for a
while, and a yes makes the next one easier.

## Answering the game's events: choices

`api.addChoice(event, choice)` puts one more button on one of the game's
events, after its own. Picked, it counts as letting the event pass (the
game settles it as it would on that answer), and then your `run`'s outcome
(below) goes on top. `run` gets the state and the event.

| `event` | The pass it counts as |
|---|---|
| `alert:important_notice` | Dismiss |
| `alert:opportunistic_entry` | Continue |
| `alert:patron_escalation`, `alert:patron_escalation_away` | Let it ride (he goes on with her) |
| `alert:elena_climax` | Continue |
| `alert:grimoire_found` | Later |
| `alert:outing_briefing` | Done |
| `alert:quiet_ask` | Dismiss |
| `patron_brag` | Ignore it |
| `wayward.collector.visit` | His visit ends with nothing paid, as his own arrangements end it: his week starts again (see "The collector") |

The others are closed: every answer they take is a decision (hers or the
player's), or they keep an account past the event, like the week's rent.

```js
api.addChoice('patron_brag', {
  id: 'yourmod.stare_down', label: 'Stare him down', description: 'Say nothing. Hold his eye.',
  available: state => state.tavernReputation.notoriety > 80 ? 'Here, no one looks away.' : null,
  run: (state, event) => ({ logText: `${event.customerName} looks away first, and the room laughs.` }),
})
```

- `available` returns why it cannot be picked now; the button shows greyed
  with that reason. `null` means it can be.
- The buttons are added each time the event shows. A save keeps the event's
  own choices only, so turning your mod off takes its buttons away.
- The game's simulations never pick them.

## Adding an option to one of the game's menus

`api.addOption(menu, option)` puts an option of your own on one of the
game's menus, by the menu's name. It shows after the menu's own options.
Picked, it asks her first when it has a `gate` (a core gate such as
`kiss_real`, or yours from `addGate`), and `run` is told her answer, `'yes'`
or `'no'`. Then your `run`'s outcome goes on, by the game's own rules. On an
event's card, the event passes first, as with `addChoice`. It returns the
way to take the option off again.

| Menu | Where |
|---|---|
| `wayward.alert.<kind>`, each kind in the table above | the alert's card |
| `wayward.patron_brag` | a patron bragging about her |
| `wayward.collector.visit` | the collector at the door |
| `wayward.talk` | her card's Talk tab, among what he can raise |
| `wayward.talk.clothing`, `.react`, `.behavior`, `.about_us`, `.what_happened` | her talk menus: Clothing, React, What you want, About us, What happened |
| `wayward.talk.press` | after she says no: press her, or let it go |
| `wayward.talk.other_men`, `wayward.talk.men_coin` | her talk menu: Other men (how he opens it), Money from the men (what a man can pay her for) |
| `wayward.talk.what_if` | her talk menu: What if… who |
| `wayward.talk.dare.with_you`, `.with_herself`, `.with_someone` | her dare lists: Dares with you, Dares for her, Dares with a man |
| `wayward.talk.dare.errand` | an errand's ways of saying it (`ctx.event.category` is `dare_family_<its id>`) |
| `wayward.confrontation` | when he faces her with what she did; your answer lets it pass as Let it go first |
| `wayward.outfit_reaction`, `wayward.dishevelment`, `wayward.back_room_interrupt` | the moments in a box: what she has on, her come back mussed, the back-room door |
| `wayward.scene` | his scene with her: what he does next, before Stop |
| `wayward.go_out` | Go out…: where he goes, before Never mind |
| `wayward.who_goes` | a town errand's Who goes (its own choices say which: `stall:`, `cry:`, `hail:`), before Never mind |
| `wayward.situation.the_generous_patron_offer`, `wayward.situation.two_patrons_compete` | the game's own situations, each step's card (`ctx.event.situationStepId`); your option ends the situation there |
| `wayward.patron_scene` | a man's scene with her, while you stand at it: how you steer it, before the ways out |

Each menu here can also be changed (below). On her talk menus a pick is the player's own: the menu closes and your
outcome goes on. In the scene, `ctx.scene` is the act going on (`act`) and
the two in it (`actor`, `partner`), and the scene's menu is back after your
outcome while the scene goes on. In a man's scene with her, `ctx.scene`
also has `patronId` (his id in `state.customers`) and `stage`, how far it
has gone, and the menu is back after your outcome while you stand at it. A module names a menu of its own under its id.

```js
api.addOption('wayward.alert.quiet_ask', {
  id: 'yourmod.hold_her', label: 'Hold her a while', description: 'Say nothing yet.',
  gate: 'touch_affection',
  run: (state, ctx, answer) => ({ logText: answer === 'yes' ? 'She leans into you.' : 'She steps back, not unkind.' }),
})
```

- `ctx` is where the menu was opened: `menu`, `her` (the woman it is about,
  if one), `room`, and `event` on an event's card.
- `shown(state, ctx)` says whether it is on the menu now. `available(state,
  ctx)` returns why it cannot be picked; the option shows greyed with that.
- A `shown` or `available` that throws hides the option and counts as one
  of your mod's errors.

### Changing or taking off an option already there

`api.changeOption(menu, id, change)` changes an option already on a menu:
one of the game's own, by its id on that menu, or another mod's, by its
option id. Give only the parts you change:

- `label` and `description`: new words.
- `shown(state, ctx)`: false takes it off the menu while that holds.
- `available(state, ctx)`: why it cannot be picked now; it shows greyed.
- `run(state, ctx, answer)`: what picking it does instead of its own, an
  outcome as an option's `run` gives. With `gate`, her answer comes first.

`api.removeOption(menu, id)` takes an option off while your mod is on. Each
returns the way to undo it, and turning your mod off undoes them all.

A menu's way out (Back, Let it go, Stop, the answer that lets an event
pass) only takes new words: a change that would hide it, grey it or give it
another run is listed under your mod as refused, and the rest of the change
holds. When two mods change one option, the later loaded wins each part,
and either one taking it off or greying it does. Changes that would leave a
menu with nothing to pick hold back (their new words stay), and are listed
under your mod.

To find an option's id, open the menu in the game and read the card's
choices in the console: `wayward.get('pendingEvent').choices.map(c => c.id)`.

```js
// Her talk menu: "Compliment her" in your words, and not on the first day.
api.changeOption('wayward.talk', 'compliment', {
  label: 'Say something kind',
  available: (state) => state.day > 1 ? null : 'You hardly know her yet',
})
// The scene's menu: one of the game's moves is yours to run, and one is gone.
api.changeOption('wayward.scene', 'talk_dirty', {
  run: (state, ctx) => ({ logText: 'You tell her, low, what she does to you.' }),
})
api.removeOption('wayward.scene', 'go_faster')
```

## Your own scenes: situations

`api.addSituation({ id, initialStepId, steps })` adds a scene of several
steps, shown as the game's situations are: a card with choices, each choice
one Undo step. Each step has `text` (a string, or a function of the state)
and `choices`; no choices means the step is the end, written to the log.
A choice's `run(state)` hands back an outcome (below) and `next`, the step
that follows; no `next` ends it. A choice with no `run` ends it.

Start it with an outcome's `startSituation: '<id>'` (from an action, an
event choice, a tick, `wayward.apply`), or give it a `trigger(state)`: then
it may start by itself, as the game's do (on the taproom floor, with him in
her room, now and then, at most once in `cooldownDays`, unset 1). Give it a
`weight(state)` too, its chance each minute the trigger holds (0 to 1), and
it comes that often instead of now and then: read the state to make it
likelier on a busy night or rarer once it has played. It starts
only with him in her room, and never over another event, situation or
scene. Mark a step that speaks to him `needsWitness: true`: it is never
shown without him. A `run` that throws, or whose outcome the game refuses,
counts as an error and keeps the step up. Turn your mod off while one is up,
and the card shows one **Go on**, which ends it with no effect.

`addSituation` returns the way to take the situation away, so a scene you
edit can be put back under the same id without a reload. Taken away while
it is up, it ends as for a mod turned off: one **Go on**.

Its words are shown as written: nothing fills a name in braces, so `{name}`
is refused (read names from the state in a `text` function). Words the
game's own writing avoids ("for the first time", "a beat", "a shiver ran")
are noted on the Modules screen, not refused.

```js
api.addSituation({
  id: 'yourmod.song', initialStepId: 'ask',
  steps: {
    ask: { text: 'A traveller asks if she sings.', choices: [
      { id: 'yes', label: 'Let her sing', run: () => ({ reputationChange: 2, next: 'after' }) },
      { id: 'no', label: 'Not tonight', run: () => ({ logText: 'You shake your head.' }) },
    ] },
    after: { text: 'The room claps.', choices: [] },
  },
})
api.addVerb({
  id: 'yourmod.ask_song', label: 'Ask for a song', minutes: 1, gate: 'touch_affection',
  run: () => ({ startSituation: 'yourmod.song' }),
})
```

## Her lines: adding to what she says

`api.addLines(pool, lines)` adds lines to one of her pools of lines, by its
name. They are said wherever the game says that pool's lines, picked among
the game's own, while your mod is on. The game's lines are never changed or
taken out.

| Pool | When she says it |
| --- | --- |
| `knock.atTheDoor` | At night he knocks at her door, and she is not close to him |
| `knock.letInDay` | By day he knocks, and she lets him in |
| `knock.letInNight` | At night she lets him in |
| `knock.letInSecret` | At night she lets him in, with something between them to keep quiet |
| `bed.stayYes` | He asks to stay the night with her, and she says yes |
| `bed.justSleep` | She lets him stay, to sleep |
| `bed.stayNo` | She says no to his staying |
| `smallTalk.<subject>` | Her small talk on one subject, such as `smallTalk.weather.wet.good` |
| `herAnswer.<family>.no` | She says no to his advance: `words`, `kiss`, `hands`, `her_hand`, `sex` or `clothes` |
| `herAnswer.<family>.offended` | The same, angry |
| `dayAnswer.said.<crowd>.<tone>` | He asks about her day, and she runs the tavern: the night's crowd (`closed`, `none`, `few`, `steady`, `busy`, `rough`) in her mood (`good`, `even`, `low`) |
| `dayAnswer.saidGuest.<tone>` | The same, from a woman who does not run the tavern |
| `dayAnswer.opener.<tone>` | What she does before she answers: "{w} smiles." |
| `dayTelling.<subject>` | One thing she tells when she is glad to talk about her day: `spill.one`, `spill.many`, `tips.some`, `tips.good`, `market.bought`, `market.nothing`, `outing.women`, `outing.kin`, `outing.clothier`, `outing.healer`, `weather.fair`, `weather.grey`, `weather.wet`, `weather.snow` |
| `dayTelling.frame` | The sentence around it all, with `{w}` and `{said}` |

The knock and bed pools take lines by register, what he is to her:
`professional`, `familial`, `companionable`, `affectionate` (and `lover`,
`acquaintance`, `in_law` where the pool has them). Add only to the registers
the pool already writes; another register's lines stand in for the rest. A
line may use `{w}` (her name), `{p}` (the man) and `{role}` (what he is to
her: "husband"). Small talk takes a plain list, only on a subject the game
already has lines for, with `{w}` and that subject's own names: weather
`{season}`, house `{rentIn}`, outing `{when}` `{teller}` `{himName}`, market
`{when}` `{bought}`, family `{kin}`.

Her answers take lines by register, then by how close the two of them are:
`{ familial: { close: [...], distant: [...] } }`; either band may be left
out. Only `{w}`, and a line may open with it: after a lead that named her,
the game turns it into "She". Her no is to the act, never to how he asked:
the same lines answer a dare that puts that act to him, so no "you asked"
and no "dare".

Her day takes a plain list too. The game has one line for each crowd and
mood, so your lines and the game's take turns. Most of them are said inside
her quote marks: give no quote marks of your own. Names: `{crowd}` and
`{take}` in `dayAnswer.said` (the game puts "A full house" and " Good
money." there), `{w}` in the opener, `{spills}`, `{tips}` and `{bought}` in
the telling subjects of those names, and `{w}` plus `{said}` in the frame,
which must have `{said}`. A woman who does not run the tavern says
`saidGuest`, the opener, the frame and the market, outing and weather
subjects too, so those lines have nothing of her job in them: no serving,
customers, the floor, tips or takings.

Two rules the game cannot check for you. A line must be true with the two
of them alone in the house: no "someone will hear us". And a weather or
house line must be true when she is only visiting: nothing that takes her
for the woman who keeps the house (the mopping, the fire, the step).

```js
api.addLines('knock.letInDay', {
  familial: ['{w} opens the door with flour on her hands. "Come in."'],
  affectionate: ['{w} opens the door and pulls you in by the sleeve.'],
})
api.addLines('smallTalk.weather.wet.good', ['"{season} rain," {w} says. "The garden wanted it."'])
api.addLines('herAnswer.kiss.no', {
  companionable: { close: ['{w} turns her cheek to you and laughs. "Nice try."'] },
})
```

A pool there is not, a name the game does not fill, or a register the pool
does not write is refused with a warning on the Modules screen.

### What the patrons are seen doing

While the player waits, he sees what the men at the tables are doing. Add
to those lines by what is true of the man, `patronIdle.<situation>`, or by
who he is, `patronIdle.persona.<tag>`. A line is said only when that is so,
after the game's own:

| Pool | Said when |
|---|---|
| `patronIdle.drunk` | he is drunk |
| `patronIdle.tipsy` | he is tipsy, not yet drunk |
| `patronIdle.oneCupLong` | he has sat an hour and a half over one cup |
| `patronIdle.manyCups` | he is on his fifth cup or more |
| `patronIdle.lowPurse` | his purse is near empty |
| `patronIdle.wantsMore` | he wants another |
| `patronIdle.watchesHer` | he is watching her: a man, not drunk, with her on the floor. One line of the pool, picked by his name |
| `patronIdle.persona.<tag>` | he is that kind of man (`ex_soldier`, `traveling_bard`, ...): any time he is in the room |

A line names him with `{n}`, and may use `{w}` (her name) and his pronouns
(`{they}`, `{their}`, `{them}`, and capitalised). The pronouns follow a
woman patron.

```js
api.addLines('patronIdle.wantsMore', ['{n} rattles {their} empty cup at {w}.'])
api.addLines('patronIdle.persona.ex_soldier', ['{n} polishes {their} belt buckle with a thumb.'])
```

## Her nature: currents of your own

A current is something in her nature she does not know about yet: it
makes some asks harder or easier for her, and the player finds it out in
play. `api.addLatent` adds one on the same terms as the game's own:

```js
api.addLatent({
  id: 'yourmod.restless',
  label: 'Restless', hint: "can't sit still for long",
  what: 'She wants things to happen. A kiss comes easier; a quiet evening in does not.',
  categoryShift: { kiss_real: -6, touch_affection: 3 },
  weight: 0.1,
})
```

`categoryShift` makes a gate harder (+) or easier (-) for her, -12 to 12,
as every current's is. It never moves a rung below the one before it.
`weight` is her chance of it at a new game, up to 0.35 (the game's
likeliest roll for one of its own). Yours are dealt after the game's own,
and when she has more than three, yours go first. With your mod off it does
nothing, and a woman who has it keeps it for when the mod is back. The card
shows `label` and `hint` once the player has found it out (an outcome's
`revealLatentTrait: 'yourmod.restless'`). The game's other kinds of current
(one that changes how she starts, how fast she changes, or her answer
itself) are not offered.

The player finds a current out from her thoughts. Give yours some with
`latentTell.<current>.<fact>`: a thought comes to her only while the
current is hers and the fact holds, and when one comes the current shows on
her card. You can add tells to the game's currents too.

| Fact | When |
|---|---|
| `onTheFloor` | at work with two or more men about |
| `boldDress` | in a bold dress |
| `warm` | aroused |
| `morningDressed` | dressing bold, of a morning |
| `afterHisHands` | after a man has had his hands on her; `{p}` is his name |

```js
api.addLatent({ id: 'yourmod.restless', label: 'Restless', hint: "can't sit still for long" })
api.addLines('latentTell.yourmod.restless.onTheFloor', [
  '{w} wipes the same table twice and looks at the door.',
])
```

A line may use `{w}`, her name. The game's louder thoughts come first.

## A woman of your own for a new game

`api.addArchetype` puts a woman on the new-game picker, after the game's
own. She is cut on one of the game's women (`base`): her face, her pictures
and how fate leans for her are that woman's. What you give is who she is:
her name, her tagline and paragraph, where her nature starts, her likely
currents and where she sits on the "What is she like?" rows.

```js
api.addArchetype({
  id: 'yourmod.wren',
  name: 'Wren',
  base: 'elena_farmgirl',
  tagline: "A drover's widow who married again too soon.",
  backstory: 'Wren buried one husband and took another within the year.',
  startingTraits: { openness: { min: 30, max: 50 } },
  raising: -0.5,
  attributeBias: { wit: 8 },
  likely: ['latent_voyeur'],
  personality: { heart: 40 },
})
```

Her numbers stay inside the span the game's women have: a range or a lean
past it is brought back to its edge, and an attribute none of them lean on
is refused. Her likely currents are the game's or your own from
`addLatent`. A row in `personality` takes only what the row offers; the
player can still change it before the game starts. Give `taglineNotWife`
and `backstoryNotWife` for when she is started as not his wife.

She is offered only while your mod is on. A game begun with her keeps her
whole in its save, so it plays on with your mod off.

## Her clothes: outfits of your own

`api.addOutfit` adds a dress, cut on one of the game's own outfits (`base`, an
id in `wayward.table('outfits')` not starting `visit_`, `pk_` or `md_`). How it comes off, what it shows, what men see
in it, and whether it is sleep or bath wear are all the base's; its name,
price and pictures are yours. It returns the outfit's id in play: use that
one in outcomes.

Its pieces are the base's unless you name your own in `garments`, 1 to 8 of
the game's garment ids (`wayward.table('garments')`, one dress at most):
`['crop_blouse', 'trousers', 'smallclothes']` is a blouse and trousers.
Then what comes off and what a line calls it are those pieces. `trousers`
and `shorts` have no hem, so play never lifts them and no picture of them
is drawn with the skirt lifted; they only come off. A garment the game does
not know refuses the outfit.

```js
const red = api.addOutfit({
  id: 'yourmod.red_dress', name: 'the red dress', description: 'Red wool, cut low at the neck.',
  base: 'serving_dress', imageTags: 'red dress, low neckline, long skirt', price: 55, boldnessScore: 45,
})
api.addButton({
  id: 'gift', label: 'Give her the red dress', slot: 'her-card',
  shown: state => !!red && !state.ownedOutfits.includes(red),
  onClick() { wayward.apply({ giveOutfit: red, logText: 'You hand her a parcel tied with string.' }) },
})
```

Priced, it is on the clothier's rail with the game's dresses, for him to buy
and for her when she shops. `giveOutfit` hangs it in her wardrobe, not yet
worn, as a bought dress is; `outfitChange` puts it on. Its pictures are
drawn from `imageTags` (and `halves`, what she has on with the skirt or the
top off; the base's when left out). Words the picture model reads as
something else are refused: a hair colour on a dress colours her hair.

With your mod off she wears its base, and it stays hers: the save keeps
what each is cut on. Turn your mod back on and it is hers again. A garment
of your own (a new way for clothes to come off) is not in the api yet.

## Outcomes: how a mod changes the game

`run` returns an **outcome**, a plain object the game applies by its own
rules. Common fields:

| Field | What it does |
|---|---|
| `logText` | the line written to the log |
| `wifeStatDeltas` | changes to her stats: `{ mood: 3, energy: -5 }` |
| `goldChange` | gold put in her hand (+), a tip or a gift, split as the game's tips are (her share to her purse, the rest to the till), or spent from the till (-) |
| `tillGold` | gold into the till whole (+), takings, a fee, a debt paid back, none of it hers; or out of the till (-). With `sourcePatronId`, the id of a man in the tavern (`state.customers`), it comes out of his purse, never more than he has |
| `startScene` | a scene that starts with him, on this act (the game's or a mod's that is on): `'kissing'`, `'handjob'`, ... |
| `startScenePlace` | with `startScene`, where his hand is for a touch: `hand`, `arm`, `shoulder`, `face`, `waist`, `thigh`, `belly`, `backside`, `breasts` |
| `startSceneFinish` | with `startScene`, the finish she agreed to: `cum_on_face`, `cum_in_mouth` |
| `outfitChange`, `exposureChange`, `scene` | her dress, what she has off, the picture shown for the moment |
| `giveOutfit` | an outfit hung in her wardrobe, hers and not yet worn, as a bought dress is (one of yours from `api.addOutfit`, or the game's) |
| `saved` | your mod's own part of the game, replaced (`null` clears it; see "Keeping things") |
| `debtChange` | gold off the debt (-) or onto it (+), whole. Down, as a payment brings it down: never below 0, and cleared, his visit is off. Up, as a deferred bill puts it up: at four weeks' rent he is owed a visit |

Every outcome, from an action, a choice, an option or `wayward.apply`, is
applied the way the game applies its own: the numbers, then the line, then
the scene and her clothes. The scene starts with the woman it is about.
An outcome that is not plain data, that would break the game's rules, or
whose scene cannot start (an act no module that is on has, one already
going on) is refused whole and nothing changes, and the Modules screen
says why under your mod.

## Adding a gate

A gate is a kind of yes she can be asked for. The game has its own; a mod
adds more:

```js
api.addGate({
  id: 'yourmod.feet', difficulty: 40, willingnessType: 'sex', hardBoundary: false,
  tastes: ['submission'], words: 'her feet on him',
})
```

Her answer through it weighs the reasons like any other gate: `difficulty`
is its bar, `tastes` the kind of act her tastes weigh, `words` how she names
it. An act or action can then use `gate: 'yourmod.feet'`. The game's own
gates are added the same way, by the built-in **Sex** module, with every
field given.

Not yet everything: a few of the game's finer per-gate tables (her refusal
lines, how a dare asks it) do not know a mod's gate and give it their
default case. They are being moved onto the gate one at a time.

| Field | What it is | Left out |
|---|---|---|
| `difficulty` | the bar her yes must clear, 0 to 100 (a kiss 20, a handjob 38, sex 42) | the hardest of the game's gates of its kind |
| `willingnessType` | `'touch'` or `'sex'`: which of her natures seeds it | `'sex'` |
| `hardBoundary` | asked far below her bar, it offends rather than gets a plain no. It also keeps her husband from warming her into it over time and from pressing her toward it; set it `false` if he should be able to | `true` |
| `fromAStranger` | its bar from a man she barely knows, where that is higher (a kiss: 8, from a stranger 28) | its difficulty |
| `tastes` | her tastes it weighs, any of: `romantic`, `oral`, `vaginal`, `anal`, `breast`, `exhibition`, `group`, `prostitution`, `drinking`, `taboo`, `money`, `submission` (she does it to him, or yields), `domination`. Another word is left out, and the Modules screen says so | none |
| `words` | what she thinks is wanted of her with other men, in a few words | the id |
| `maritalWords` | the same when her husband asks it himself ("her feet on you") | `words` |
| `facts` | `{ tier, axes }`: the tier the town's customs judge it at (`talk`, `dress`, `affection`, `courting`, `kiss`, `words`, `touch`, `shown`, `intimate_touch`, `topless`, `manual`, `oral`, `sex`, `nude`) and how far it goes on each line, 0 to 3: `shown`, `touched` (his hands on her), `handled` (hers on him), `mouth`, `inside`. Firsts compare per line: her first time ever with a stranger is a brake when an act goes further on a line than she has. A line you leave out is 0. | as sex with him inside her (tier `sex`, touched 3, handled 2, inside 2) |
| `finality` | how far it goes as a betrayal of her husband when another man asks, 0 to 1 (a hand over her clothes 0.08, a handjob 0.28, sex 0.8, anal 1): her loyalty weighs it, and the first time she crosses that line with another man is the big step (your acts with this gate count as crossing it) | a sex gate as sex (0.8); a touch gate as the most final touch |
| `after` | the gate just below it on her ladder (`'oral_giving'` sits after `'manual_giving'`): for a hard boundary, its bar stays a little above that one's for her, whatever her nature | none |
| `familiarFrom` | act ids (the game's or a mod's) that count as her having done it before: what she has done is easier to say yes to again. Your own acts with this gate count already | your acts with this gate |
| `energy` | what it costs her body, 0 to 40 (a handjob 10, oral 12, sex 20, rough or anal 24): she tires, and once she is spent she wants it less | the most of the game's gates of its facts' tier (oral 12, manual 10, kisses and touch 0); for tier `sex`, or no facts, sex's 20 |
| `resentment` | how much of her resentment of her husband stands in front of it when he asks, 0 to 1 (a hand over her dress 0.5, on her breasts 0.75, a kiss or sex 1) | 1 |
| `standard` | the openness she must allow herself to do it, 0 to 100, in the same points as the game's acts (a look 20, a real kiss 30, a handjob 55, sex 75): past it, her sense of what a woman should do walls the ask | the top of its kind among the game's gates: touch 40, sex 75 |
| `proper` | a marriage or a lover makes it proper, so her standard does not hold it against her husband or a man she is with | false: her standard holds it whoever asks |
| `kissWeight` | how much it weighs with her sister's husband where that is more than its `finality`, 0 to 1 (a chaste kiss 0.2, a real one 0.35) | the game's at its facts' tier: 0.35 for `kiss`, 0.2 for `courting`, otherwise 0 |
| `house` | where it sits on the house's two ceilings, `{ show: 0..3, touch: 0..4 }`, so the house can post it | never on the house's terms |
| `actionKey` | the action whose memory, how it went for her before, tilts her answer: one of the game's (`kiss`, `grope_tits`, `ask_handjob`, ...) or your own `yourmod.name` | none |
| `marriageWall` | the marriage's unspoken "don't" on it before he says a word, 0 to 45 (the wall is twice it: the game's sex 45, oral, hands and undressing 30, a real kiss 15). Turned on in a game already going, it starts where the game's act it took its wall from stands (with no game act at its tier, at its own wall); his "go on" reaches it as it reaches that act, and his "go on" to it says what that act's says | the game's highest at its facts' tier (sex 45; oral, manual, intimate_touch, shown, topless, nude 30; kiss, touch 15; talk, dress, affection, courting, words none); no facts, 45 |
| `seen` | being seen, each optional: `weight`, how much a watching room weighs on her, 0 to 3.2 (a hug 0.25, a real kiss 0.55, his hands over her dress 0.85, her undergarments shown 1, a hand on her bare breast 2.7, a handjob 3.2; 1.6 and over is treated as explicit). It pairs with `difficulty`: a lower difficulty needs a heavier weight to sit at the same public bar (the game's hand acts 3.2 at difficulty 35 to 38, sex 2 at 42); `band`, the town's view (`fine`, `improper`, `indecent`, `obscene`); `displayOnly`, only being looked at (an exhibitionist needs no warming to it, a room is not shocked as if he touched her, it is not a man tonight); `beforeFamily`, a couple does it in front of her family without anyone minding (the game's: a kiss on the cheek) | `weight` and `band`: the game's highest at its facts' tier (`band`: talk, dress, affection fine; words, courting, kiss, touch, shown improper; intimate_touch, topless indecent; manual, oral, sex, nude obscene); no facts, sex's (2.4, obscene). Milder than the game's act at its tier? Set them. `displayOnly`: read from `facts`, true when only `shown` is above 0. `beforeFamily`: false |
| `servesHer` | him doing it to her, for her (his hand on her, his fingers, his mouth): a man who leans to dominate her holds back from it. Facts can't tell who an act is for; say false if it isn't for her (a spanking, rough handling) | read from `facts`: `touched` 3 and `handled` 0 |
| `lines` | her words for it, each optional: `incredulous`, her no to her husband or lover when he asks far past anything she has done (`{w}`, her name); `notHere`, her no to him where people can see (`{w}`); `notHereKind`, which of her not-here lines to other men it takes (`touch`, `her_hand`, `on_her`, `mouth`, `sex`, `words`); `whatIf: { another, him }`, his "What if …?" about it, both halves (`another` holds `{man}`), offered in the what-if talk after the game's acts. A wrong line is dropped with a warning; the gate keeps the rest | her generic line; `notHereKind` by its facts' tier (`sex` is sex, `words` and `shown` are words, the rest touch); no what-if |
| `dare` | `{ ask, openness, confidence }`, for a dare through it: `ask` is what it asks of her (`show`, `touch`, `sex`, `words`, `company`, `alone`; through a sex gate not `company` or `alone`); `openness` and `confidence` are the most a yes may grow them to, 0 to 80 (the game's loosest, a dare in public, is 80) | `ask`: `sex` for a sex gate, else `touch`. `openness`: the game's lowest for the same ask (show 30, touch 25, sex 50, words 50, company 25; alone, the gate's difficulty). `confidence`: the openness cap |

A field left out takes the cautious end: a gate that forgets its bar is as
hard as the game's hardest, not the easiest thing in the game.

## Adding an act

`api.addAct(act)` adds an act to the sex scenes: its name, its `gate`
(required), how it feels, what it leads to and its picture tags. It is
offered while your mod is on: in the scene menu, as her own next act, and as
an ask. The game's own acts come the same way, from the built-in **Sex**
module. An act cannot replace one of the game's: an act with the id of one
of the game's acts is refused, and the Modules screen says so under your mod.
To change how one of the game's acts goes, use `beforeAction` or a reason.

```js
setup(api) {
  api.addAct({
    id: 'yourmod.slow_handjob', gate: 'manual_giving', rung: 'handjob_patron', name: 'Slow handjob', posture: 'any',
    description: 'Her hand on him, taking her time', category: 'manual',
    intensity: 3, minWillingness: 30, eagerWillingness: 50,
    requiresPrivacy: true, requiresNudity: 'partial',
    pleasureRate: { actor: 6, elena: 4 }, stimulation: 0,
    duration: { min: 6, max: 14 }, canFinishWith: ['cum_on_hands'], focus: 'him',
    canEscalateTo: ['blowjob'], canDeescalateTo: [],
    escalatesFrom: ['handjob', 'intimate'],
    imageTagVariants: { pov: ['handjob, pov'], voyeur: ['handjob, two people'] },
    bares: [], aftermathTags: [],
    playerAvailable: true, patronAvailable: true, elenaReceiving: false,
  })
}
```

- `posture` is how her body is held for it: `lying`, `sitting`, `standing`,
  `kneeling`, `bent_over`, or `any` (a hand, a kiss or a touch that fits
  any of them). The scene's lines and pictures follow it.
- `rung` places it on a man's steps with her: `bold_touch`, `groping`,
  `intimate`, `handjob_patron`, `blowjob_patron`, `rubbing_patron` or
  `sex_patron`.
- `escalatesFrom` names what leads to it: acts (`handjob`) or a man's steps
  (`intimate`). A patron at one of them may ask for it.
- `works` says what it does to her body: soreness per full act by part
  (`vaginal: 28` is ordinary sex, `oral: 22` a blowjob).
- `needs` says what each of the two must have: `{ actor: ['cock'], elena: ['pussy'] }`.
- `pace` names its own keep going, faster and slower buttons, each a
  `{ label, description }`.
- `imageTagVariants.pov` is how its picture is drawn, one line per take.
- `finalityTier` (`0` a touch, `1` hands, `2` a mouth, `3` him inside her)
  sets only the line a man other than her husband having her do it counts
  as crossed, when the gate's `finality` would put it on the wrong one (the
  game's anal fingering goes through the anal gate but counts as `2`). Her
  answer still goes through the gate. Left out, the gate's line.
- `narration` is what the scene says: `{ start: 'You slow down.', ongoing: 'Her hand moves slowly.' }`.
  Without it the scene says "You move to <name>." and then your `description`.

### Tuning one of the game's acts

`api.tuneAct(id, change)` changes one of the game's own acts while your mod
is on. Switch the mod off and the game's values are back. You can change:

- its words: `name`, `description`, `narration` (`{ start, ongoing }`; the
  only token is `{place}`, where his hand is), and `pace` labels (any of
  `keep_going`, `go_faster`, `go_slower`, each `{ label, description }`);
- its feel: `pleasureRate` (`{ actor, elena }`), `stimulation` (0..1) and
  `duration` (`{ min, max }` in minutes). Each is held to between half and
  double the game's own value.

How good an act feels to her can warm her toward more. Whether she says yes
is still her gate, which a tune never touches, and neither are the act's
gate, posture, needs or place on her ladder. One mod per field per act: if
another mod already tunes that field, yours is refused and listed on the
Modules screen, even while that mod is off. A field is whole: a mod tuning
`pleasureRate.actor` holds `pleasureRate`, `elena` too. Your own acts you
change where you add them.

```js
api.tuneAct('kissing', {
  narration: { start: 'You kiss her, slow.', ongoing: 'She melts against you.' },
  duration: { min: 2, max: 8 },
})
```

### Tuning one of the game's rolls

`api.tuneRoll(name, fn)` changes the chance of one of the game's named
rolls. `fn(chance, ctx, state)` gets the game's chance, what the roll is
about and the game (frozen), and gives back the chance to use, 0 to 1.
Several mods chain in load order, each given the one before;
`{ before, after }` as a third argument moves yours.

| `name` | The roll | `ctx` |
|---|---|---|
| `doseNoticeChance` | a cup slipped to her: does she feel it for what it was | `targetId`, `cup` |
| `nightEventRoll` | each minute, each man in the house: does he start something with her | `customerId`, `drinking` |
| `wayward.collector.comes` | each morning a debt is owed and no visit is set: does the collector come tonight (the game's is 1 or 0; see "The collector") | `debt`, `weeklyRent`, `daysSinceLast` |
| `wayward.collector.interest` | the loan's weekly interest rate, 0.05 (a rate, not a chance) | `debt` |
| `wayward.her-word.tells` | she decides what to say about a secret: her readiness to tell (see "Her word") | `score`, `confessAt`, `partialAt`, `audience`, `severity`, `shame`, `unprompted` |
| `wayward.her-word.asks-not-alone` | after each moment, before she has asked: does she ask him not to leave her alone with the men (the game's is 1 or 0; see "Her word") | `hurts`, `askAfter` |
| `wayward.house.renter_stays` | each morning a lodger's booking runs out: does he ask for the room another night (see "The house") | `renter`, `nights` |
| `wayward.house.sight` | can you see what happens in a room from where you are (the game's is 1 or 0, not drawn: 0.5 or more is seen; see "The house") | `from`, `room` |
| `<module id>.<name>` | a roll another module declared (see "A module's own API") | that module's to say |

```js
// A house with a poor name: the men start less.
api.tuneRoll('nightEventRoll', (chance, ctx, state) =>
  state.tavernReputation.service < 30 ? chance * 0.7 : chance)
```

There is no hook over every roll. Ask for a named roll you need.

## Dares: pushing her further

The game's dares are the built-in module "Dares", and its API adds yours:
`api.use('wayward.dares')` (`DaresApi`). `add(dare)` adds a push to the
"Push her further" menu, in the shape of the game's own (`ModDare` in
`wayward.d.ts`). Her answer goes
through her gate like the game's dares, and she says your lines:

```js
setup(api) {
  const dares = /** @type {import('./wayward').DaresApi} */ (api.use('wayward.dares'))
  dares.add({
    id: 'yourmod.hum', tier: 'flirty', group: 'with_herself',
    label: 'Hum for the room', description: 'A tune, low, leaning on the bar.',
    phases: ['service', 'last_call'], requires: ['bar'],
    acceptanceCategory: 'visual_modest', pushBonus: 0, visibility: 'public',
    text: dares.text({
      eager: { said: '{w} grins.', act: 'She leans on the bar and hums, low, and two tables go quiet.' },
      reluctant: { said: '{w} sighs.', act: 'She hums a bar of something, eyes down.' },
      refuse: `{w} shakes her head. "I'm not a minstrel."`,
      angry: '{w} stares at you. "In front of all of them? No."',
    }),
    consequenceEager: state => state,
    consequenceReluctant: state => state,
  })
}
```

- `group` is the menu it is on: `with_herself` (on her own), `with_someone`
  (toward a man in the room, `requiresPatron`), `with_you`. Those three
  only.
- `acceptanceCategory` is the gate her answer goes through: the game's or
  one a mod added. `ask` (`show`, `touch`, `sex`, `words`, `company`,
  `alone`) is what he asks, for the answer of a woman who is not his lover;
  left out, the gate's (its `dare.ask`). Through a sex gate a dare never
  asks `company` or `alone`: those spare a woman who works for him her
  grudge at a reluctant yes, and such a dare is refused.
- `text` is made by `dares.text`, the game's way: her lover says the
  whole line; a woman who is not his lover answers as what he is to her,
  then does the `act`. `{w}` is her name.
- `phases`, `requires` (what the room has), `wearing` and `bare` (her
  `top`, `skirt`, `panties`), `pretextId` (one of the game's), the numbers
  and the lines are checked when it is added; a dare that is wrong is
  refused, and the Modules screen says why under your mod.
- `needs` is what it takes of her, the way a talk topic's does: `job`
  (she runs the tavern: her shift, the bar, the patrons), `home` (she
  lives in the house) or `us` (there is a two of them: the woman of the
  house, or one who is his). A visiting relative has none, so a dare that
  has her wipe the bar or carry a man his ale is not offered to her: say
  `job` if your lines have her working. A `with_someone` dare needs an
  `us` besides: his say on her with other men is not a guest's. One that
  sends her up to a man's room (`requiresDiscreetRenter`) needs what "Tell
  her to go up to his room" needs in her moment with a man: an `us`, or
  her close enough to him that his word counts.
- `consequenceEager` and `consequenceReluctant` take the game and the man,
  and return the game: where she goes, who she is with. Her answer already
  moves her mood and her trust; for more of her stats, traits or feelings,
  an action's `run` (above) goes through the game's checks, and a
  consequence does not.
- `thenScene` (`{ act, place?, finish? }`) leads her yes into a scene with
  him, as his own asks do. The act goes through the dare's
  `acceptanceCategory`, the gate she said yes to; only a dare with him
  (`with_herself`, `with_you`) has one, and none starts over a scene
  already going on.
- `family` folds dares into one menu entry: `dares.addFamily({ id:
  'yourmod.songs', label, description, prompt })`, then name it in each.
- `dares.replace(id, dare)` swaps a game's dare, or another mod's, for
  yours, with the rules of replacing content below.
- Turned off, your dares leave the menu, and one still waiting in a save
  ends quietly.

## Paid offers: what a man puts coin on the bar for

The game's offers (a peek, a dance, a kiss, an hour upstairs) are the
built-in "Paid offers" module, and its API, `api.use('wayward.paid-offers')`
(`PaidOffersApi`), adds yours: `add(offer)`. A man picks
it the way he picks the game's, and her answer, the coin and the cooldown go
through the same path.

A mod's offer is a brief act, done where they stand:

- `acceptanceCategory` is her gate for it, a touch gate (a look, a kiss, a
  hand). A sex gate needs a scene and a room, so it is refused.
- `narrationCategory` borrows the game's lines: `visual_brief`, `show`,
  `performance`, `kiss` or `touch`. Or give your own `narration` by outcome
  (`offer`, `eager`, `hesitant`, `refuse`, `offended`), with `{w}` (her
  name), `{p}` (his), `{gold}` and `{refusal}`.
- Its rank is set for you: the highest of the game's brief offers no harder
  than its gate, so taking yours never wipes the smaller ones for him. An
  offer whose gate or worth follows her (the dance) does not count.
- `worth` (what it is worth to a man, before his means) is held to what
  those offers are worth at most. Left out, that most.
- `actAffinityBumps` (what it teaches her on a yes) names her tastes
  (`exhibition`, `romantic`, `submission`, ...), each held to 0.1.
- `weight` is how often a man reaches for it beside the game's offers
  (theirs run 2 to 8): 0 to 4, 1 when left out.
- `looksAt`, for a look, is the gate of what he would see, so a man is not
  offered a look at what she already shows that much.

```js
const offers = /** @type {import('./wayward').PaidOffersApi} */ (api.use('wayward.paid-offers'))
offers.add({
  id: 'yourmod.hold_hands', label: 'Hold his hand',
  acceptanceCategory: 'touch_affection', narrationCategory: 'touch',
  actAffinityBumps: { romantic: 0.05 },
  narration: { offer: ['{p} lays {gold}g on the table and holds out his hand.'] },
})
```

`offers.replace(id, change)` changes another module's offer, the game's
included: its `label`, its `narration`, and its `worth` where the offer has a
fixed one. A game offer's worth is held to half and double; another mod's, to
the bar it was placed under. The first mod to change an offer keeps it, and
another is refused and listed. Your own offers you change where you add them.
The house's price list, the dance and the table game's wagers read the
changed offer, so the price she is told is the price men pay. The collector
values her favours against the debt from the game's own table, whatever a
mod changes here.

### Calls that are going

Eight calls of the core named one module's parts. They still work in this
dev build, and each prints a warning in the console once; they go after it.
Each module's API does the same, through the same checks:

| Going | Use |
|---|---|
| `api.addDare` | `api.addOption` on her dare list (`wayward.talk.dare.with_you`, `.with_herself`, `.with_someone`), or `api.use('wayward.dares').add` |
| `api.replaceDare` | `api.changeOption` on her dare list, by the dare's id, or `api.use('wayward.dares').replace` |
| `api.addDareFamily`, `dareText` | `api.use('wayward.dares')`: `addFamily`, `text` |
| `api.addOffer`, `replaceOffer` | `api.use('wayward.paid-offers')`: `add`, `replace` |
| `api.gameReason`, `gameReasonIds` | `api.use('wayward.her-reasons')`: `reason`, `ids` |

## A module's own API

The core api has only verbs every module uses: `tuneRoll`, `addLines`,
`on`, `addChoice` and the rest. What belongs to one part of the game (the
collector, say) is that module's own, under its id. It declares names
the core verbs take, and it publishes an API of its own for what only it
does. Your mod asks for that API with `api.use('<module id>')` and
lists the module in `requires`, so it is set up first. You reach a
module only through its API, never its insides.

Your own mod can do the same:

| Call | Declares | Others reach it with |
|---|---|---|
| `api.declareRoll(name, about)` | a roll others may tune; returns your roll, `(chance, ctx, state) => chance` | `tuneRoll('<your id>.<name>', fn)` |
| `api.declarePool(name, { fills })` | a pool of your lines, with the names they may use; returns your picker, `(state, line, fill) => line`, which draws no random number | `addLines('<your id>.<name>', lines)` |
| `api.declareEvent(name, detect)` | an event: `detect(before, after)` gives back the events between two states, a list | `on('<your id>.<name>', fn)` |
| `api.declareList(name, { label, own, problem })` | a list others add to, or take your own entries (`own`) out of; returns it (`add`, `replace`, `live`, `byId`, `out`, `call`) | the `add` and `replace` you offer in your API |
| `api.publish(caller => ({ ... }))` | your API: made once for each mod that asks, with who asks (`caller`), so what it adds is theirs | `api.use('<your id>')` |

```js
// A bell over the door: other mods may tune how often it rings, add its
// words, hear it, and add tunes of their own to its list.
const ring = api.declareRoll('rings', 'Each minute a man comes in: does the bell ring?')
const words = api.declarePool('words', { fills: ['n'] })
api.declareEvent('rang', (before, after) => after.day > before.day ? [{ day: after.day }] : [])
/** @typedef {{ id: string, notes: string }} Tune */
const tunes = /** @type {import('./wayward').ModList<Tune>} */ (api.declareList('tunes', {
  label: 'Bell tunes', problem: t => (t && typeof t === 'object' && 'notes' in t ? null : 'give notes, text'),
}))
api.publish(caller => ({ addTune: (/** @type {Tune} */ tune) => tunes.add(caller, tune) }))
```

## Her word

What she tells him and asks of him is the game's module `wayward.her-word`.
Its API is `api.use('wayward.her-word')` (`HerWordApi`); list
`'wayward.her-word'` in your mod's `requires`.

- **Whether she tells**: `api.tuneRoll('wayward.her-word.tells', fn)`. Each
  time she decides what to say about a secret (to him, or to a man who asks),
  the chance is her readiness to tell, 0 to 1: at `confessAt` (0.55) or more
  she tells it all, at `partialAt` (0.32) or more part of it, below that she
  denies it. The game's is her score over 100 (`score`), from her honesty, who
  is asking, how heavy it is (`severity`, 0 to 1), her `shame` (0 to 100), a
  line he drew, and drink. `unprompted`: nobody asked.
- **How well a lie holds**: `lieCover(state, { answer, severity, shame?, characterId? })`
  on its API, 0 to 100, for `answer` `deny` or `partial` (half the story is
  easier to hold). Whoever hears it matches his wit against it.
- **How she confesses**: `confessionManner(state)`: `raw`, `practised`,
  `braced`, `routine` or `unashamed`, from her confessions before and how he
  took them.
- **"Don't leave me alone out there"**: `api.tuneRoll('wayward.her-word.asks-not-alone', fn)`.
  After each moment, before she has asked, the chance she asks him when he is
  next back. The game's is 1 once `hurts` (the nights in the last week he was
  out and a man did what she did not want) reaches `askAfter` (2), else 0. She
  never asks with no such night to name.

```js
// She cannot keep a secret from him.
api.tuneRoll('wayward.her-word.tells', (chance, ctx) => ctx.audience === 'player' ? Math.max(chance, 0.55) : chance)
```

## The collector

He comes for the debt, puts one arrangement on the table at a time, and
goes. He is the game's module `wayward.collector`. Through it, a mod can
change when he comes, what the loan costs, what he asks for, how the
player can answer him, and his words. His API is
`api.use('wayward.collector')`; list `'wayward.collector'` in your mod's
`requires`.

- **When he comes**: `api.tuneRoll('wayward.collector.comes', fn)`. The game's
  chance is 1 when the debt is at least four weeks' rent and his week is up
  (`daysSinceLast` 7 or more, or `null` before his first visit), else 0.
  Give back 1 or 0 for a sure answer, or a chance between. With nothing
  owed he never comes.
- **What the loan costs**: `api.tuneRoll('wayward.collector.interest', fn)`,
  the weekly rate (0.05). The same rate is the week's interest, the part of
  a payment he counts only as keeping pace, and what carrying his parcel forgives.
- **What he asks for**: `addDemand(demand)` on his API. He weighs it with
  his own and puts on the table the one that pulls hardest tonight; the
  player takes it or pushes back. `pull(state, ctx)` says how hard
  (`ctx`: `debt`, `weeklyRent`, `favor` and `familiarity`, each 0 to 1).
  His own run about 0.3 (empty the till), 0.4 to 1.1 (the parcel), 0.45 to
  0.85 (sign on with the crew) and 0 to 1.6 (her company, as he grows
  familiar). Give back `null` and it is not on the table tonight. `line` is
  his words, `label` the player's button. `take(state)` returns the outcome
  of taking it: his visit ends first, as his own arrangements end it, then
  your outcome, with `debtChange` for what comes off.
- **Her, asked for**: a demand with `withHer: true` is on the table only
  when his own "company" could be: a room free, she awake, and him familiar
  with her. A stranger never asks. Taken, the player sends her as with
  "company": in the room every ask is hers to answer, as any man's, and
  what she gives comes off the debt at the game's price for it. Once the
  player has pushed back on her, or he has turned her down, he does not ask
  for her again that visit.
- **Taking his own out**: `replaceDemand(kind, demand)` on his API takes
  out one of his (`grace`, `errand`, `crew`, `company`), and puts yours in,
  or nothing (`null`). The first mod to take one out keeps it.
- **Answering him**: `api.addChoice('wayward.collector.visit', choice)` (see
  "Answering the game's events"). Shown before "Throw him out".
- **The debt itself**: any outcome's `debtChange` (see "Outcomes").
- **Hearing him**: `api.on('wayward.collector.visit', fn)`: `change` is
  `came` (`found`: `him`, `her` or `nobody`), `demanded` (`demand`: one of
  his, or a mod's id) or `left` (`cleared`: what came off the debt
  meanwhile); `owing` is the debt after.
- **His words**: `api.addLines` on `wayward.collector.demand.<grace|errand|crew|company>`
  (`{w}` her name, `{n}` his), `wayward.collector.menace.<cold|tired|hard>` (the edge
  in his opening as stalling wears his patience: once or twice, three or
  four times, five or more; `{n}`), and `wayward.collector.leaves.<finished|stopped|nothing>`
  (how he goes after an evening with her; `{n}`, and `{out}`: "walks out" or
  "lets himself out before you're back"). The game's line is one of the
  pool. What came off the debt is always said after, in the game's words.
- **Knowing him**: `isHim(state, ref)` on his API is true for him,
  whatever name he has given, so a reason can single him out by its
  `ask.asker`.

```js
// A harder man: he comes every week the debt is owed, and he wants the cask.
const collector = /** @type {import('./wayward').CollectorApi} */ (api.use('wayward.collector'))
api.tuneRoll('wayward.collector.comes', (chance, /** @type {import('./wayward').CollectorComesContext} */ ctx) =>
  ctx.daysSinceLast === null || ctx.daysSinceLast >= 7 ? 1 : chance)
collector.addDemand({
  id: 'yourmod.cask', label: 'Give him the best cask',
  line: state => `He taps the barrel by the door. "That one. ${state.economy.debt}g is a lot of ale."`,
  pull: (state, ctx) => (state.supplies.beer > 20 ? 0.5 + ctx.debt / 2000 : null),
  take: () => ({ logText: 'He rolls the cask out into the street.', debtChange: -40, playerStatDeltas: { mood: -2 } }),
})
api.addLines('wayward.collector.menace.hard', ['{n} sets a nail on the bar and says nothing.'])
```

## The house

The men in the taproom, the bath and the rooms, as the game's module
`wayward.house`. Its API is `api.use('wayward.house')`; list
`'wayward.house'` in your mod's `requires`. Reads change nothing; each call
gives back the game, changed or the same object when it cannot be done, for
`wayward.edit` to keep.

- **A man's chance to flirt with her**: `flirtChance(state, customerId)`, 0
  to 1, this minute, as the night's roll has it: he notices her, the room
  picks him among the men who do, he keeps his seat (he may go over to her,
  sit with another man or leave instead), and his table turns up a flirt. 0
  for a man not in her room.
- **What a bath service is still worth to him**: `bathRepeat(state,
  customerId, serviceId)`, 0 to 1: the same service for the same man soon
  after is worth less, and a night away restores it.
- **Forgetting her repeats**: `clearBathRepeats(state, customerId,
  serviceId?)`, one service or all of his.
- **Bringing a regular back**: `bringBack(state, name)` for a man in
  `state.patronRecords`: he comes into the taproom as he would on his own,
  with his arrival line. Only while the house is open and he is not already in.
- **Whether a lodger stays on**: `api.tuneRoll('wayward.house.renter_stays', fn)`.
- **What you can see**: `api.tuneRoll('wayward.house.sight', fn)`, per room
  or per pair: `ctx.from` is where you are, `ctx.room` where it happens.
  Asleep you see nothing, whatever it says.

```js
const house = /** @type {import('./wayward').HouseApi} */ (api.use('wayward.house'))
// Bram comes back tonight, his baths fresh again.
api.addButton({
  id: 'bram', label: 'Send for Bram', slot: 'her-card',
  onClick() { wayward.edit(s => house.clearBathRepeats(house.bringBack(s, 'Bram Cole'), 'customer-12')) },
})
// You see the cellar from the taproom.
api.tuneRoll('wayward.house.sight', (chance, ctx) => ctx.from === 'taproom' && ctx.room === 'cellar' ? 1 : chance)
```

## Her people: family and visits

`api.addContent(part)` adds to who a backstory puts in her life and to what
happens when she visits them, in the same shapes the game's own **Her
people** module uses (`ModContent` in `wayward.d.ts`):

```js
setup(api) {
  api.addContent({
    familyVisitEvents: [{
      id: 'yourmod.old_song',
      when: { warmthBand: ['warm', 'devoted'] },   // {} for anyone
      text: '{name} hums the song she sang to her as a girl.',
      choices: [
        { id: 'sing', label: 'Sing along', description: 'She knows the words.', logText: '{name} laughs and sings louder.',
          moodDelta: { sign: 1, magnitude: 'small' } },
      ],
    }],
  })
}
```

- `familyVisitEvents` are added after the game's. `{name}` is the person,
  `{word}` what she calls them.
- `households`, `householdStrictness`, `friends`, `siblings` and
  `homeByAnswer` are keyed by backstory answer id. The game has an entry
  for each of its answers: to change one, replace it (below).
- Data only: no functions. The first module to add an entry keeps it: a
  moment, household or any entry with an id or answer the game or another
  mod already has is refused, and the Modules screen says so under your
  mod, naming whose it is.
- Turned off, your moments are no longer drawn, and one of them on screen
  ends quietly. People your households already made stay in her life.

## The world: dials, presets and customs

The same call adds to the world the tavern stands in, in the shapes of the
game's own **World** module:

```js
setup(api) {
  api.addContent({
    worldDials: [{ id: 'yourmod.rain', label: 'Rain', ordinary: 0.5, low: 'dry', high: 'wet' }],
    worldPresets: [{ id: 'yourmod.monsoon', label: 'Monsoon', dials: { 'yourmod.rain': 1, vice: 0.6 } }],
    worldShifts: { openness: [['world:yourmod.rain', 5]] },
  })
}
```

- A dial shows on the World screen after the game's, Ordinary in the
  middle. Its steps read "Very dry, Dry, Ordinary, Wet, Very wet"; give
  `steps` (five names, low to high) when one of those would be wrong, as
  the game's Women patrons dial does with "None" at its low end. Anything reads it as `world:<id>`: -1 at `low`, 0 at Ordinary, 1
  at `high`.
- A preset sets dials by id, each 0 to 1; one it leaves out is Ordinary.
- `worldShifts` add to the game's: weight on what a man walks in wanting
  (`intent`), how he goes about it (`tacticStyle`) and his `openness`, each
  a list of `[source, span]`. A negative span pulls the other way. Your
  terms go beside the game's: you can add to a roll, not remove the game's
  own terms from it.
- A preset may set any module's dials, the game's included.
- `customs` (`base`, 0 to 1, and what is fine in public) are the game's:
  replace a field to change it.
- Turned off, your dials read Ordinary but the player's settings for them
  are kept, so turning your mod back on brings them back. A preset of yours
  the player picked shows as "Your own" meanwhile.

## Replacing the game's entries

`api.replaceContent(section, id, entry)` swaps one whole entry another
module added for yours, on purpose:

```js
setup(api) {
  api.replaceContent('worldDials', 'vice', { id: 'vice', label: 'Sin', ordinary: 0.5, low: 'chaste', high: 'sinful' })
  api.replaceContent('customs', 'base', 0.6)
  api.replaceContent('worldShifts', 'intent.interested/world:vice', 0)
}
```

- The `id` is the entry's id (a moment, dial or preset, and your entry
  keeps it), its backstory answer (a household and the like), a custom's
  field (`base`, `inPublic`), or one roll shift term: its entry
  (`intent.<entry>`, `tacticStyle.<entry>` or `openness`), a slash and its
  source. Give the term its new span; 0 takes it away: above, vice no
  longer brings in more men who want her. Other terms on that entry stay,
  the game's and other mods'.
- A whole shift entry (`'tacticStyle.lap_grabber'`, a list of terms) swaps
  every term the module that added it has there; the Modules screen names
  each one, and a term the game adds there later is swapped too. Name the
  term when you mean one.
- The entry is swapped where it was: a replaced dial keeps its place on the
  World screen, and the player's setting for it is kept.
- Only an entry a module that loaded before yours added: the game's are
  always there; another mod's, list it in `requires`. Not your own (change
  it where you add it).
- The first mod to replace an entry has it. A second is refused, and the
  Modules screen lists it under that mod with whose entry it was and who
  replaces it. It stays refused while the first is only switched off: to
  use the second, remove the first. The screen lists what your mod replaces.
- Turned off, the original is back. Who has an entry is settled when the
  mods load: one held by a mod the player turned off still keeps yours out,
  so turning a mod off or on never changes which one wins.

### Replacing a whole part of another mod

A mod can name a part of itself, so a mod built on top of it can replace that
part whole:

```js
api.feature('flirt', f => {
  f.addReason({ id: 'yourmod.flirty', name: 'Flirty', apply(score) { score.points('flirty', 5) } })
})
```

What the feature adds belongs to `<your mod's id>.<name>` (here
`yourmod.flirt`). Its ids may start with your mod's id. It is listed under
your mod, on only while your mod is, with a switch of its own.

A mod that stands in for it lists it in `replaces`:

```js
(window.__WAYWARD_MODS__ ||= []).push({
  id: 'someone.better-flirt', name: 'Better flirt', replaces: ['yourmod.flirt'],
  setup(api) { /* its own flirt */ },
})
```

While the replacing mod is on, the part it replaces is off, as if the player
had switched it off, and the rest of the original mod is untouched. Turned
off, the part is back. `replaces` can name a whole mod too. The replacing
mod loads after what it replaces. A mod cannot replace a module the game
cannot run without, its own parts, or a mod that already replaces it. The
Modules screen shows "replaced by" on the part and "Stands in for" on the
mod that replaces it.

## Bodies and pronouns

Everyone has a body (`cock`, `pussy`, `breasts`, or your own part such as
`yourmod.tail`) and pronouns, and the two are separate. By default the
player and the patrons are men, the women of the house are women. A body
rule changes anyone's:

```js
setup(api) {
  api.addBodyRule({
    id: 'yourmod.ilse', name: 'Ilse is a woman',
    bodyOf(state, who, standard) {
      if (who.kind === 'patron' && who.name === 'Ilse') {
        return { parts: ['pussy', 'breasts'], pronouns: api.pronouns.she }
      }
      return undefined   // leave everyone else as they are
    },
  })
}
```

Return `parts`, `pronouns` or both. `api.pronouns` has `he`, `she` and
`they`. The first rule, in load order, that answers for someone wins. An act
is offered only to two people whose bodies have what it `needs`.

## People

The game names people the same way everywhere:

| Shape | Who |
|---|---|
| `{kind:'player'}` | the player |
| `{kind:'character', id}` | a woman of the house |
| `{kind:'patron', name}` | a man at the tavern |
| `{kind:'person', id}` | one of her family or friends |

## Listening to the game: events

`api.on(type, fn)` hears what happened after each thing the player does. It
returns a function that stops listening.

```js
setup(api) {
  api.on('scene', e => {
    if (e.change === 'start' && e.with.kind === 'patron') console.log(`${e.with.name}: ${e.act}`)
  })
}
```

| `type` | Fields | When |
|---|---|---|
| `answer` | `who`, `asker`, `gate`, `outcome` (`eager`, `hesitant`, `refuse`, `offended`), `score`, `threshold`, `walls` (what weighed against her yes as walls: `{ label, points, reason? }`, most first), `inTheWay?` (on a no, the one that, lifted, would have cleared the bar: `resentment`, `standard`, `the_room`) | someone was asked something and answered: the men's asks, and the player's through a mod's action. Not yet the game's own buttons on her card |
| `line` | `text`, `slot`, `seen` (false when the player was not there), `tone?`, `category?`; the moment it was written in: `herRoom`, `hisRoom`, `outfit` (what she had on), `scenes` (as the `scene` events name them) | a line was written to the log |
| `scene` | `change` (`start`, `act`, `end`), `who`, `with`, `act` | a scene began, moved to another act, or ended |
| `phase` | `from`, `to` | the part of the day changed |
| `day` | `day` | a new day began |
| `time` | `from`, `to` (`{day, slot}`), `minutes` | the clock moved |
| `reputation` | `field` (`service`, `notoriety`, `renown`, `shelfWord`, `tradeWord`, `richWord`), `from`, `to` (0 to 100) | one of the tavern's names in town moved |
| `character` | `change` (`arrived`, `left`), `who` | a woman came into the house (one of her circle visiting) or left it |
| `visit` | `change` (`arrived`, `left`), `who`, `of`, `kin`, `label` | one of a woman's people came to the house or went home: `of` is the woman whose people they are, `kin` the bare word (`sister`, `father`, `friend`), `label` the words the screen shows (`her father`) |
| `wayward.collector.visit`, and any `<module id>.<name>` another module declared | that module's (the collector's: see "The collector") | as that module says |

`'*'` hears them all. These shapes change only with `wayward.version`
(now 2). The game state itself can change between versions.

`walls` and `inTheWay` are for reading why she said no. Their labels are
plain words and may change; a mod cannot use them to push past a wall.

## Before an action: changing or stopping a click

`api.beforeAction(fn)` runs inside each thing the player does, before it
happens. `fn(action, ctx)` gets the action (`{ type: 'wait', minutes: 5 }`;
REFERENCE.md lists every type) and `ctx`: `state`, a frozen copy of the
game, and `who`, the woman the action is about (any woman of the house, not
only the main one; null when it is about no one). It answers with one of:

- nothing: the action runs as it is;
- another action: that one runs instead;
- `{ refuse: 'why' }`: it does not run. The player reads
  "*Your mod's name* (a mod) stopped that: why" in the log.

```js
setup(api) {
  // No drinking on the job: a wait of more than an hour is cut to an hour.
  api.beforeAction(a => a.type === 'wait' && (a.minutes ?? 0) > 60 ? { ...a, minutes: 60 } : undefined)
}
```

- It answers at once. A promise is not waited for and counts as an error.
- Hooks run in the order mods load. `api.beforeAction(fn, { before: ['other.mod'] })`
  or `{ after: [...] }` moves yours; each sees the action as the ones
  before it left it.
  The same `{ before, after }` goes last on `api.addReason`, `api.onTick`
  and `api.onDelta`, and on `api.onImageRequest`'s options.
- What it changes with `wayward.set`, `edit` or `apply` is in the click's
  one Undo step: Undo takes back the click and your changes together.
- An action it hands back must be one the game knows, as plain data;
  anything else counts as an error and the action goes on as it was.
- A hook that throws counts toward its mod's 3 errors. Turning the mod off
  on the Modules screen always stops it, so a mod can never lock up play.
- It cannot call `wayward.act`, `undo` or `advanceTime` (they would run a
  click inside a click).

## After a click: scaling what it changed

`api.onDelta(fn)` runs after the game has run a click, before your events,
and in the same Undo step. `fn` gets the numbers the click changed, each
`{ who, field, from, to }`:

- for every woman it changed (`who` is her id): `mood`, `arousal`, `energy`,
  `trust`, `tabooWarming`, `annoyance`;
- for the tavern (`who: 'tavern'`): `service`, `notoriety`, `renown`.

It returns factors from 0 to 2, by field (`{ trust: 0.5 }`) or by woman and
field (`{ 'wife.trust': 0.5 }`). Each change becomes `from + (to - from) x
factor`, held to the number's range (0..100; service to what the house can
serve). A factor of 0 stops the change: that is how a mod freezes trust. Two
mods on one change multiply. A number the click did not change is not
listed, and nothing is made up.

It scales the click's net change after the fact. What happened inside the
click stands: a climax she reached, a line written when her trust crossed a
mark, a choice she made. The click's own lines still tell the unscaled
change: with `{ trust: 0 }` the log can say she trusts you a little more
while the change strip under her shows no trust change. Notoriety is her stakes (what the town whispers about
her): a factor of 0 there switches one of her brakes off.

Gold is not on the list. It moves paired with a debt or a price, and the log
has already named the sum; add or take gold through an outcome. Neither is
the town's word (`shelfWord`, `tradeWord`, `richWord`): the game writes
sayings from it.

```js
// Trust grows at half speed, and she never tires.
api.onDelta(changes => ({ trust: 0.5, energy: changes.some(c => c.field === 'energy' && c.to < c.from) ? 0 : 1 }))
```

## Every minute: `onTick`

`api.onTick(fn)` hears every minute that passes, inside a click too: a wait
of an hour is sixty calls. `fn(tick, state)` gets `{ slot, day, timeOfDay,
skipped }` and the state that minute ended with. `skipped` is true for the
minutes the clothier's walk and try-on skip ahead, where only the clock and
her own minute ran. It is read only, all the way down: a write throws while
you develop and is dropped in play. Change the game through an outcome or
`onDelta`. It runs sixty times an hour, so keep it light; the Modules
screen names a slow mod.

```js
let busiest = 0
api.onTick((tick, state) => {
  busiest = Math.max(busiest, state.customers.length)
})
```

To change the game in a minute, hand back an outcome (as an action's
`run` does). It is applied in that minute, before the next, so the next
minute (and her mind in it) reads it, and a wait of an hour plays as twelve
waits of five minutes do. It is checked as any outcome: one the game
refuses counts as an error. None is applied while an event waits for the
player. Anything but an object (a number from `t => n++`) means nothing.

```js
// A drip of coin each minute the tavern is open.
api.onTick((tick, state) => state.phase === 'service' ? { goldChange: 1 } : undefined)
```

## Changing pictures

`api.onImageRequest(fn)` sees each picture before it is drawn and returns
the parts to change:

```js
api.onImageRequest(req => ({ prompt: req.prompt + ', rain on the windows' }))

// One group of every picture of a kind:
api.onImageRequest(req => req.family === 'vaginal' && req.parts
  ? { parts: req.parts.map(p => p.label === 'Scene' ? { ...p, tags: p.tags + ', belly bulge' } : p) }
  : undefined)
```

| Field | Takes |
|---|---|
| `imageKey` | read only: what the picture is, and where it is kept |
| `job` | read only: what it is drawn for: `scene` (the picture on screen), `redraw` (the player marked it bad and asked again), `more` (another version, the **+** button), `ahead` (drawn before play reaches it), `portrait` (a patron's), `builder` (the wife builder's preview), `studio` (a batch from **Make pictures ahead of time**), `mod` (a mod's own picture, `addPicture`) |
| `scene` | read only, when known: what the picture shows as data (who, the act, the outfit, the room, ...) |
| `cast` | read only, on a scene's picture: who is in it, as `onPictureCast` is told. `him` is the man with her (`{ kind: 'player' }` in your own scene, a patron by `name` and `customerId` in her moment with him), `men` the others who joined. `scene.act` is the same for you and a patron; this tells them apart. A picture drawn again from its key alone (a batch in **Make pictures ahead of time**) has none |
| `family` | read only, when known: the kind of picture, for one rule over many acts: an act's family (`vaginal`, `oral_give`, `manual_give`, `tease`, ...), `look:<focus>` or `task:<task>` |
| `parts` | when the game built the prompt in groups: each group's `label` (`Quality`, `Subject`, `Gender`, `Scene`, `Group`, `Gaze`, `Outfit`, `Exposure`, `Mood`, `Room`, ...) and its `tags`. Hand them back changed and the game rebuilds the prompt from them its own way (repeats dropped); a `prompt` handed back with them wins. A filter that changes only `prompt` leaves the next filter no groups |
| `prompt` | text, not empty |
| `negativePrompt` | text |
| `width`, `height` | a whole number from 256 to 2048, a multiple of 8 |
| `steps` | a whole number from 1 to 150 |
| `cfg` | 0 to 30 |
| `loraStrength` | 0 to 2 |
| `checkpoint` | a `.safetensors` file under ComfyUI's `models/checkpoints` |
| `workflow` | `illustrious`, `z-image`, or the id of a workflow the player installed on the image server (below) |
| `seed` | a whole number from 0 to 4294967295: the same seed, prompt and settings draw the same picture, apart from small differences in the first picture after ComfyUI starts. Pictures drawn in play only; those made ahead roll their own |

A filter runs on every picture the game asks for, in play and in **Make
pictures ahead of time**. A value of the wrong kind is not used, and the
console says so once per field. A filter may return a promise; the picture waits up to 15 seconds for
it, or as long as the filter asks, up to 300:
`api.onImageRequest(fn, { waitSeconds: 90 })` for one that asks a language
model on the player's machine. One that takes longer counts as an error, like
one that throws, so a filter that never answers is switched off after three
pictures.

Filters run in load order, so a later one's change wins a field both set.
To have the last word whatever the order, name the mods to run after or
before, as with `beforeAction`: `api.onImageRequest(fn, { after:
['someone.lighting'] })`.

A picture already drawn is kept. Give your filter a version,
`api.onImageRequest(fn, { version: '2' })`, and change it when the filter
changes what it draws: with the image server running, a picture drawn
before (without the filter, or under an older version) is drawn again the
next time it is shown, and shows meanwhile. **Make pictures ahead of time**
does not redraw pictures already there. Without the image server, the
pictures there are shown as they are.

### Your words for an outfit, in every state of dress

Do not find an outfit by its words in the prompt. Fully dressed, the
`Outfit` group is the outfit's own words; once anything is moved (laces
open, a hem up, a top down) it is each garment's words instead, and a
filter that looked for the outfit's words stops finding them. Key on
`scene.outfit`, the outfit's id, and `scene.garments`, each garment still on
her (an outfit's garments are in `wayward.table('outfits')`). Words for
each garment, added while that garment is on, are in every picture of it:

```js
// The serving dress in green, however much of it is on her.
/** @type {Record<string, string>} */
const MINE = { laced_dress: 'green bodice dress, gold trim', chemise: 'cream chemise' }
/** @type {Record<string, string>} */
const NOT = { laced_dress: 'russet dress, brown dress', chemise: 'white chemise' }
const GAMES = /russet|ivory|white chemise/   // the game's words for its colours
api.onImageRequest(req => {
  const s = req.scene
  if (s?.outfit !== 'serving_dress' || !s.garments || !req.parts) return
  const on = Object.keys(s.garments).filter(id => MINE[id])   // only what is still on her
  if (!on.length) return
  return {
    parts: req.parts.map(p => p.label !== 'Outfit' ? p
      : { ...p, tags: [...on.map(id => MINE[id]), ...p.tags.split(', ').filter(t => !GAMES.test(t))].join(', ') }),
    negativePrompt: [req.negativePrompt, ...on.map(id => NOT[id])].join(', '),
  }
}, { version: '1' })
```

A garment's edges (`scene.garments.laced_dress`, e.g. `['neckDown']`) say
how it is moved, for words that differ when it is. With nothing on her,
`scene.outfit` is `naked`; down to her smallclothes, `panties_only`.
Those pictures are the same whichever outfit came off, so they carry no
outfit's words. An outfit of your own (`api.addOutfit`) has no
`scene.garments`: its `imageTags` are its pictures in every state (less the
words for what is covered), so put your words there.

### Her look, read only

`api.lookOf(state, ref)` (or `wayward.lookOf(ref)` for the game on screen)
gives someone's look as their pictures read it, fresh each time: `imageBase`
(the base appearance tags), `imageNegative`, `imageCheckpoint`,
`fingerprint` (changes whenever those three do), `look` (what anyone can see,
slot by slot), `sex` as drawn, and `age`. It reads the women of the game, a
patron (`{ kind: 'patron', name }`; a man's is his face's tags, with no
fingerprint) and the women of her people (`{ kind: 'person', id }`). It is frozen: a mod changes her look only
with a look rule (below). `imageBase` is her base, not a picture's prompt: a scene trims it,
and an act's picture may use a body-type one. The prompt actually sent is
the one `onImageRequest` sees. Undefined for anyone the game does not
draw: the player, and the men of her people.

```js
api.addVerb({
  id: 'yourmod.new_look', label: 'Tell her you like the new look', minutes: 1, gate: 'touch_affection',
  // Only once her look has changed since she last heard it.
  available: (state, her) => api.lookOf(state, { kind: 'character', id: her })?.fingerprint === api.saved.of(state) ? 'You said it already.' : null,
  run: (state, her) => ({ logText: 'She smiles and touches her hair.', saved: api.lookOf(state, { kind: 'character', id: her })?.fingerprint }),
})
```

### Changing her look: look rules

`api.addLookRule(fn, { version })` changes her look words where every
picture of her reads them, and `lookOf` with them. `fn` is given her
archetype (`archetypeId`, `name`, `shortname`) and its `imageBase` and
`imageNegative`, and hands back new words for either, or nothing. Her
`fingerprint` follows, and a scene's picture key carries the live rules and
their versions, so a scene drawn before the rule (or under another version)
is drawn again. Change `version` whenever the rule changes what it writes.
Her everyday portraits already drawn are kept; **Redraw** draws one with the
new words. Rules run in load order; one that throws or hands back what is
not text counts as an error and changes nothing. A rule changes the words
her pictures are drawn from, not her look slots (`lookOf(...).look`), which
is what people in the game see and remark on.

```js
api.addLookRule(look => look.archetypeId === 'elena' ? { imageBase: `${look.imageBase}, freckles` } : undefined, { version: '1' })
```

### Picture packs

Making a pack of pictures for a new woman (what it holds, how gaps fill in,
and how many to draw: 307 pictures make 90% of what play shows, about 35
minutes on a fast card) is in [PICTURE-PACKS.md](PICTURE-PACKS.md).

### Your own ComfyUI workflow

A mod never sends a workflow itself. The player installs it: a ComfyUI graph
saved in API format as `<id>.json` in the image server's workflows folder
(`--workflows`, `WAYWARD_WORKFLOWS`, or `workflowsDir` in
`wayward-imagegen.config.json`). Its text fields may hold `{{positive}}`,
`{{negative}}`, `{{seed}}`, `{{width}}`, `{{height}}`, `{{steps}}`, `{{cfg}}`,
`{{checkpoint}}` and `{{filename_prefix}}`, which the server fills. An id is
lower-case letters, digits, `.` and `-`, up to 64. Your filter names it:

```js
api.onImageRequest(req => req.job === 'redraw' ? { workflow: 'my-upscale' } : undefined)
```

`GET /api/workflows` on the image server lists the ones installed, and what
is wrong with one it cannot use. Editing the file draws its pictures again.
A batch from **Make pictures ahead of time** that names a workflow the player
has not installed is refused as a whole, so have them install it first.

Say what your mod does on a picture button, so the player knows which
workflow it runs: `api.labelPictureButton(job, label)`, up to 24 characters,
for `redraw` (thumbs down), `more` (**+**) or `scene` (the picture itself).
The label shows on the button's tooltip and in the picture's details (click
the picture) with your mod's name, e.g. "Another version: Upscale x2 (Your
mod)"; the picture's own label reads "Drawn with: ...". One mod per button:
the first to ask keeps it while it is on; another mod's is refused and listed
on the Modules screen (it does not stop that mod).
`undefined` takes yours off.

```js
api.labelPictureButton('more', 'Upscale x2')
api.onImageRequest(req => req.job === 'more' ? { workflow: 'my-upscale' } : undefined)
```
The ComfyUI the server draws with is the server's own setting (`--comfy-url`,
`COMFYUI_URL`, or `comfyUrl` in its config file), not a mod's: a page that
could point it anywhere would make it a relay to any host.

### Who is in a picture

The game finds a picture it drew before by its key, before any filter
sees the request, so two men in the same kind of scene share one picture.
To draw each man his own look, name who is in each picture:

```js
/** Each man's look your mod gives him, by name, with its version. @type {Record<string, string>} */
const looks = { Bram: 'red-beard-1' }
api.onPictureCast(cast => {
  // cast.her: { kind: 'character', id }
  // cast.him: the man with her, if any: { kind: 'player' } in his own scene,
  //   or { kind: 'patron', name, customerId } in her moment with a man
  // cast.men: the other men who joined; cast.state: the game (read only)
  if (cast.him?.kind !== 'patron') return
  return looks[cast.him.name]
})
```

Answer a short id (letters, digits, `.`, `_`, `-`, up to 32) or nothing.
The game puts the answers of every mod that is on into the picture's key,
so the picture is looked up, drawn and kept under that one key: two men
you name apart never share a picture, and a new id (his look edited) draws
him again with nothing deleted. A patron's `name` is how the game knows a
regular from one night to the next. Only a scene's picture has a man in it;
her everyday and look pictures are never cast. With no mod answering, every
key is as it was. It is asked each time a picture's key is made, so keep it
quick; one that throws or answers what is not an id counts as an error.

A cast picture is drawn fresh the first time each man is seen, and the
picture of a generic man is never shown in his place: a mod that casts many
men asks the image server for many pictures.

### A state of yours that changes her pictures

A state your mod keeps that shows on her, such as pregnancy, a tan or a
tattoo, needs pictures of its own: under her plain picture's key, a
pregnant take would be shown when she is not, and the other way round.
Declare it with `api.addPictureState`, and draw it in your image filter:

```js
api.addPictureState({
  id: 'yourmod.belly',
  tag: 'belly',                  // its name in the key: 1 to 8 of a-z and 0-9
  name: 'Pregnant',              // what the image studio shows
  values: ['showing', 'heavy'],  // 1 to 8, each 1 to 8 of a-z and 0-9
  kinds: ['scene', 'look'],      // the pictures it changes; all three when left out
  plan: true,                    // offer it in the studio's draw-ahead
  of(state, who) {
    const weeks = /** @type {{ weeks?: Record<string, number> } | undefined} */ (api.saved.of(state))?.weeks?.[who.id] ?? 0
    return weeks >= 30 ? 'heavy' : weeks >= 16 ? 'showing' : undefined
  },
})

api.onImageRequest(req => {
  const belly = req.scene?.modStates?.belly
  if (!belly) return undefined
  return { prompt: req.prompt + (belly === 'heavy' ? ', heavily pregnant, large belly' : ', pregnant, small belly') }
})
```

`of(state, who)` answers her value now, or nothing when it does not show
on her, and her plain pictures are used. It is asked each time one of her
pictures' keys is made, so keep it quick. A value you did not list counts
as an error. Her value goes into the picture's key as `ms-<tag>-<value>`,
so she is drawn and kept apart in each value, and her plain pictures are
never shown in its place: until hers is drawn, the plain one may stand in
while it draws. The request's `scene.modStates` has her value by tag. The
game's prompt does not know your state, so your filter adds its tags, as
above, for pictures drawn in play and ahead of time alike. A tag another
mod holds is refused. With your mod off, the key is her plain one again.

With `plan`, **Make pictures ahead of time** shows a box for your state
under her set, off until the player ticks it. Ticked, her whole set is
planned again in each value for the kinds you listed, the ones already
drawn left out. Two values double the set, so list only the kinds your
state changes.

### A picture of your own

`api.addPicture` asks the image server for a picture drawn from your own
words. A situation step's `picture`, or an outcome's, shows it in place of
hers:

```js
api.addPicture({
  id: 'yourmod.well',          // the name after your mod id: 1 to 8 of a-z and 0-9
  tag: 'wellmod',              // your pictures' name in the key: 1 to 8 of a-z and 0-9
  imageTags: 'old stone well, moonlight, fog, night, no humans',
  plan: true,                  // offer it in the studio's draw-ahead
})
api.addPicture({
  id: 'yourmod.water',
  tag: 'wellmod',
  imageTags: 'drawing water from a well, bucket, rope',
  withHer: true,               // her, as she is now, doing what your words say
})

api.addSituation({
  id: 'yourmod.night',
  initialStepId: 'well',
  steps: {
    well: { text: 'The old well, white with fog.', picture: 'yourmod.well', choices: [
      { id: 'drink', label: 'Draw some water', run: () => ({ logText: 'She hauls the bucket up.', picture: 'yourmod.water' }) },
    ] },
    // ...
  },
})
```

Without `withHer` your words are the whole picture, with the game's
quality words in front. With `withHer` she is drawn as in her everyday
pictures, her look, what she has on, the room and her states
(`addPictureState`), and your words take the place of what she is doing.
Such a picture is hers alone: it never stands in for her plain one.
`negativeImageTags` are words to draw away from, and `width` and `height`
(256 to 2048, a multiple of 8) its size.

A step's picture shows while the step is up; an outcome's until the
player's next action, and Undo takes it away with its step. Only a picture
a mod added can be shown, and only while that mod is on; otherwise she is
shown as usual. A picture is drawn the first time it is shown, where an
image server is up (nothing shows while it draws), then kept; change its
words and it is drawn again. Your image filters see it with the job `mod`.
With `plan`, **Make pictures ahead of time** has a box for it, off until
the player ticks it.

The game refuses words that make anyone in a picture a child, such as
`child`, `loli` or `young girl`, in a picture's words and in any prompt
a filter changes. A picture whose words have one is not added, or is not
drawn when a filter put it there, and a filter's change with one is
dropped for the game's own prompt. The console says which word. A picture
of yours without her is always drawn away from `child`, `loli`, `shota`
and `aged down`.

### Drawing a picture in play

`api.drawPicture` draws a picture from words your mod makes while the game
runs. It goes through the game: the image server the player set up, its
queue, the pictures already kept, and the same prompt gate as above.

```js
const drawing = api.drawPicture({
  prompt: 'masterpiece, best quality, stone throne, candlelight, no humans',
  negativePrompt: 'blurry',
  width: 832, height: 1216,    // 256 to 2048, a multiple of 8
  key: 'throne',               // 1 to 8 of a-z and 0-9
})
drawing.done.then(picture => {     // { url, key }, or null
  if (picture) api.showPicture({ url: picture.url })
})
```

- The image server keeps it under `picture.key`
  (`mod__mp-<your mod's tag>-throne__v-0`). Asked again with the same key,
  it is served, not drawn. `fresh: true` draws it again. Without a `key`, it
  is kept under a name made from its words.
- `steps`, `cfg`, `seed`, `checkpoint` and `workflow` take what
  `onImageRequest` takes.
- Other mods' image filters change it only with `filters: true`.
- Three of your mod's pictures are drawn at once. The rest wait their turn,
  in order, up to 64. `drawing.cancel()` takes one out of the line, or asks
  the server to drop it if it has not started.
- `done` gives `null` when there is no image server, the words are refused
  (the console says why), or it was cancelled.

`onPictureLookup` may answer `{ key }` with that key to serve it in place of
one of the game's pictures.

A picture you got elsewhere, from your own backend or a file, is kept the
same way with `api.keepPicture`, by its address (http(s) or a data:image):

```js
api.keepPicture('moment12', 'http://127.0.0.1:7860/out/moment-12.webp')
  .then(key => { if (key) api.showPicture({ key }) })   // key: mod__mp-<your tag>-moment12__v-0
```

Kept again under the same name, the new one replaces it. The address is
kept in the browser, so the picture is there after a reload while the
address still answers; a browser that keeps nothing for the site keeps it
for this session only, and the console says so.

### Showing a picture for a while

```js
const takeAway = api.showPicture({ url: 'https://example.com/moment.webp' }, { until: 'scene-end' })
api.showPicture({ key: 'mod__mp-wellmod-well__v-0' })   // a picture kept under a key
```

It shows in her picture box until the game shows another picture of her
(`until: 'next'`, the default), or until the scene that was up when you
showed it ends (`'scene-end'`; with no scene up, the same as `'next'`). What
the game's own key serves does not change. `takeAway()` ends it sooner. A
`url` is http(s) or a data:image.

### Answering the picture lookup

Before the game reads the pictures it has kept, `api.onPictureLookup(fn)`
may answer for it. `fn` gets `{ imageKey, job }` and answers `{ key }`,
another picture key the game reads (served when a picture is kept under
it; otherwise the lookup goes on as usual), `{ url }`, an http(s) address
or a `data:image` to show (never kept under the game's key), or nothing.
The first mod to answer has its say; one that answers what is neither
counts as an error. It is asked for the pictures the game looks up to show
or draw: a scene's, a redraw, more takes, those made ahead of time and the
studio's. The pictures in the story log and the portraits on the picker
show what is kept and are not asked.

```js
// Every take of a scene shows its first take, when it is kept.
api.onPictureLookup(req => req.imageKey.endsWith('__v-0') ? undefined : { key: req.imageKey.replace(/__v-\d+$/, '__v-0') })
```

## Keeping things: saved and storage

`api.saved` is your mod's own part of the game: what you keep there goes
into the save, its export and load, and is undone with the step it was made
in, like the game's own state. `get()` gives a copy of what you kept (nothing
at first); `set(value)` keeps plain data (what JSON holds), up to 64 KB;
`set(undefined)` clears it. Use it for anything that belongs to this game:
counts, who she has met, a quest's step.

```js
api.on('answer', () => {
  const n = /** @type {{ yes: number } | undefined} */ (api.saved.get()) ?? { yes: 0 }
  api.saved.set({ yes: n.yes + 1 })
})
```

Code the game runs while it takes a step (an action's or option's `run`,
a reason, a check) is given the state of that step: read your part with
`api.saved.of(state)`, and keep a new one by returning it in the outcome
as `saved`. It is kept in the same step, and in the game's simulations too.
`api.saved.set` there would be lost, so it throws.

When what you keep changes shape between versions of your mod, say so once
in setup: `api.saved.version(n, migrate)`. A save that kept your part under
an older version is read through `migrate(old, from)`: `get` and `of` hand
back what it returns, and the save holds the new shape once your mod next
keeps it. A part kept before you named any version counts as 1.

```js
// Version 1 kept a number; version 2 keeps { rubs, last }.
api.saved.version(2, (old, from) => from === 1 ? { rubs: /** @type {number} */ (old), last: 0 } : old)
```

```js
/** @param {import('./wayward').GameState} state */
const rubs = state => /** @type {number | undefined} */ (api.saved.of(state)) ?? 0
api.addVerb({
  id: 'yourmod.rub_back', label: 'Rub her back', minutes: 5, gate: 'touch_affection',
  available: state => rubs(state) >= 3 ? 'She has had enough for one game.' : null,
  run: (state, her, answer) => answer === 'yes' ? { logText: 'She leans into your hands.', saved: rubs(state) + 1 } : null,
})
```

The rest of the save is the game's, but your mod may have left something
there that needs fixing: a field an older version wrote, a person it added
who is gone. `api.onLoad(fn)` fixes the save itself as it loads (a slot, a
day's autosave, an import, Continue), after the player has said yes to its
modules. It is given an editable copy, `state`, and whether your mod was on
when the save was made (`madeWithIt`, `madeWithVersion`); change it, or
return a new one. The fix is checked as any change is: one that throws or
breaks the game's rules counts as an error and changes nothing. A load
starts a fresh Undo, so it is no step of its own.

```js
api.onLoad(save => {
  if (save.madeWithIt && save.madeWithVersion === '1.0.0') save.state.economy.gold += 10
})
```

`api.storage` keeps your mod's settings and notes in the browser, apart from
saves: `get(key)`, `set(key, value)`, `remove(key)`, `keys()`. Values are
plain data, up to 256 KB per mod. Nothing in it goes into a save, and it
outlives a new game: use it for the player's choices about your mod.

```js
const opts = /** @type {{ rain: boolean } | undefined} */ (api.storage.get('opts')) ?? { rain: true }
```

To share a live value with other mods (a function, a settings window, a
data source), `api.provide('<your mod's id>.<name>', value)`; another mod
reads it with `api.use(name)` when it needs it. `use` gives undefined while
the providing mod is off, or before it has provided the name, so a mod that
uses one lists the provider in `requires` (or `loadAfter`, when it can do
without). A name outside your mod's id is refused. Nothing shared is saved.

```js
api.provide('yourmod.moodWord', (/** @type {number} */ mood) => mood > 60 ? 'bright' : 'quiet')
// in another mod:
const moodWord = /** @type {((mood: number) => string) | undefined} */ (api.use('yourmod.moodWord'))
```

## Telling the player: notices

`api.notify(text, { tone })` tells the player something in the game's own
way, up to 200 characters. `info` (the default) and `good` are a line in
the story log, "Your mod: text", kept and undone with the click they came
in. `warn` shows at the top of the screen until dismissed: use it when the
player has to do something. A notice sent outside a click (a picture
finished, a panel's button) also shows at the top. One a click: a second is
dropped and counted as an error.

```js
api.on('day', e => api.notify(`Day ${e.day}: the ledger is balanced.`, { tone: 'good' }))
```

## Your own box on the screen: panels

```js
const gold = () => /** @type {number} */ (wayward.get('economy.gold'))
api.addPanel({
  id: 'cheats', title: 'Cheats',
  render(el) {
    el.innerHTML = '<div class="gold"></div><button>+100 gold</button>'
    el.querySelector('button')?.addEventListener('click', () => wayward.set('economy.gold', gold() + 100))
  },
  update(el) {
    const shown = el.querySelector('.gold')
    if (shown) shown.textContent = `Gold: ${gold()}`
  },
})
```

The panel sits at the foot of the actions column, on desktop and phone.
`render` fills it once; `update` runs after each change to the game. Read
small parts with `wayward.get` in `update`: `wayward.state` copies the whole
game every time.

`slot` puts it somewhere else: `'portrait'` under her picture, or
`'story-top'` above the story, where it is one line with your title that
opens your box on a click (`render` runs when it first opens). Panels in a
slot show in load order. There is no slot in the people list: it lists
people, and a box there would read as one.

### Buttons

`api.addButton({ id, label, slot, onClick, shown })` puts a button of your
own on one of the game's surfaces. The game draws it in that surface's own
style; you give the words and what a click does.

| `slot` | Where |
| --- | --- |
| `'her-card'` | the card a click on her opens: after its choices, before Back |
| `'scene-menu'` | the sex scene's choices, after the game's own |
| `'picture'` | a row under her picture |
| `'pause-menu'` | the menu, under the game's entries |
| `'line'` | beside a line of the log, as small words after its text: on hover, or a tap on the line's time; two, then More… |

```js
api.addButton({
  id: 'tip', label: 'Leave a tip', slot: 'pause-menu',
  onClick() { wayward.apply({ goldChange: -1, logText: 'You leave a coin on the bar.' }) },
  shown: state => state.economy.gold > 0,
})
```

At most three buttons show in a slot, in load order (two beside a log
line); the rest are under a **More…**. `shown(state)` says whether it shows now.

A `'line'` button is told its line: `onClick(line)` and `shown(state, line)`
get `{ text, slot, seen, tone?, category? }` and the moment the line was
written in, as the `line` event has it: `herRoom`, `hisRoom`, `outfit`,
`scenes`. So a click draws or keeps the moment the line tells of, not the
one the player is in now. A line from a save has no moment. `shown` is
asked for one line at a time, as the player points at it: keep it quick.

```js
api.addButton({
  id: 'remember', label: 'Remember', slot: 'line',
  shown: (state, line) => line?.seen === true,
  onClick(line) {
    if (!line) return
    const kept = /** @type {object[]} */ (api.storage.get('kept') ?? [])
    api.storage.set('kept', [...kept, { text: line.text, room: line.herRoom }])
  },
})
```
 A click that throws
counts as one of your mod's errors and shows the player nothing. There is
no button on the title screen: a broken mod must never stand between a
player and starting or loading a game.

To find a part of the game's screen, use these names. They stay the same
between versions, unlike the game's own markup:
`document.querySelector('[data-wayward="people"]')`.

| `data-wayward` | What it is |
|---|---|
| `pane-story`, `pane-house`, `pane-focus`, `pane-actions` | the four desktop columns |
| `story-log` | the log |
| `map` | the map of the house |
| `her-stats` | her stat strip |
| `attention` | what needs you |
| `people` | who is in the house, room by room |
| `portrait` | her picture |
| `actions` | the action list |
| `mod-panels` | the mods' panels, with `data-slot`; each has `data-wayward-mod` and `data-wayward-panel` |
| `mod-buttons` | the mods' buttons in one place, with `data-slot` |

## A page of your own

For more than a panel holds (a library, a settings page, a long list),
add a page: `api.addPage({ id, title, render(el), update?(el) })`. The game
draws it as a sheet titled "Your mod: title", over whatever is open, with
Close; Escape and Back close it, and the game's keys wait under it. Full
screen on a phone, centred on a wider screen. Fill `el` with HTML in
`render`, as a panel; `update` runs after each change to the game while it
is open.

It opens from the player's click: its "Open title" button in your mod's
details on the Modules screen (Close goes back there), or `api.openPage(id)`
from a click of your own (a button in your panel, a choice, an action).
Called any other time, `openPage` returns false and says why in the console:
a mod cannot open a page on its own. One page shows at a time.

```js
api.addPage({
  id: 'library', title: 'Model library',
  render(el) { el.innerHTML = '<p>Pick a model for redraws.</p>' },
})
api.addPanel({
  id: 'open', title: 'Library',
  render(el) {
    const b = document.createElement('button')
    b.textContent = 'Open the library'
    b.onclick = () => api.openPage('library')
    el.append(b)
  },
})
```

## Giving the characters something new to do

The characters choose what to do by its **facts**: what it is, how long it
takes, what it costs, who it is with. Describe your activity in facts and
the women, the men and the husband consider it next to everything else,
with no other code.

```js
api.addGate({ id: 'yourmod.dice.with-her', difficulty: 15, willingnessType: 'touch', hardBoundary: false, words: 'a round of dice with him' })
api.addOptionSource({
  id: 'yourmod.dice', actors: ['woman', 'patron'], cadence: 'checkpoint',
  options(state, actor, ctx) {
    if (ctx.chooser === 'tactic' || state.phase !== 'service') return []
    return [{
      key: 'dice',
      facts: { minutes: 20, coin: -1, ease: 1, eases: { company: 0.3 }, kind: 'dice' },
      run(state, actor, answer) {
        if (answer && !answer.yes) return { logText: 'She turns down a round of dice.' }
        return { logText: 'They play a round of dice.' }
      },
    }]
  },
})
```

- `actors`: who it is offered to: `woman`, `husband`, `player`, `patron`,
  `person` (default all).
- `cadence`: `minute` (asked every time they choose), `checkpoint` (when
  they weigh their own wants, the default) or `daily`.
- `ctx.chooser` is the moment: `her`, `husband`, `engage` (a man looking up
  from his cup), `tactic` (a man already at her), `person` or `daily`.
  `ctx.room` is where the actor is.

Every option needs a `key` and `facts`, and facts need `minutes`. The rest
say what it is, never what it is worth:

| Fact | What it says |
|---|---|
| `minutes` | how long it takes (required) |
| `coin` | gold spent (-) or gained (+) |
| `energy` | energy spent (-) or restored (+) |
| `ease` | 0 to 1: the share of its time that is rest or play |
| `eases` | the share of a want it satisfies, by want: `company`, `affection`, `esteem`, `desire`, `money`, `security`, `integrity`, ... from -1 to 1 |
| `fills` | needs filled, in points: `{ actor: { hunger: 30 } }` |
| `toward` | who it is done with or asked of (a person, above) |
| `with` | who else it puts the actor with |
| `gate` | the other person must agree, through this gate |
| `tone` | -1 cruel to +1 tender |
| `seen` | `private`, `semi_public` or `public` |
| `duty`, `urgency` | the chore it does (`floor`, `stock`, `clean`, ...) and how pressing, 0 to 1 |
| `place` | where it is done |
| `kind` | the same kind again soon is worth less |
| `onNo` | what happens instead when the gate says no |
| `deceives` | 0 to 1: how much of it is a lie |

With a `gate` toward a woman, her answer is asked first and handed to `run`
as `answer` (`{ yes, outcome }`). She remembers it.

### Plans: what an option needs first

An option may say what must be true before it (`requires`) and what it
makes true (`effects`), as conditions. One that cannot be taken yet passes
some of its worth to the options that would make it possible, so a
character who wants a round of dice goes to fetch them first. The game's
own conditions include `at` (a place) and `alone_with` (a person); add
your own with `api.addCondition`, named `<your mod's id>.<name>`:

```js
/** @param {import('./wayward').GameState} state */
const diceOut = state => /** @type {{ out?: boolean } | undefined} */ (api.saved.of(state))?.out === true
api.addCondition('yourmod.dice-out', {
  holds: state => diceOut(state),                // true now, for this actor
  meets: (effect, need) => effect.kind === need.kind, // an effect of this kind makes it true
})
api.addOptionSource({
  id: 'yourmod.dice-plan', actors: ['woman'],
  options: () => [
    { key: 'fetch', facts: { minutes: 5, kind: 'fetch', effects: [{ kind: 'yourmod.dice-out' }] },
      run: () => ({ logText: 'She fetches the dice from behind the bar.', saved: { out: true } }) },
    { key: 'play', facts: { minutes: 20, ease: 1, eases: { company: 0.3 }, kind: 'dice', requires: [{ kind: 'yourmod.dice-out' }] },
      run: () => ({ logText: 'She rolls.' }) },
  ],
})
```

A condition's checks run often: keep them quick, and read only the state
they are given. A check that throws is taken as unknown (it holds, and
meets nothing), with a warning. A requirement nothing on offer can meet
does not stop the option: it keeps its own worth.

## The `wayward` object

`wayward`, in the browser console or any script (`wayward.help()` prints this):

| | |
|---|---|
| `version` | the api version |
| `state`, `wife` | a copy of the whole game, of her |
| `get(path)` | a copy of one part: `"wife.attributes"`, `"economy.gold"` |
| `set(path, value)` | change one value; the path must exist and the value be of its kind |
| `edit(fn)` | change anything on a copy: `s => { s.wife.stats.mood = 50 }` |
| `remove(path)` | take one item out of a list: `"wife.feelings.1"` |
| `apply(outcome)` | a change by the game's own rules: `{ wifeStatDeltas: { mood: 5 } }` |
| `on(type, fn, {mod})` | hear events |
| `scenes` | the scenes going on now |
| `onImageRequest(fn, {mod})` | adjust a picture's request |
| `storage(modId)` | a mod's settings, apart from saves |
| `addPanel(panel, {mod})` | a panel of the mod's own |
| `random({mod})` | a number from 0 to 1 for your mod: the same after Undo and the same click (`api.random()` in `setup`) |
| `act(action)` | do what the player can do, as one click: `{ type: 'wait', minutes: 5 }` |
| `undo()` | take back the last step, as the Undo button does; false when there is none |
| `redo()` | put back what the last `wayward.undo()` took, as a new step; false when there is none or something happened since. The player's own Undo is not redone |
| `reroll()` | the player's last click again, from where it began, with fresh dice; false when a change came after it. Undo then goes back to before the click, its dice included |
| `advanceTime(minutes)` | let time pass by the game's own clock (the player's wait), 1 to 1440; it stops early when something needs him; returns the minutes that passed |
| `beforeAction(fn, {mod})` | as `api.beforeAction` |
| `fn(name)` | one of the game's functions by a name that stays (below) |
| `table(name)` | one of the game's tables by a name that stays, frozen (below) |

From a script outside `setup`, pass `{ mod: 'yourmod' }` (your mod's id) as the last
argument so the hook belongs to your mod.

## The game's own functions and tables

Some of the game's own functions and tables have a name the api keeps, so a
mod can use them instead of copying them out of the game file:

```js
api.onImageRequest(req => {
  const attrs = wayward.fn('effectiveAttributes')
  if (!attrs) return   // a version without it: this part of the mod sits out
  if (attrs(wayward.wife).composure < 30) return { prompt: req.prompt + ', flustered' }
})
```

| Name | What it is |
|---|---|
| `fn('effectiveAttributes')` | a person's attributes as they act now (what they wear and drink counted): the numbers her card and the game's checks use |
| `fn('opposedRoll')` | `(attacker, defender, { spread })`: an opposed roll of two 0 to 100 values, `{ attackerWins, margin }`. It rolls the game's own dice, so what comes after it in the save rolls on from there; `api.random()` is the roll that stays the same after Undo |
| `fn('opposedOdds')` | the same contest's chance, 0 to 1, without rolling |
| `fn('patronMayPursue')` | `(state, patron)`: whether the game lets this patron start, join or be drawn into a moment with her (false for a woman patron of the game's, who only drinks, talks and watches) |
| `table('outfits')` | her wardrobe: each outfit's id, name, description, picture words, garments |
| `table('garments')` | each garment by id: its noun, picture words, what it covers, layer, edges |
| `table('sceneVariants')` | each scene's picture lines, by the scene id a picture request's `scene.act` gives |
| `table('inBedVariants')` | the picture lines of a scene in his bed, which it draws from instead, by scene id |
| `table('taskLines')` | each task's picture words, by task id |
| `table('roomLines')` | each room's picture words, by room id (empty for a room dressed per picture) |

A name this version does not have gives `undefined`, so check it and turn
that one feature off. A call writes nothing to the game: it takes copies of
what you pass and hands back a frozen answer. A table is a frozen copy, the
same object every time. A name keeps its meaning. If what it takes or
answers has to change, it gets a new name, the old one stops answering, and
`REFERENCE.md` says so. `wayward.help()` lists the names. `wayward.d.ts`
types each one (`WaywardFns`, `WaywardTables`). If you need another name,
ask for it.

## What keeps the game safe

- A hook gets a frozen copy of the game. Changing it changes nothing.
- A mod changes the game only through `wayward.set`, `edit`, `apply` or an
  outcome. Each is checked. A change a save could not hold, that breaks the
  game's rules, or that the game has no meaning for (an unknown `phase` or
  `currentTask`, the clock moved back before today began, a customer's
  `patience` below 0 or above his `maxPatience`, a sex scene's card left
  up with no scene behind it) is refused whole,
  with the reason. A kept change is one step Undo takes back. A change your
  `wayward.on` handler makes as it hears an event rides in the step that
  raised it, so one Undo takes back the player's action and your answer to
  it. Only the handler's synchronous part counts: a change made after an
  `await` is a step of its own. A `set` to the value already there changes
  nothing and is no step. To hold a value where it is, set it as you hear
  the clock move (`wayward.on('time', ...)`), so it rides in the player's step:
  set from a timer, each change is a step of its own, and Undo takes your
  timer's change back before the player's, which your timer then makes
  again. A change made outside an event (after an `await`, from a timer or
  a panel) may join the step just taken: `wayward.edit(fn, { join: true })`,
  `wayward.apply(outcome, { join: true })`. One Undo then takes back both.
- A hook that throws, or whose promise fails, is counted: a reason, an
  action, a body rule, an event handler, a filter, a panel. After 3 errors
  its mod's hooks stop for the session and the Modules screen says so. The
  game goes on.
- Everything your mod runs is timed, click by click: reasons, hooks, body
  rules, panels, option sources, conditions, actions, and the frozen copy
  each is handed. A mod that takes over 50 ms on 3 of the last 20 clicks is
  named once, at the top of the screen, with its time per click; the
  Modules screen shows every mod's time. Nothing is turned off for being
  slow: the player decides. `wayward.profile()` lists every module's time,
  slowest first; `wayward.profile(true)` times the game's own modules too,
  and the game's own parts (`system:answers`, `system:options`,
  `system:minute`), so you can see what your mod costs beside them.
- `wayward.mods()` lists every installed module as the Modules screen does:
  whether it is on, its version, what it adds and hooks, and its errors
  (`error` if it did not load, `hookError` if its hooks threw, `warnings`
  for what it was refused). Its `conflicts` name the modules it clashed
  with over one thing (an id, an entry, a replacement, an act's field), on
  both sides: `kept` when it loaded first and has it, otherwise its ask was
  refused. The Modules screen lists them as Clashes. A copy: changing it
  changes nothing.
- A change made with `set`, `edit` or `apply` raises the events it causes (a
  line, the clock moving), as the game's own actions do. One made while a
  hook is hearing an event raises none, so hooks cannot set each other off.
- Opened from a file (`file://`), every copy of the game in Chrome shares
  one browser storage: mods added on the Modules screen, on/off choices, mod
  storage and saves. A second copy of the game in another folder sees them
  too. Mods in a `mods` folder belong to that folder.
- Use `api.random()` (or `wayward.random({ mod })`) for your own dice. It is
  seeded from the game's, so Undo and the same click give your mod the same
  numbers. `Math.random` is the game's own seeded dice: rolled inside a
  reason or a rule, it changes what the game rolls next.
- `act`, `undo` and `advanceTime` are for a panel's button or a timer, not
  for inside a hook.
- Her answer is changed only by reasons. A `beforeAction` can change or stop
  what the player does, never what she answers.
- A bug report lists every mod that was on.

## Saves remember your mod

Each save keeps its own set of mods: it records the mods that were on when
it was made (their id, name and version), and loading it turns those on and
the others off. A new game starts from the set last played.

Loading a save where one of its mods is missing or failed to load, the game
names them, with any whose version changed since, and asks before loading:
the player can try anyway, but what your mod added (its acts, its people's
moments, what it kept in `api.saved`) is not there, and unexpected things
may happen. Keep your mod's `id` the same across versions so its saves
still find it.

## What stays working between versions

The api (`api.*` in `setup` and the `wayward` object) and the events are
what we keep working from one version to the next. When one has to change
in a way that breaks a mod, `wayward.version` goes up and `REFERENCE.md`
says what changed.

Everything else is the game's own and can change in any build: the save
state's fields, the action types, the game's own functions (apart from the
named ones above) and its page.
`REFERENCE.md` lists the actions and the state's fields as they are today,
with a changelog, so you can find them without reading the game's code.
That list is a reference, not a promise. If your mod reaches into something
the api does not hand it and an update changes it, your mod breaks, and the
game will not hold back a change for it. If you need something that is not
in the api, ask in the Discord's modding channel and it can be added.

## Coming from a patched index.html

Mods that patch the game file break with every version: its names change
with each build. What each kind of patch does through the api instead:

| A patch that... | Through the api |
|---|---|
| edits values (a cheat menu, locks) | `wayward.get` / `set` / `edit` / `apply`, with a panel of its own |
| changes how she answers | `addReason` |
| adds a sex act or a kind of ask | `addAct`, `addGate` |
| gives the player something new to do toward her | `addVerb` |
| takes the game's own button off when it gives its own | `shelve` |
| gives the men or her something new to do | `addOptionSource` |
| rewrites a picture's prompt | `onImageRequest` |
| adds a box or button to the screen | `addPanel`, `addButton` |
| adds a dress | `addOutfit` |
| reacts to what happened | `on(...)` |
| changes or stops what the player does | `beforeAction` |
| rerolls, steps the game on, or undoes | `wayward.undo`, `act`, `advanceTime` |
| keeps its own state in the save | `api.saved` |
| keeps its own settings | `api.storage` |

A dress of your own is cut on one of the game's (`addOutfit`); a new garment,
a new way for clothes to come off, is not in the api yet. A character's own
outfits come with her character pack.

Not in the api yet: translations, and replacing the game's own functions.
Not offered: wrapping one of the game's own screen components. Your mod
draws in its own panels, buttons and pages, and finds the game's parts by
`data-wayward`; if you need a place on the screen that has no slot, ask for
a slot there.
Her answer can be forced only as a cheat (`score.force`, listed as one on
the Modules screen). Not planned: one hook over every roll in the game (ask
for a named adjust point for the roll you need instead).
Ask in the Discord's modding channel for what you need.
