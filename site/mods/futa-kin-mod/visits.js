// Inlined inside the December game module so these hooks can call its native
// visit, location, log and family-event helpers without exporting them.
function KIN_AVAILABLE(state) {
  const room = "taproom", owner = state.primaryCharacterId;
  if (state.pendingEvent || Qe(state) !== room || me(state) !== room ||
      !["service", "last_call"].includes(state.phase)) return [];
  return sx(state).filter(({of, person}) =>
    of === owner && Ln(state, hv(state, person.id)) === room &&
    !U9(state, person.id)?.talked);
}

function KIN_BUTTONS(state, dispatch) {
  return KIN_AVAILABLE(state).map(({of, person}) => u.jsx(Et, {
    label: "Sit with " + person.name,
    description: Qp(state, of, person) + " is in the taproom. Bring " +
      state.characters[of].name + " over to sit with " + (person.sex === "f" ? "her." : "him."),
    onClick: () => dispatch({type: "kin_sit_with", personId: person.id})
  }, "kin_" + person.id));
}

function KIN_SIT(state, id) {
  const visitor = KIN_AVAILABLE(state).find(v => v.person.id === id);
  if (!visitor) return state;
  const {of, person} = visitor;
  const name = state.characters[of].name;
  const who = Qp(state, of, person).replace(/^(Her|His) /, word => word.toLowerCase());
  const next = j({
    ...state,
    visitingPeople: state.visitingPeople.map(v => v.personId === id ? {...v, talked:true} : v)
  }, "You bring " + name + " over to sit with " + who + ".");
  if (next.pendingEvent) return next;
  const [moment] = Oyn(next, [person], of);
  return moment ? {...next, pendingEvent:qFe(moment, [])} :
    j(next, person.name + " and " + name + " talk a while about nothing much, and the cup goes down slowly.");
}

function KIN_SYNC(state) {
  if (!["service", "last_call"].includes(state.phase)) return state;
  for (const visit of state.visitingPeople || []) {
    if (visit.kinSeated) continue;
    const person = jn(state, visit.of)?.persons.find(p => p.id === visit.personId);
    if (!person || !["m", "f"].includes(person.sex) ||
        Ln(state, hv(state, person.id)) !== "taproom") continue;
    // Use the regular patron template for both sexes as the original mod
    // expects. The game's women-only template restricts patrons to drinks.
    const patron = {
      ...Ku(state.slot, state.customers.map(c => c.name), [], state.tavernReputation, state, "kin"),
      name:person.name, kinPersonId:person.id, kinOf:visit.of,
      kinFemale:person.sex === "f", kinGen:person.generation ?? 0,
      stayTimer:Math.max(60, visit.leaveAtSlot - state.slot), maxRounds:4
    };
    state = Zi(state, patron, "taproom");
    state = {...state, visitingPeople:state.visitingPeople.map(v =>
      v.personId === person.id ? {...v, kinSeated:true} : v)};
  }
  return state;
}

function KIN_LEAVE(state, id) {
  return {...state, customers:state.customers.map(c =>
    c.kinPersonId === id && c.status !== "gone" ? {...c, status:"leaving"} : c)};
}
