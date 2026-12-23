// An example mod: copy this file to start your own.
//
// To try it, in the mods/ folder next to the game's index.html:
//   1. Rename load-order.example.js to load-order.js. It already lists this file.
//   2. Start the game. "Tavern notebook" is on the Mods screen (title screen or
//      pause menu), where you can turn it off.
//
// It shows the four things most mods do:
//   - a reason: something she weighs when asked (rain makes her warmer to a kiss)
//   - an action: a new button on her card (give her a flower, once a day)
//   - events and storage: it counts the yes and no answers of the day
//   - a panel: a box at the foot of the actions column that shows the count
//
// The full guide is README.md in this folder. A mod is plain JavaScript and
// runs as it is: nothing to build. Open this folder in an editor that knows
// TypeScript (VS Code, for one) and it checks your mod against wayward.d.ts as
// you type: what api offers, what each field takes, and your mistakes.

(window.__WAYWARD_MODS__ ||= []).push({
  // Unique and stable. The Mods screen keeps the on/off choice by it.
  id: 'example.notebook',
  name: 'Tavern notebook',
  author: 'example',
  version: '1.0',
  description: 'Rain makes her warmer to a kiss, a flower once a day, and a count of the answers today.',

  setup(api) {
    // 1. A reason. It runs on every ask; `score.points` adds to her yes (or
    //    takes away, with a negative number). Its label shows in the
    //    acceptance inspector.
    api.addReason({
      id: 'example.notebook.rain',
      name: 'Rain on the windows',
      apply(score, ask) {
        const sky = ask.state.weather?.sky
        if (ask.act === 'kiss_real' && (sky === 'rain' || sky === 'storm')) score.points('rain on the windows', 5)
      },
    })

    // 2. An action on her card. Her answer goes through the gate named in
    //    `gate` (here a hug's), the same way the player's own asks do.
    api.addVerb({
      id: 'example.notebook.flower',
      label: 'Give her a flower',
      description: 'Hand her a flower from the window box. Once a day.',
      family: 'care',
      minutes: 2,
      gate: 'touch_affection',
      available(state) {
        return api.storage.get('flowerDay') === state.day ? 'You gave her one today.' : null
      },
      run(state, her, answer) {
        if (answer !== 'yes') return { logText: 'She shakes her head. "Not now."' }
        api.storage.set('flowerDay', state.day)
        return { logText: 'You hand her a flower from the window box. She smells it and keeps it.', wifeStatDeltas: { mood: 2 } }
      },
    })

    // 3. Events and storage. `api.on` hears what happened after each thing
    //    the player does. Storage is kept in the browser, apart from saves.
    //    It hands back what you stored without knowing its shape, so say it
    //    (the @type line) and your editor checks the rest.
    /** @returns {{ yes: number, no: number }} */
    const today = () => /** @type {{ yes: number, no: number } | undefined} */ (api.storage.get('today')) ?? { yes: 0, no: 0 }
    api.on('answer', e => {
      const t = today()
      if (e.outcome === 'eager' || e.outcome === 'hesitant') t.yes++
      else t.no++
      api.storage.set('today', t)
    })
    api.on('day', () => api.storage.set('today', { yes: 0, no: 0 }))

    // 4. A panel. `render` fills it once; `update` runs after each change.
    /** @param {HTMLElement} el */
    const show = el => {
      const t = today()
      const count = el.querySelector('.count')
      if (count) count.textContent = `Answers today: ${t.yes} yes, ${t.no} no`
    }
    api.addPanel({
      id: 'count',
      title: 'Notebook',
      render(el) {
        el.innerHTML = '<div class="count"></div>'
        show(el)
      },
      update: show,
    })
  },
})
