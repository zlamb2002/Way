// Match the game’s parent age calculation using the oldest child in the circle.
function familyParentAge(state, id, age, seed) {
  const circle = jn(state,id);
  if (circle) {
    for (const person of circle.persons) {
      if (QSe(state,circle,person) === "child") age = Math.max(age,exe(state,id,person));
    }
  }
  return age + Nl(seed,18,32);
}

// Only adapt the shared family dialogue selected for this conversation.
// The same source tables are still used by legacy games and visiting kin.
function familyLine(role, line) {
  if (role !== "sibling" && role !== "child") return line;
  const daughter = role === "child";
  const relative = daughter ? "father" : "brother";
  return line
    .replace("my stepbrother, not my father", daughter ? "my father, not my keeper" : "my brother, not my father")
    .replace("our parents", daughter ? "the family" : "our parents")
    .replace("whatever the blood says", "whatever happens")
    .replace("We're not blood.", "I know we're family.")
    .replace(/\b(?:step-?)?brother\b/gi, word => roleCase(word, relative))
    .replace(/\b(?:step-?)?sister\b/gi, word => roleCase(word, daughter ? "daughter" : "sister"));
}

function roleCase(word, replacement) {
  return /^[A-Z]/.test(word) ? replacement[0].toUpperCase()+replacement.slice(1) : replacement;
}

const familyVariants = {sibling:new WeakMap(), child:new WeakMap()};
function familyLines(role, value) {
  if (role !== "sibling" && role !== "child") return value;
  if (typeof value === "string") return familyLine(role, value);
  if (!value || typeof value !== "object") return value;
  const cache = familyVariants[role];
  if (cache.has(value)) return cache.get(value);
  const copy = Array.isArray(value) ? [] : {};
  cache.set(value,copy);
  for (const [key,item] of Object.entries(value)) copy[key] = familyLines(role,item);
  return copy;
}

// Reflections in this build bypass the family dialogue table.
function familyReflections(role, name, options) {
  if (role !== "sibling" && role !== "child") return options;
  const who = role === "child" ? "father" : "brother";
  const lines = {
    devoted:name + ' smiles. “You’re my ' + who + '. I know whose side you’re on.”',
    guarded:name + ' folds her arms. “Being my ' + who + ' doesn’t mean you know everything about me.”',
    taboo_charged:name + ' turns her cup between her hands. “We’re family. Sometimes I wish that made things simpler.”'
  };
  for (const option of options) {
    if (Object.hasOwn(lines,option.kind)) option.line = lines[option.kind];
  }
  return options;
}
