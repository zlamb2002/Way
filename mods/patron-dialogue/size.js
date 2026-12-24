// Patrons return by name with a fresh customer ID. Use the game's seeded
// hash so old saves and return visits agree without consuming simulation RNG.
const sizeLabels = ["Tiny", "Small", "Average", "Large", "Very large"];
function npcSize(person) {
  if (!person || person.age < 18) return null;
  const tags = person.generatedArchetype?.imageBase || "";
  if (/futanari/i.test(tags)) return /(large|huge|big) penis/i.test(tags) ? 3 : 1;
  if (person.sex === "f" || person.kinFemale || person.archetypeId || person.generatedArchetype) return null;
  if (person.penisSize != null) return person.penisSize;
  const roll = Pn("size:" + person.name, 0);
  return roll < .1 ? 0 : roll < .3 ? 1 : roll < .65 ? 2 : roll < .9 ? 3 : 4;
}

function SizeControl({settings}) {
  const state = ne(g => g.state), started = ne(g => g.started);
  if (settings.sfwMode || state.player.age < 18) return null;
  const rows = new Map();
  if (started) {
    for (const c of Object.values(state.characters)) {
      if (cY(state,c.id) >= 18 && npcSize(c) != null) rows.set("companion:"+c.id,c);
    }
    for (const [id,circle] of Object.entries(state.circles ?? {})) {
      for (const p of circle?.persons ?? []) {
        if (p.alive && exe(state,id,p) >= 18 && npcSize(p) != null) rows.set("kin:"+p.id,p);
      }
    }
    for (const p of [...state.patronRecords ?? [],...state.customers]) {
      if (!p.kinPersonId && npcSize(p) != null && OK(state,{kind:"patron",name:p.name}) >= 18)
        rows.set("patron:"+p.name,p);
    }
  }
  return u.jsxs("div", {children:[
    u.jsxs("label", {className:"flex flex-wrap items-center justify-between gap-3",children:[
      started ? "Your penis size" : "Starting penis size",
      u.jsx("select", {
        className:"bg-stone-900 text-amber-200 border border-stone-600 rounded px-2 py-2",
        value:(started ? state.player.penisSize : settings.playerSize) ?? 2,
        onChange:event => {
          const penisSize = Number(event.target.value);
          if (!started) return settings.set({playerSize:penisSize});
          ne.setState(g => ({state:{...g.state,player:{...g.state.player,penisSize}}}));
        },
        children:sizeLabels.map((label,value) => u.jsx("option",{value,children:label},value))
      })
    ]}),
    rows.size > 0 && u.jsxs("details",{className:"text-xs text-stone-400 mt-2",children:[
      u.jsx("summary",{children:"Adult NPC sizes"}),
      Array.from(rows,([key,p]) => u.jsx("div",{children:p.name+" — "+sizeLabels[npcSize(p)]},key))
    ]})
  ]});
}

function rememberSize(state, encounter, patron) {
  const wife = w(state), last = wife.lastPatronContext, size = npcSize(patron);
  if (size == null || patron.kinPersonId || !(OK(state,{kind:"patron",name:patron.name}) >= 18) || sw(state) !== "spouse" ||
      !(cY(state,state.primaryCharacterId) >= 18) || state.player.age < 18 ||
      last?.createdAtSlot !== state.slot || last.patronName !== encounter.customerName ||
      last.maxStage !== "sex_patron" || !["patron_satisfied","patron_climax"].includes(last.endReason) ||
      encounter.wasPressuredIntoStage || encounter.coercedSinceSlot != null ||
      encounter.pressureLevel > 0 || encounter.pretextOblivious || sO(encounter,patron) !== "good") return state;
  const recentSizes = [...wife.relationship.recentSizes ?? [],size].slice(-5);
  return W(state,c => ({...c,relationship:{...c.relationship,recentSizes}}));
}

// This is a character preference, evaluated against her recent experiences.
function prefersLarger(state,id) {
  const size = state.player.penisSize ?? 2;
  return size <= 1 && !(state.player.age < 18) && cY(state,id) >= 18 &&
    independentWife(state,id) &&
    (state.characters[id].relationship.recentSizes ?? []).filter(n => n >= 3).length >= 3;
}

function sizeLimited(state,scene) {
  return ["sex","sex_rough","anal"].includes(scene.contact.act) && prefersLarger(state,$s(state));
}

function sizeRemark(state,guest) {
  if (dt.getState().sfwMode || patronTone() === "off") return "";
  const tiny = state.player.penisSize === 0 ? "tiny" : "small";
  if (patronTone() === "teasing") return guest ?
    "“Still want me to compare you with "+guest+", love?”" :
    "“I’ve grown rather fond of bigger men, love. Try your hands.”";
  return guest ? "“Next to "+guest+", you look positively "+tiny+", husband. I know which I prefer.”" :
    "“I’m used to bigger men now. That "+tiny+" thing won’t get me there. Use your hands.”";
}

function sizeFeedback(state,scene) {
  const line = sizeRemark(state);
  if (!line || scene.sizeRemarkMade) return state;
  return j({...state,activeScene:{...state.activeScene,sex:{...scene,sizeRemarkMade:true}}},Gt(state).name+" says, "+line);
}
