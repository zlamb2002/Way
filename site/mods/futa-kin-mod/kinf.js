/* Female relatives as patrons (Futa & Kin mod). The game's patron system is written for men; when the
   patron is one of her visiting female relatives (customer.kinFemale, seated by KIN_SYNC):
   - pictures: patron scenes are asked for as kinf_<y|o>_<act> (y = her generation: sister, cousin;
     o = the generation above: mother, aunt), so a pack can draw them with a woman instead of a man;
   - text: lines that name her get he/him/his -> she/her; lines about the act itself (his cock and so
     on) are replaced with lines for what two women, one of them futa, actually do:
     she strokes or sucks the companion's cock, grinds on it, rides it; the companion comes. */
(function (root) {
  var ACT = {
    patron_chatting: 'chatting', patron_flirting: 'flirting',
    patron_touching: 'touching', patron_bold: 'touching', patron_self_stroke: 'touching',
    patron_groping: 'groping', patron_groping_lap: 'groping', patron_titfuck: 'groping', patron_breast_worship: 'groping',
    patron_intimate: 'kissing', patron_intimate_lap: 'kissing',
    patron_grinding: 'rubbing', patron_lap_dance: 'rubbing', patron_thigh_job: 'rubbing', patron_rubbing: 'rubbing',
    patron_handjob: 'handjob', patron_mutual_touching: 'handjob',
    patron_blowjob: 'blowjob', patron_deepthroat: 'blowjob', patron_cunnilingus: 'blowjob',
    patron_sex: 'sex', patron_riding: 'sex', patron_standing_sex: 'sex', patron_anal: 'sex',
    patron_rubbing_climax: 'finish', patron_rubbing_finish: 'finish', patron_handjob_finish: 'finish',
    patron_handjob_climax: 'finish', patron_blowjob_climax: 'finish', patron_blowjob_swallow: 'finish',
    patron_sex_climax: 'finish', patron_sex_finish: 'finish', patron_sex_finish_pullout: 'finish',
    patron_anal_climax: 'finish', patron_anal_finish: 'finish', patron_anal_finish_pullout: 'finish',
    patron_facial: 'finish'
  };
  var STAGE_ACT = { handjob_patron: 'handjob', blowjob_patron: 'blowjob', rubbing_patron: 'rubbing', sex_patron: 'sex' };

  function state() { try { return root.__ww.getState().state; } catch (e) { return null; } }
  function kinCustomer(st, id) {
    var cs = (st && st.customers) || [];
    for (var i = 0; i < cs.length; i++) if (cs[i].id === id && cs[i].kinFemale) return cs[i];
    return null;
  }

  root.__kinf = {
    transform: function (t) { var s = state(); return transform(t, s, companion(s)); },
    // called by the game's picture-name builder (patched): scene name + the active patron interaction
    scene: function (scene, inter) {
      try {
        if (!scene || !inter || !inter.customerId || scene.indexOf('patron_') !== 0) return scene;
        var c = kinCustomer(state(), inter.customerId);
        if (!c) return scene;
        var act = ACT[scene] || (scene.indexOf('patron_moment_') === 0 ? 'flirting' : null);
        if (!act) return scene;
        return 'kinf_' + ((c.kinGen || 0) < 0 ? 'o' : 'y') + '_' + act;
      } catch (e) { return scene; }
    }
  };

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var POOL = {
    tease: [
      "{f}'s hand drifts down and finds {w}'s cock, hard under her skirt. She squeezes it and smiles.",
      "{f} presses close, her thigh against the hard length of {w}'s cock under her skirt."
    ],
    handjob: [
      "{f} slips a hand under {w}'s skirt and wraps her fingers around {w}'s cock, stroking it slowly while she watches {w}'s face.",
      "Under the table, {f}'s hand works {w}'s cock, steady and unhurried. {w} bites her lip.",
      "{f} strokes {w}'s cock, her thumb circling the head. \"Look at you,\" she murmurs.",
      "{w} grips the edge of the bench while {f} pumps her cock, faster now."
    ],
    blowjob: [
      "{f} sinks to her knees and takes {w}'s cock into her mouth, lips sliding down the shaft.",
      "{f}'s head bobs on {w}'s cock. {w} threads her fingers into {f}'s hair.",
      "{f} licks the length of {w}'s cock, then takes it back into her mouth, humming.",
      "{w} gasps as {f} sucks her cock deep, one hand cupping {w}'s balls."
    ],
    rubbing: [
      "{f} straddles {w}'s lap and grinds against {w}'s cock, only thin cloth between them.",
      "{f} rocks her hips, rubbing herself along {w}'s hard cock without letting it inside.",
      "{w}'s cock slides between {f}'s thighs as {f} grinds down on it, breathing hard."
    ],
    sex: [
      "{f} lowers herself onto {w}'s cock and starts to ride her, slow and deep.",
      "{w} thrusts up into {f}, her cock buried inside her, the bench creaking under them.",
      "{f} rides {w}'s cock hard, hands braced on {w}'s shoulders.",
      "{w} holds {f}'s hips and fucks her, her cock sliding in and out of {f}."
    ],
    finish: [
      "{w} cries out and comes, her cock pulsing as she spills over {f}'s hand.",
      "{w}'s cock throbs and she comes hard, cum spattering {f}'s belly.",
      "{f} keeps going until {w} comes, then smiles down at the mess."
    ]
  };
  var MALE_BITS = /\b(cock|shaft|prick|erection|bulge|balls|trousers|breeches|cum|cums|came|spill(s|ed)?|seed|thrust(s|ing)?|fuck(s|ing|ed)?|inside (her|you)|in her mouth|his length)\b/i;
  var FINISH = /\b(cum|cums|spill(s|ed)?|spurt(s|ed)?|climax(es|ed)?|seed)\b|\b(came|comes|coming)\b(?! (over|back|through|to|up|down|out|around|along|home|by|across|from|with|for|and sits|in to|into the))/i;

  function re(n) { return new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'); }
  function swap(t) {
    return t.replace(/\bhimself\b/g, 'herself').replace(/\bHimself\b/g, 'Herself')
      .replace(/\bhe\b/g, 'she').replace(/\bHe\b/g, 'She').replace(/\bhim\b/g, 'her')
      .replace(/\bhis\b/g, 'her').replace(/\bHis\b/g, 'Her');
  }

  // who is talking about whom: the female relatives seated tonight, and every other customer's name
  function cast(st) {
    var fem = [], men = [];
    ((st && st.customers) || []).forEach(function (c) {
      if (!c || !c.name) return;
      (c.kinFemale ? fem : men).push(c);
    });
    return { fem: fem, men: men.filter(function (m) { return !fem.some(function (f) { return f.name === m.name; }); }) };
  }

  function transform(text, st, who) {
    if (!text || text.indexOf('⁠') >= 0) return text;
    var c = cast(st), f = null;
    for (var i = 0; i < c.fem.length; i++) if (re(c.fem[i].name).test(text)) { f = c.fem[i]; break; }
    if (!f) return text;
    for (var j = 0; j < c.men.length; j++) if (re(c.men[j].name).test(text)) return text;  // a man named too: leave it
    var inter = st.activeScene && st.activeScene.patron;
    var stageAct = inter && inter.customerId === f.id ? STAGE_ACT[inter.stage] : null;
    // "Brenna groans and comes in Wren's mouth": no cock word, but mid-act a climax line is his
    if (MALE_BITS.test(text) || (stageAct && FINISH.test(text))) {
      var act = stageAct || 'tease';
      if (FINISH.test(text)) act = 'finish';
      var pool = POOL[act];
      return pool[hash(text) % pool.length].replace(/\{f\}/g, f.name).replace(/\{w\}/g, who) + '⁠';
    }
    return swap(text);
  }

  function companion(st) { try { return st.characters[st.primaryCharacterId].name; } catch (e) { return 'She'; } }

  var hook = function () {
    var st = root.__ww;
    if (!st || !st.subscribe) return setTimeout(hook, 300);
    var busy = false;
    var onState = function (g) {
      if (busy || !g.state || !g.state.log) return;
      var s = g.state;
      if (!((s.customers || []).some(function (c) { return c && c.kinFemale; }))) return;
      var who = companion(s), log = s.log, nl = log, changed = false;
      for (var i = Math.max(0, log.length - 40); i < log.length; i++) {
        var e = log[i];
        if (e && typeof e.text === 'string') {
          var t = transform(e.text, s, who);
          if (t !== e.text) { if (nl === log) nl = log.slice(); nl[i] = Object.assign({}, e, { text: t }); changed = true; }
        }
      }
      var patch = {};
      if (changed) patch.log = nl;
      if (typeof s.lastResponse === 'string') {
        var lr = transform(s.lastResponse, s, who);
        if (lr !== s.lastResponse) patch.lastResponse = lr;
      }
      if (Object.keys(patch).length) {
        busy = true;
        try { st.setState({ state: Object.assign({}, s, patch) }); } finally { busy = false; }
      }
    };
    st.subscribe(onState);
    onState(st.getState());
  };
  if (typeof document !== 'undefined') hook();

  // Screen pass: scene panels and buttons that name her ("Brenna is fucking Wren." and so on).
  if (typeof document !== 'undefined') {
    var fixNode = function (node, st, who) {
      if (node.nodeType !== 3) return;
      var p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName)) return;
      var v = node.nodeValue, c = cast(st), t = v;
      c.fem.forEach(function (f) {
        if (!re(f.name).test(t)) return;
        t = t.replace(new RegExp(f.name + ' is fucking ' + who, 'g'), who + ' is fucking ' + f.name)
             .replace(new RegExp(f.name + ' is in ' + who + "'s mouth", 'g'), who + ' is in ' + f.name + "'s mouth");
        if (!c.men.some(function (m) { return re(m.name).test(t); })) t = swap(t);
      });
      if (t !== v) node.nodeValue = t;
    };
    var scan = function () {
      var st = state();
      if (!st || !(st.customers || []).some(function (c) { return c && c.kinFemale; })) return;
      var who = companion(st), w = document.createTreeWalker(document.body, 4), n;
      while ((n = w.nextNode())) fixNode(n, st, who);
    };
    var start = function () {
      if (!document.body || !root.__ww) return setTimeout(start, 300);
      root.__ww.subscribe(function () { setTimeout(scan, 30); });
      setInterval(scan, 2000);
    };
    start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
