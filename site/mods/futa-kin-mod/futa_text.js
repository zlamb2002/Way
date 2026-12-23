/* Futa text for Wayward — rewrites narration when the current companion is futanari.
   A companion is futa when her image tags contain "futanari" (built characters:
   Additional tags). "large penis" in those tags makes her big; otherwise small.
   - fingering lines become him stroking her cock
   - cunnilingus lines become him sucking her cock
   - nude / sex / orgasm lines get a line about her cock added (not every time)
   Works on the finished text, so every code path that writes to the log is covered. */
(function (root) {
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pick(arr, s, salt) { return arr[hash(s + '|' + salt) % arr.length]; }

  function futaOf(state) {
    try {
      var c = state.characters[state.primaryCharacterId];
      var a = c && c.generatedArchetype;
      var tags = ((a && a.imageBase) || '') + ' ' + ((a && a.imageNegative) ? '' : '');
      if (!/futanari/i.test(tags)) return null;
      return { big: /(large|huge|big) penis/i.test(tags), name: c.name };
    } catch (e) { return null; }
  }

  var NAME = "(?:[A-Z][a-z]+|\\{[wp]\\}|%w)";
  var MOUTH = /\b(your|his|[A-Z][a-z]+['\u2019]s|\{p\}['\u2019]s|%p['\u2019]s) (mouth|tongue|lips|head)\b|\blick(s|ing|ed)? (her|[A-Z][a-z]+['\u2019]s (pussy|cunt|slit|folds|clit))\b|\bgo(es)? down on\b|\bwent down on\b|\btaste (you|her)\b|\bagainst your (mouth|tongue)\b|\bon your tongue\b/i;
  var HER_COCK = /\b(her (own )?|[A-Z][a-z]+['\u2019]s )(cock|shaft|cockhead|erection|length)\b/i;


  // Exact scene lines (verbs and beats of the fingering / cunnilingus acts).
  var EXACT = [
    ['work your tongue faster against her', 'work your mouth faster down her cock'],
    ['slow your tongue down, drawing it out', 'slow down, dragging your lips along her cock'],
    ['keep your tongue working against her, steady', 'keep your mouth working her cock, steady'],
    ['Your tongue traces slow circles. She grabs your hair.', 'Your tongue circles the head of her cock. She grabs your hair.'],
    ['work your fingers faster', 'stroke her cock faster'],
    ['slow your fingers down, drawing it out', 'slow your hand down, drawing it out'],
    ['slow your finger down, drawing it out', 'slow your hand down, drawing it out'],
    ['keep your fingers moving', 'keep stroking her cock'],
    ['You stroke her slowly, feeling her get wetter.', 'You stroke her cock slowly, feeling it throb harder in your hand.'],
    ['Two fingers now. She grips your arm, hips rocking against your hand.', 'You tighten your grip. She grips your arm, hips thrusting into your fist.'],
    ['You lick and suck while she bobs on your cock.', 'You suck her cock while she bobs on yours.'],
    ['She swings her leg over and takes you in her mouth while lowering herself onto yours.', 'She swings her leg over and takes you in her mouth while feeding her cock into yours.'],
  ];

  // fingering -> he strokes her cock
  var FINGER_RULES = [
    [new RegExp("\\b(fingers?) (?:are |were |still )?(?:inside|in) (" + NAME + ")\\b", "g"), function (m, f, n) { return 'hand around ' + n + "'s cock"; }],
    [/\bfingers (?:are |were |still )?(?:inside|in) her\b/g, 'hand around her cock'],
    [/\bfingers (?:inside|in) me\b/g, 'hand around my cock'],
    [/\b(worked|works|slid|slides|slips|slipped|pushed|pushes|eased|eases) (?:two |a |his |your )?fingers? (?:inside|into) her\b/g, function (m, v) { return (/s$/.test(v) && !/ed$/.test(v) ? 'wraps' : 'wrapped') + ' a hand around her cock'; }],
    [/\b(slide|slip|push|work|ease) (?:two |a |your )?fingers? (?:inside|into) her\b/g, 'wrap your hand around her cock'],
    [/\bpress your fingers against her\b/g, 'wrap your fingers around her cock'],
    [/\byour fingers find the warmth between her legs\b/g, 'your fingers find her cock, already hard'],
    [/\bclenches around your fingers\b/g, 'throbs in your fist'],
    [/\bclenching around your fingers\b/g, 'throbbing in your fist'],
    // the game writes both ' and ’ (curly): "fingered Wren’s bare pussy" fell through to the rule below
    // and came out "stroked Wren's cock’s bare pussy" (user, 2026-11-25)
    [new RegExp("\\bfingered (" + NAME + ")(['\u2019])s (bare |wet |soaked |slick )?(pussy|cunt|slit|folds|sex|clit)\\b", "g"), function (m, n, q, adj) { return 'stroked ' + n + q + 's ' + (adj || '') + 'cock'; }],
    [new RegExp("\\bfingered (" + NAME + ")\\b(?!['\u2019]s)", "g"), function (m, n) { return 'stroked ' + n + "'s cock"; }],
    [/\bfingered her\b/g, 'stroked her cock'],
    [/\bfingers her\b/g, 'strokes her cock'],
    [/\bfingering her\b/g, 'stroking her cock'],
    [/\bfinger her\b/g, 'stroke her cock'],
    [/\bFingering\b/g, 'Stroking her'],
    [/\bfingering\b/g, 'stroking'],
    [/\bShe's already wet\b/g, "She's already hard"],
    [/\bshe's already wet\b/g, "she's already hard"],
    [/\bher fingers? (?:between|inside) her(?:self| own legs)\b/g, 'her hand around her own cock'],
    [/\bclenches around your fingers?\b/g, 'throbs in your fist'],
    [/\bfind(s)? her wet\b/g, 'find$1 her hard'],
    [/\b(inside her|between her legs|between her thighs)(?! (?:bodice|blouse|dress|shift|clothes|skirt|top|chemise|neckline))\b/g, 'around her cock'],
    [/, clenching\./g, ', throbbing.'],
  ];

  // cunnilingus -> he sucks her cock (only in lines about a mouth on her)
  var MOUTH_RULES = [
    [new RegExp("(" + NAME + ")(['\u2019])s pussy\\b", "g"), function (m, n, q) { return n + q + "s cock"; }],
    [/\bher pussy\b/g, 'her cock'],
    [/\bher clit\b/g, 'her cockhead'],
    [/\bher folds\b/g, 'her shaft'],
    [/\bpress your mouth against her\b/g, 'take her cock into your mouth'],
    [/\bpresses his mouth against her\b/g, 'takes her cock into his mouth'],
    [/\b(lick|licks|licking|licked) her(?! lips?\b| own)\b/g, function (m, v) { return { lick: 'suck', licks: 'sucks', licking: 'sucking', licked: 'sucked' }[v] + ' her cock'; }],
    [/\bcomes against your mouth\b/g, 'comes in your mouth'],
    [/\bcame against your mouth\b/g, 'came in your mouth'],
    [/\bgrinds against your mouth\b/g, 'thrusts into your mouth'],
    [/\bgrinding against your mouth\b/g, 'thrusting into your mouth'],
    [/\bgrind(s)? down against your mouth\b/g, 'thrust$1 down into your mouth'],
    [/\bher hips? (rock|rocks|rocking) against (your|his) (mouth|face)\b/g, 'her hips $1 her cock into $2 mouth'],
    [/\bCunnilingus\b/g, 'Sucking her cock'],
    [/\bcunnilingus\b/g, 'sucking her cock'],
  ];

  // "comes/came" only as orgasm: not "Wren comes through to the taproom", "she came back", etc.
  var ORGASM_SRC = "\\b(She|she|%w|\\{w\\}|NAME) (?:(?:comes|came)(?! (?:through|in|into|to|back|over|down|up|out|along|around|round|with|from|by|across|toward|towards|home|inside|outside|upstairs|downstairs|for|after|near|close|closer|forward|by|in|on|off|of|at|running|looking|again|first|early|late|straight|right|here|there|and)\\b)|cums|climaxes|climaxed|shatters|breaks apart|peaks)\\b|\\bher orgasm\\b|\\bshe comes hard\\b";
  var NUDE = /\b(naked|nude|bare pussy|bare thighs|panties (?:down|off|aside)|skirt (?:up|hiked|bunched)|strips|undresses|steps out of (?:her|the) (?:dress|shift|skirt))\b/i;
  var SEX = /\b(inside her(?! (?:bodice|blouse|dress|shift|clothes|skirt|top|chemise))|in her pussy|rides you|riding you|riding him|rides him|thrusts?|fucks her|fucking her|takes you in|sinks down on|bounces)\b/i;

  function adds(big) {
    var c = big ? 'thick cock' : 'small cock';
    return {
      orgasm: [
        'Her ' + c + ' jerks and spills across her belly.',
        'Her ' + c + ' pulses, untouched, and spurts against her stomach.',
        'She spills from her ' + c + ' in hot ropes, gasping.',
        'Her ' + c + ' throbs and empties itself across her skin.',
      ],
      nude: [
        'Her ' + c + ' stirs, already half-hard.',
        (big ? 'Her heavy cock hangs between her thighs, swelling as she looks at you.' : 'Her small cock stiffens, pink and eager.'),
        'Between her thighs her ' + c + ' is rising.',
      ],
      sex: [
        'Her ' + c + ' bobs, hard, with every stroke.',
        'Her ' + c + ' slaps against her belly as you move together.',
        'Her ' + c + ' leaks, stiff and bouncing between you.',
        'She wraps a hand around her own ' + c + ' and strokes in time.',
      ],
    };
  }

  function transform(text, futa, noAdd) {
    if (!text || typeof text !== 'string' || !futa) return text;
    if (text.indexOf('\u2060') >= 0) return text; // already done
    var out = text;
    for (var x = 0; x < EXACT.length; x++) out = out.split(EXACT[x][0]).join(EXACT[x][1]);
    var mouthLine = MOUTH.test(out) && !/\b(cock|him|his)\b[^.]{0,30}\b(in|into) (her|your) mouth\b/i.test(out);
    if (/finger/i.test(out) && !/\b(anal|ass|arse|bodice|blouse|neckline|strap|hair|bar|coin|cup)\b/i.test(out)) {
      for (var i = 0; i < FINGER_RULES.length; i++) out = out.replace(FINGER_RULES[i][0], FINGER_RULES[i][1]);
    }
    if (mouthLine) {
      for (var j = 0; j < MOUTH_RULES.length; j++) out = out.replace(MOUTH_RULES[j][0], MOUTH_RULES[j][1]);
    }
    if (/\bcunnilingus\b/i.test(out)) {
      for (var k = 0; k < MOUTH_RULES.length; k++) out = out.replace(MOUTH_RULES[k][0], MOUTH_RULES[k][1]);
    }
    // Additive lines, about half the time, never twice about her cock.
    if (!noAdd && !HER_COCK.test(out)) {
      var a = adds(futa.big), h = hash(text) % 100;
      var ORGASM = new RegExp(ORGASM_SRC.replace('NAME', futa.name || 'She'));
      var kind = ORGASM.test(text) ? 'orgasm' : SEX.test(text) ? 'sex' : NUDE.test(text) ? 'nude' : null;
      var chance = kind === 'orgasm' ? 85 : 55;
      if (kind === 'orgasm' && MOUTH.test(text)) a = { orgasm: ['Her ' + (futa.big ? 'thick' : 'small') + ' cock pulses on your tongue as she empties into your mouth.', 'She spills into your mouth, her ' + (futa.big ? 'thick' : 'small') + ' cock throbbing.'] };
      if (kind && h < chance && !HER_COCK.test(out)) out = out.replace(/\s*$/, '') + ' ' + pick(a[kind], text, kind);
    }
    return out === text ? text : out + '\u2060';
  }


  var LABELS = {
    'Slide your hand up her skirt': 'Stroke her cock',
    'Touch her between her legs': 'Wrap your hand around her cock',
    'Go down on her': 'Suck her cock',
    'Fingering': 'Stroking her cock',
    'Cunnilingus': 'Sucking her cock',
    'His mouth on her pussy': 'His mouth on her cock',
  };
  function transformUI(text, futa) {
    if (!text || !futa) return text;
    var t = text.trim();
    if (LABELS[t]) return text.replace(t, LABELS[t]);
    var out = text;
    for (var x = 0; x < EXACT.length; x++) out = out.split(EXACT[x][0]).join(EXACT[x][1]);
    if (/finger/i.test(out) && !/\b(anal|ass|arse|bodice|blouse|neckline|strap|hair|bar|coin|cup)\b/i.test(out))
      for (var i = 0; i < FINGER_RULES.length; i++) out = out.replace(FINGER_RULES[i][0], FINGER_RULES[i][1]);
    if (MOUTH.test(out) || /cunnilingus/i.test(out))
      for (var j = 0; j < MOUTH_RULES.length; j++) out = out.replace(MOUTH_RULES[j][0], MOUTH_RULES[j][1]);
    return out;
  }


  var CLIMAX = {
    cunnilingus: ['She spills into your mouth, her cock pulsing hard against your tongue.', 'Her cock throbs between your lips and she floods your mouth.'],
    fingering: ['Her cock jerks in your fist and spills over your knuckles.', 'She spurts across her own belly, cock pulsing in your hand.'],
    anal: ['Her cock bounces untouched and sprays across the sheets.', 'Her cock spurts with every thrust, untouched.'],
    anal_fingering: ['Her cock jerks untouched and spills across her belly.'],
    sixty_nine: ['Her cock pulses in your mouth as she comes.'],
    face_sitting: ['Her cock jerks above you and spills across your chest.'],
    _: ['Her cock jerks between you, spurting across her belly.', 'Her cock pulses and spills hot between your bodies.', 'Her cock throbs against your stomach as she empties herself across you both.'],
  };
  function climax(state, act, line) {
    var futa = futaOf(state);
    if (!futa || typeof line !== 'string') return line;
    var arr = CLIMAX[act] || CLIMAX._;
    var c = futa.big ? 'thick ' : 'small ';
    var extra = pick(arr, line, 'climax').replace('Her cock', 'Her ' + c + 'cock').replace('her cock', 'her ' + c + 'cock');
    return line + ' ' + extra + '\u2060';
  }

  var api = { futaOf: futaOf, transform: transform, transformUI: transformUI, climax: function (state, act, line) { var f = futaOf(state); return f ? climax(state, act, transform(line, f, true).split('\u2060').join('')) : line; } };
  if (typeof module !== 'undefined') module.exports = api;
  root.__futa = api;

  // Live hook: rewrite new log entries and the last response as they arrive.
  if (typeof document !== 'undefined') {
    var busy = false;
    var hook = function () {
      var st = root.__ww;
      if (!st || !st.subscribe) return setTimeout(hook, 300);
      var first = true;
      var onState = function (g) {
        if (busy || !g.state || !g.state.log) return;
        var futa = futaOf(g.state);
        if (!futa) return;
        var log = g.state.log, changed = false, start = first ? 0 : Math.max(0, log.length - 40), nl = log;
        for (var i = start; i < log.length; i++) {
          var e = log[i];
          if (e && typeof e.text === 'string' && e.text.indexOf('\u2060') < 0) {
            var t = transform(e.text, futa);
            if (t !== e.text) { if (nl === log) nl = log.slice(); nl[i] = Object.assign({}, e, { text: t }); changed = true; }
          }
        }
        var patch = {};
        if (changed) patch.log = nl;
        if (typeof g.state.lastResponse === 'string') {
          var lr = transform(g.state.lastResponse, futa);
          if (lr !== g.state.lastResponse) patch.lastResponse = lr;
        }
        first = false;
        if (Object.keys(patch).length) {
          busy = true;
          try { st.setState({ state: Object.assign({}, g.state, patch) }); } finally { busy = false; }
        }
      };
      st.subscribe(onState);
      onState(st.getState());
    };
    hook();

    // Screen pass: buttons, scene panels and anything else not in the log.
    var curFuta = null;
    var fix = function (node) {
      if (!curFuta) return;
      if (node.nodeType === 3) {
        var p = node.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName)) return;
        var v = node.nodeValue, t = transformUI(v, curFuta);
        if (t !== v) node.nodeValue = t;
      } else if (node.nodeType === 1) {
        var w = document.createTreeWalker(node, 4), n;
        while ((n = w.nextNode())) fix(n);
      }
    };
    var startDom = function () {
      if (!document.body || !root.__ww) return setTimeout(startDom, 300);
      var refresh = function () { var g = root.__ww.getState(); curFuta = g.state ? futaOf(g.state) : null; if (curFuta) fix(document.body); };
      var later = function () { setTimeout(function () { if (curFuta) fix(document.body); }, 30); };
      root.__ww.subscribe(function () { var g = root.__ww.getState(); curFuta = g.state ? futaOf(g.state) : null; if (curFuta) later(); });
      setInterval(function () { var g = root.__ww.getState(); curFuta = g.state ? futaOf(g.state) : null; if (curFuta) fix(document.body); }, 2000);
      new MutationObserver(function (ms) {
        if (!curFuta) return;
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') fix(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) fix(m.addedNodes[j]);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
      refresh();
    };
    startDom();
  }
})(typeof window !== 'undefined' ? window : globalThis);
