/* Exact attribute controls for the Build Your Character page. */
const WW_EXACT_ATTRS = [
  { id: "strength", label: "Strength", hint: "Whether she can shove off — or is overpowered by — a forceful patron." },
  { id: "deftness", label: "Deftness", hint: "Slipping a grope before it lands. Also sets her cooking skill." },
  { id: "vigor", label: "Vigor", hint: "Holds her drink; stays on her feet late into the night." },
  { id: "wit", label: "Wit", hint: "Sees through a lie or a disguised ask." },
  { id: "composure", label: "Composure", hint: "Keeps her head in a crowd, under pressure, or when caught." },
  { id: "charm", label: "Charm", hint: "How much the room notices her, and how eagerly men respond. Also sets her serving skill." },
  { id: "honesty", label: "Honesty", hint: "Candour: whether she tells you straight or hides things." },
  { id: "libido", label: "Libido", hint: "How soon she wants it again after she has had it, and how much a night takes out of her." },
  { id: "loyalty", label: "Loyalty", hint: "How much being yours holds her back when another man wants her." },
  { id: "caution", label: "Caution", hint: "How careful she is before she acts." },
  { id: "heart", label: "Heart", hint: "Whether loving one man crowds out loving another." },
  { id: "sexLove", label: "Sex and love", hint: "Whether sex and love go together, or apart." },
  { id: "openness", label: "Openness", hint: "Prudish ↔ uninhibited." },
  { id: "confidence", label: "Confidence", hint: "Shy ↔ bold." }
];
const WW_EXACT_AFFS = [
  { id: "romantic", label: "Romantic", hint: "Kissing, eye contact, slow lovemaking." },
  { id: "oral", label: "Oral", hint: "Giving and receiving." },
  { id: "vaginal", label: "Vaginal", hint: "Penetrative sex." },
  { id: "anal", label: "Anal", hint: "Anal play and penetration." },
  { id: "breast", label: "Breasts", hint: "Hands and mouths on her chest." },
  { id: "exhibition", label: "Exhibition", hint: "Being watched, public, eyes on her." },
  { id: "group", label: "Several men", hint: "More than one man on her at once." },
  { id: "dominance", label: "Control", hint: "− wants to be told what to do, used · + wants to take charge, ride, be on top." },
  { id: "prostitution", label: "Prostitution", hint: "Gold-for-acts, transactional." },
  { id: "drinking", label: "Drinking", hint: "Accepting drinks from patrons." },
  { id: "taboo", label: "Forbidden", hint: "How the off-limits charge lands for her." },
  { id: "money", label: "Money", hint: "How much she likes money; weighs a paid offer." }
];
const WW_EXACT_CURRENTS = [
  { id: "true_prude", label: "True Prude", hint: "Her prudishness is real." },
  { id: "self_protective", label: "Self-Protective", hint: "On guard with strangers." },
  { id: "latent_dominant", label: "Dominant", hint: "Wants to be in charge." },
  { id: "latent_submissive", label: "Submissive", hint: "Wants to be told what to do." },
  { id: "romance_starved", label: "Romance-Starved", hint: "Craves attention more than touch." },
  { id: "likes_cheating", label: "Likes Cheating", hint: "The secrecy is the thrill." },
  { id: "cold_pragmatist", label: "Cold Pragmatist", hint: "Will do it for the right price." },
  { id: "breaks_under_pressure", label: "Breaks Under Pressure", hint: "Resists, then gives in." },
  { id: "guilt_eroticizer", label: "Guilt Eroticizer", hint: "Shame feeds the heat." },
  { id: "latent_exhibitionist", label: "Exhibitionist", hint: "Secretly enjoys being looked at." },
  { id: "public_thrill_seeker", label: "Public Thrill-Seeker", hint: "The risk of being seen is the appeal." },
  { id: "wants_to_be_corrupted", label: "Wants to Be Corrupted", hint: "Drifts toward yes." },
  { id: "enjoys_making_him_jealous", label: "Enjoys Making You Jealous", hint: "Wants you to see." },
  { id: "easily_intoxicated", label: "Easily Intoxicated", hint: "Drink lowers her guard fast." },
  { id: "latent_masochist", label: "Masochist", hint: "Pleasure mixed with pain." },
  { id: "latent_voyeur", label: "Voyeur", hint: "Gets off on watching." },
  { id: "wary_of_drinks", label: "Wary of Drinks", hint: "Refuses drinks on reflex." },
  { id: "jealousy_kindled", label: "Jealousy Kindled", hint: "Bolder when she sees competition." },
  { id: "latent_self_pleasure", label: "At Ease With Herself", hint: "Takes care of herself." }
];
const WW_EXACT_HIDDEN = [
  { id: "scOpenness", label: "Self-concept: openness", hint: "Where her openness drifts toward over time.", min: 0, max: 100, step: 1, def: 50, digits: 0 },
  { id: "scConfidence", label: "Self-concept: confidence", hint: "Where her confidence drifts toward over time.", min: 0, max: 100, step: 1, def: 50, digits: 0 },
  { id: "growthOpenUp", label: "Openness grows ↑", hint: "How fast her openness rises when pushed. The game rolls 0.5–1.8.", min: 0, max: 3, step: 0.05, def: 1, digits: 2 },
  { id: "growthOpenDown", label: "Openness falls ↓", hint: "How fast her openness falls. The game rolls 0.5–1.8.", min: 0, max: 3, step: 0.05, def: 1, digits: 2 },
  { id: "growthConfUp", label: "Confidence grows ↑", hint: "How fast her confidence rises. The game rolls 0.5–1.8.", min: 0, max: 3, step: 0.05, def: 1, digits: 2 },
  { id: "growthConfDown", label: "Confidence falls ↓", hint: "How fast her confidence falls. The game rolls 0.5–1.8.", min: 0, max: 3, step: 0.05, def: 1, digits: 2 },
  { id: "volatility", label: "Volatility", hint: "How strongly her self-concept swings. The game rolls 0.1–0.85.", min: 0, max: 1, step: 0.01, def: 0.4, digits: 2 },
  { id: "raising", label: "Strict raising", hint: "How strictly she was raised: -1 loose to 1 strict.", min: -1, max: 1, step: 0.05, def: 0, digits: 2 }
];
const WW_EXACT_STATS = [
  { id: "energy", label: "Energy", hint: "Her energy at the start of day one.", def: 100 },
  { id: "mood", label: "Mood", hint: "Her mood at the start of day one.", def: 75 },
  { id: "arousal", label: "Arousal", hint: "Her arousal at the start of day one.", def: 0 },
  { id: "trust", label: "Trust in you", hint: "How much she trusts you at the start. The game starts her at 50.", def: 50 },
  { id: "annoyance", label: "Annoyance", hint: "How annoyed she is with you at the start. The game starts her at 0.", def: 0 }
];
const WW_EXACT_SKILLS = [
  { id: "cooking", label: "Cooking", hint: "Her cooking skill at the start. The game normally raises it with her Deftness.", def: 50 },
  { id: "serving", label: "Serving", hint: "Her serving skill at the start. The game normally raises it with her Charm.", def: 50 }
];
function wwExactClamp(value, low, high) { return Math.max(low, Math.min(high, value)); }
function wwExactIsNum(value) { return typeof value === "number" && isFinite(value); }
function wwExactApply(exact, gen) {
  if (!exact || typeof exact !== "object") return gen;
  const out = {...gen};
  const attrs = exact.attributes && typeof exact.attributes === "object" ? exact.attributes : null;
  if (attrs) {
    const next = {...gen.attributes};
    let any = false;
    for (const a of WW_EXACT_ATTRS) {
      const v = attrs[a.id];
      if (wwExactIsNum(v)) { next[a.id] = Math.round(wwExactClamp(v, 0, 100)); any = true; }
    }
    if (any) out.attributes = next;
  }
  const affs = exact.affinities && typeof exact.affinities === "object" ? exact.affinities : null;
  if (affs) {
    const next = {...gen.affinities};
    let any = false;
    for (const a of WW_EXACT_AFFS) {
      const v = affs[a.id];
      if (wwExactIsNum(v)) { next[a.id] = wwExactClamp(Math.round(v * 10) / 10, -2, 2); any = true; }
    }
    if (any) out.affinities = next;
  }
  if (Array.isArray(exact.latentTraits)) {
    const picked = new Set(exact.latentTraits);
    out.latentTraits = WW_EXACT_CURRENTS.map(c => c.id).filter(id => picked.has(id));
  }
  const hid = exact.hidden && typeof exact.hidden === "object" ? exact.hidden : null;
  if (hid) {
    if (wwExactIsNum(hid.scOpenness) || wwExactIsNum(hid.scConfidence)) {
      const next = {...gen.selfConcept};
      if (wwExactIsNum(hid.scOpenness)) next.openness = Math.round(wwExactClamp(hid.scOpenness, 0, 100));
      if (wwExactIsNum(hid.scConfidence)) next.confidence = Math.round(wwExactClamp(hid.scConfidence, 0, 100));
      out.selfConcept = next;
    }
    if (wwExactIsNum(hid.growthOpenUp) || wwExactIsNum(hid.growthOpenDown) || wwExactIsNum(hid.growthConfUp) || wwExactIsNum(hid.growthConfDown)) {
      const g = gen.growthRates || { openness: { increase: 1, decrease: 1 }, confidence: { increase: 1, decrease: 1 } };
      const next = { openness: {...g.openness}, confidence: {...g.confidence} };
      if (wwExactIsNum(hid.growthOpenUp)) next.openness.increase = Number(wwExactClamp(hid.growthOpenUp, 0, 3).toFixed(2));
      if (wwExactIsNum(hid.growthOpenDown)) next.openness.decrease = Number(wwExactClamp(hid.growthOpenDown, 0, 3).toFixed(2));
      if (wwExactIsNum(hid.growthConfUp)) next.confidence.increase = Number(wwExactClamp(hid.growthConfUp, 0, 3).toFixed(2));
      if (wwExactIsNum(hid.growthConfDown)) next.confidence.decrease = Number(wwExactClamp(hid.growthConfDown, 0, 3).toFixed(2));
      out.growthRates = next;
    }
    if (wwExactIsNum(hid.volatility)) out.volatility = Number(wwExactClamp(hid.volatility, 0, 1).toFixed(2));
    if (wwExactIsNum(hid.raising)) out.raising = Number(wwExactClamp(hid.raising, -1, 1).toFixed(2));
  }
  return out;
}
function wwExactStatValue(exact, key) {
  const stats = exact && exact.stats && typeof exact.stats === "object" ? exact.stats : null;
  const v = stats ? stats[key] : void 0;
  return wwExactIsNum(v) ? Math.round(wwExactClamp(v, 0, 100)) : void 0;
}
function wwExactStat(exact, key, fallback) {
  const v = wwExactStatValue(exact, key);
  return v === void 0 ? fallback : v;
}
function wwExactStats(exact) {
  const out = {...Bct};
  for (const key of ["energy", "mood", "arousal"]) {
    const v = wwExactStatValue(exact, key);
    if (v !== void 0) out[key] = v;
  }
  return out;
}
function wwExactSkills(exact, base) {
  const out = {...base};
  const skills = exact && exact.skills && typeof exact.skills === "object" ? exact.skills : null;
  if (skills) {
    for (const s of WW_EXACT_SKILLS) {
      const v = skills[s.id];
      if (wwExactIsNum(v)) out[s.id] = Math.round(wwExactClamp(v, 0, 100));
    }
  }
  return out;
}
function WWExactRow(props) {
  const on = typeof props.value === "number";
  return u.jsxs("div", { className: "flex items-center gap-2", children: [
    u.jsx("span", { className: "w-28 shrink-0 text-[11px] leading-tight text-stone-400", title: props.hint, children: props.label }),
    on
      ? u.jsxs(u.Fragment, { children: [
          u.jsx("input", { type: "range", min: props.min, max: props.max, step: props.step, value: props.value, onChange: ev => props.onChange(Number(ev.target.value)), className: "flex-1 min-w-0 accent-amber-500", "aria-label": props.label, title: props.hint }),
          u.jsx("span", { className: "w-12 shrink-0 text-right text-amber-300 font-mono text-xs", children: props.format(props.value) }),
          u.jsx("button", { type: "button", onClick: () => props.onChange(void 0), className: "px-2 py-0.5 text-[11px] shrink-0 rounded bg-stone-700 hover:bg-stone-600 text-stone-300 transition-colors", title: "Let the game roll this on its own", children: "Auto" })
        ] })
      : u.jsx("button", { type: "button", onClick: () => props.onChange(props.def), className: "flex-1 min-w-0 text-left text-xs italic text-stone-500 hover:text-stone-300 px-2 py-1 rounded border border-dashed border-stone-700 bg-stone-900/40 transition-colors", title: "Click to set this by hand", children: "Auto — click to set" })
  ] });
}
function WWExactPanel(props) {
  const ex = props.exact && typeof props.exact === "object" ? props.exact : {};
  const attrs = ex.attributes && typeof ex.attributes === "object" ? ex.attributes : {};
  const affs = ex.affinities && typeof ex.affinities === "object" ? ex.affinities : {};
  const hid = ex.hidden && typeof ex.hidden === "object" ? ex.hidden : {};
  const stats = ex.stats && typeof ex.stats === "object" ? ex.stats : {};
  const skills = ex.skills && typeof ex.skills === "object" ? ex.skills : {};
  const manualCurrents = Array.isArray(ex.latentTraits);
  const currents = manualCurrents ? ex.latentTraits : [];
  const update = patch => {
    const next = {...ex, ...patch};
    for (const k of ["attributes", "affinities", "stats", "skills", "hidden"]) {
      const v = next[k];
      if (v === void 0 || (v && typeof v === "object" && Object.keys(v).length === 0)) delete next[k];
    }
    if (next.latentTraits === void 0) delete next.latentTraits;
    props.onChange(Object.keys(next).length > 0 ? next : void 0);
  };
  const setAttr = (id, value) => { const next = {...attrs}; if (value === void 0) delete next[id]; else next[id] = value; update({ attributes: next }); };
  const setAff = (id, value) => { const next = {...affs}; if (value === void 0) delete next[id]; else next[id] = value; update({ affinities: next }); };
  const setHid = (id, value) => { const next = {...hid}; if (value === void 0) delete next[id]; else next[id] = value; update({ hidden: next }); };
  const setStat = (id, value) => { const next = {...stats}; if (value === void 0) delete next[id]; else next[id] = value; update({ stats: next }); };
  const setSkill = (id, value) => { const next = {...skills}; if (value === void 0) delete next[id]; else next[id] = value; update({ skills: next }); };
  const toggleCurrent = id => { const next = [...currents]; const i = next.indexOf(id); if (i >= 0) next.splice(i, 1); else next.push(id); update({ latentTraits: next }); };
  const setManualCurrents = on => update({ latentTraits: on ? [] : void 0 });
  const attrCount = Object.keys(attrs).length;
  const affCount = Object.keys(affs).length;
  const hidCount = Object.keys(hid).length;
  const readyCount = Object.keys(stats).length + Object.keys(skills).length;
  const setCount = attrCount + affCount + readyCount + hidCount + (manualCurrents ? 1 : 0);
  const fmt0 = v => String(Math.round(v));
  const fmtSigned = v => (v > 0 ? "+" : "") + Number(v).toFixed(1);
  const fmt2 = v => Number(v).toFixed(2);
  const summaryClass = "text-xs uppercase tracking-wide text-stone-500 cursor-pointer select-none";
  const countText = (n, total, allAuto) => u.jsx("span", { className: "text-stone-600 normal-case", children: n > 0 ? n + " of " + total + " set by hand" : allAuto });
  return u.jsxs("div", { className: "space-y-2", children: [
    u.jsx("p", { className: "text-xs text-stone-500 italic", children: "Set any attribute, taste, starting stat or hidden number by hand. Anything left on Auto still rolls like before. Values set here win over her bands, \"What is she like?\" picks, Surprise and currents." }),
    setCount > 0 && u.jsx("div", { className: "flex justify-end", children: u.jsx("button", { type: "button", onClick: () => props.onChange(void 0), className: "px-2 py-0.5 text-xs rounded bg-stone-700 hover:bg-stone-600 text-stone-300 transition-colors", children: "Reset all to Auto" }) }),
    u.jsxs("details", { className: "border-t border-stone-700 pt-2", children: [
      u.jsx("summary", { className: summaryClass, children: ["Attributes ", countText(attrCount, 14, "14 · all Auto")] }),
      u.jsx("div", { className: "space-y-1 pt-2", children: WW_EXACT_ATTRS.map(a => u.jsx(WWExactRow, { label: a.label, hint: a.hint, value: attrs[a.id], min: 0, max: 100, step: 1, def: 50, format: fmt0, onChange: v => setAttr(a.id, v) }, a.id)) })
    ] }),
    u.jsxs("details", { className: "border-t border-stone-700 pt-2", children: [
      u.jsx("summary", { className: summaryClass, children: ["Affinities — what she likes ", countText(affCount, 12, "12 · all Auto")] }),
      u.jsx("p", { className: "text-[11px] text-stone-500 italic pt-1", children: "-2 averse · 0 neutral · +2 loves it" }),
      u.jsx("div", { className: "space-y-1 pt-1", children: WW_EXACT_AFFS.map(a => u.jsx(WWExactRow, { label: a.label, hint: a.hint, value: affs[a.id], min: -2, max: 2, step: 0.1, def: 0, format: fmtSigned, onChange: v => setAff(a.id, v) }, a.id)) })
    ] }),
    u.jsxs("details", { className: "border-t border-stone-700 pt-2", children: [
      u.jsx("summary", { className: summaryClass, children: ["Starting stats & skills ", countText(readyCount, 7, "7 · all Auto")] }),
      u.jsx("p", { className: "text-[11px] text-stone-500 italic pt-1", children: "How she starts on day one: energy, mood, arousal, trust in you, annoyance, cooking and serving." }),
      u.jsx("div", { className: "space-y-1 pt-1", children: WW_EXACT_STATS.map(s => u.jsx(WWExactRow, { label: s.label, hint: s.hint, value: stats[s.id], min: 0, max: 100, step: 1, def: s.def, format: fmt0, onChange: v => setStat(s.id, v) }, s.id)) }),
      u.jsx("div", { className: "space-y-1 pt-1", children: WW_EXACT_SKILLS.map(s => u.jsx(WWExactRow, { label: s.label, hint: s.hint, value: skills[s.id], min: 0, max: 100, step: 1, def: s.def, format: fmt0, onChange: v => setSkill(s.id, v) }, s.id)) })
    ] }),
    u.jsxs("details", { className: "border-t border-stone-700 pt-2", children: [
      u.jsx("summary", { className: summaryClass, children: ["Hidden numbers ", countText(hidCount, 8, "8 · all Auto")] }),
      u.jsx("p", { className: "text-[11px] text-stone-500 italic pt-1", children: "Where she drifts toward, how fast she changes, how far she swings, and how strictly she was raised." }),
      u.jsx("div", { className: "space-y-1 pt-1", children: WW_EXACT_HIDDEN.map(h => u.jsx(WWExactRow, { label: h.label, hint: h.hint, value: hid[h.id], min: h.min, max: h.max, step: h.step, def: h.def, format: h.digits > 0 ? fmt2 : fmt0, onChange: v => setHid(h.id, v) }, h.id)) })
    ] }),
    u.jsxs("details", { className: "border-t border-stone-700 pt-2", children: [
      u.jsx("summary", { className: summaryClass, children: ["Inner currents — exact ", u.jsx("span", { className: "text-stone-600 normal-case", children: manualCurrents ? currents.length + " picked by hand" : "Auto" })] }),
      u.jsxs("div", { className: "space-y-2 pt-2", children: [
        u.jsxs("label", { className: "flex items-start gap-2 text-xs text-stone-300 cursor-pointer", children: [
          u.jsx("input", { type: "checkbox", checked: manualCurrents, onChange: ev => setManualCurrents(ev.target.checked), className: "accent-amber-500 mt-0.5" }),
          u.jsx("span", { children: "Pick her inner currents by hand. She gets exactly these (none if none are picked) instead of rolling them." })
        ] }),
        manualCurrents && u.jsx("div", { className: "flex flex-wrap gap-1.5", children: WW_EXACT_CURRENTS.map(c => {
          const on = currents.indexOf(c.id) >= 0;
          return u.jsx("button", { type: "button", onClick: () => toggleCurrent(c.id), title: c.hint, className: ["px-2.5 py-0.5 text-xs rounded-full border transition-colors", on ? "border-amber-500 bg-amber-900/40 text-amber-200" : "border-stone-600 bg-stone-800 text-stone-400 hover:border-stone-500"].join(" "), children: c.label }, c.id);
        }) })
      ] })
    ] })
  ] });
}
