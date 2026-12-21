<%*
const dropChance = 50;
const soloGuaranteedDrops = 2;
const categoryWeights = { equipment: 65, progression: 10, currency: 25 };
const defaultPartyLevel = 5;
// GM Core Table 10-9, Party Currency for four PCs at levels 1–20.
const partyCurrency = [40, 70, 120, 200, 320, 500, 720, 1000, 1400, 2000,
2800, 4000, 6000, 9000, 13000, 20000, 30000, 50000, 80000, 140000];
const rarityWeights = { common: 60, uncommon: 25, rare: 10, scarce: 4, unique: 1 };
const { vault, metadataCache } = tp.app;
const source = tp.config.target_file;
const files = vault.getMarkdownFiles();
const normalize = value => String(value ?? "").trim().toLowerCase();
const fieldKey = value => normalize(value).replace(/[^a-z]/g, "");
const field = (properties, names) => Object.entries(properties ?? {})
.find(([key]) => names.includes(fieldKey(key)))?.[1];
const essenceKey = value => normalize(value)
  .replace(/^essence\s*[-–—:]\s*|^essence\s+|\s+essence$/g, "")
  .trim();
function essenceEntries(value) {
  return (Array.isArray(value) ? value : [value])
    .flatMap(entry => String(entry ?? "").split(/[,;\r\n]+/))
    .map(entry => entry.trim().replace(/^\[\[|\]\]$/g, "").split("|")[0])
    .map(entry => essenceKey(entry.split("/").pop().replace(/\.md$/i, "")))
    .filter(Boolean);
}

const pick = values => values[Math.floor(Math.random() * values.length)];
function weightedKey(keys, weights) {
  const total = keys.reduce((sum, key) => sum + weights[key], 0);
  let ticket = Math.random() * total;
  return keys.find(key => {
    ticket -= weights[key];
    return ticket < 0;
  });
}

const isTrainingManual = (file, type) =>
/\b(?:training manuals?|manuals?|treatise|codex)\b/i.test(type + " " + file.path);

const rankOrder = ["iron", "bronze", "silver"];
const rankFields = ["rank", "tier"];
const rankValueFields = ["rankvalue", "ranklevel"];

function parseRank(rank, value) {
const match = normalize(rank).match(/^([a-z]+)(?:\s+(?:level\s+)?(\d+))?$/);
if (!match) return null;
const rawValue = String(match[2] ?? value ?? "").trim();
if (rawValue && !/^\d+$/.test(rawValue)) return null;
return { tier: match[1], value: rawValue ? Number(rawValue) : null };
}

function itemFits(itemRank, limit, minion = false) {
if (!itemRank) return false;
if (minion) return Boolean(limit?.tier) && itemRank.tier === limit.tier && itemRank.value == null;
if (itemRank.tier !== limit?.tier && itemRank.tier) {
const itemTier = rankOrder.indexOf(itemRank.tier);
const limitTier = rankOrder.indexOf(limit?.tier);
if (limit?.tier && !(itemTier >= 0 && limitTier >= 0 && itemTier < limitTier)) return false;
if (limit?.tier) return true;
}
return itemRank.value == null || (limit?.value != null && itemRank.value <= limit.value);
}

const equipment = [];
const essences = new Map();
const awakeningStones = [];
function lootGroup(segments) {
  const folder = segments[0] ?? "";
  if (["armor", "armour", "shields", "armor and shields", "armor & shields",
       "armour and shields", "armour & shields"].includes(folder)) return "armor & shields";
  return folder || "equipment";
}
for (const file of files) {
const [root, ...segments] = file.path.split("/").map(normalize);
const filename = segments.pop();
if (!["equipment", "essences"].includes(root)) continue;
if (segments.some(folder => /^weapon propert(?:y|ies)$/.test(folder))) continue;

const properties = metadataCache.getFileCache(file)?.frontmatter;
if (properties?.random_drop === false ||
    (/^wyrmtooth\b/i.test(file.basename) && properties?.random_drop !== true)) continue;

const type = fieldKey(properties?.type);
const typeForLoot = normalize(field(properties, ["loottype"]) ?? properties?.type);
const itemRank = field(properties, rankFields);
const itemValue = field(properties, rankValueFields);
const hasRank = Boolean(String(itemRank ?? "").trim());
const rank = hasRank ? parseRank(itemRank, itemValue)
  : String(itemValue ?? "").trim() ? null : { tier: null, value: null };
if (!rank) continue;

if (root === "essences") {
  const rarity = segments[0];
  if (Object.hasOwn(rarityWeights, rarity) && !segments.includes("forbidden")) {
    const key = essenceKey(file.basename);
    if (!essences.has(key)) essences.set(key, []);
    essences.get(key).push({ file, rank: hasRank ? rank : null, rarity });
  }
  continue;
}

if (fieldKey(typeForLoot) === "awakeningstone") {
  awakeningStones.push({ file, rank });
  continue;
}

const rarity = normalize(properties?.rarity);
if (!Object.hasOwn(rarityWeights, rarity) ||
    ["essence", "essences"].includes(type) || segments.includes("essences") ||
    /^essence\s*[-–—:]|\bessence\.md$/i.test(filename)) continue;

const isCreatureCore = fieldKey(typeForLoot) === "creaturecore";
const coreAttunements = isCreatureCore
  ? essenceEntries(field(properties, ["attunement", "essence"]) ??
      file.basename.match(/^creature core\s*[-–—:]\s*(.+)$/i)?.[1])
  : [];
equipment.push({
  file, rank, properties, segments, isCreatureCore, coreAttunements, isEnchantment: type === "enchantment",
  group: lootGroup(segments), rarity: isTrainingManual(file, typeForLoot) ? "uncommon" : rarity
});
}

const sourceProperties = metadataCache.getFileCache(source)?.frontmatter;
const dungeonLink = String(field(sourceProperties, ["dungeon"]) ?? "")
.trim().replace(/^\[\[|\]\]$/g, "").split("|")[0];
const dungeon = dungeonLink && metadataCache.getFirstLinkpathDest(dungeonLink, source.path);
const dungeonProperties = dungeon && metadataCache.getFileCache(dungeon)?.frontmatter;
const attunementFields = ["dungeonattunements", "dungeonattunement", "attunements", "attunement"];
const defaultAttunements = field(sourceProperties, attunementFields) ??
  field(dungeonProperties, attunementFields);
const attunementInput = await tp.system.prompt(
  "Dungeon attunements, separated by commas (e.g. Hunt, Fungus, Growth)",
  (Array.isArray(defaultAttunements) ? defaultAttunements : [defaultAttunements ?? ""]).join(", ")
);
if (attunementInput == null) return;
const dungeonEssences = essenceEntries(attunementInput);
const creatureEssenceFields = [
  ["primaryessence", "primaryessences", "primessence"],
  ["secondaryessence", "secondaryessences", "secessence"],
  ["associatedessence", "associatedessences", "assocessence"]
];

const input = await tp.system.prompt(
"Defeated foes or completed challenges, separated by commas. Repeat names for multiple foes. Optional rank override: name @ Iron 4."
);
const subjects = (input ?? "").split(/[,\r\n]+/).map(name => name.trim()).filter(Boolean);
if (!subjects.length) return;

const subjectNotes = new Map();
function readSubjectNote(name) {
const target = name.replace(/^\[\[|\]\]$/g, "").split("|")[0].replace(/\.md$/i, "");
const key = normalize(target);
if (subjectNotes.has(key)) return subjectNotes.get(key);

const pending = (async () => {
const matches = files.filter(file => normalize(file.basename) === key ||
normalize(file.path.replace(/\.md$/i, "")) === key);
if (matches.length !== 1) return { properties: [], tags: [] };

const file = matches[0];
const cache = metadataCache.getFileCache(file);
const properties = [cache?.frontmatter];
const content = await vault.cachedRead(file);
const statblocks = content.matchAll(/^[ \t]*\x60{3}statblock[^\r\n]*\r?\n([\s\S]*?)^[ \t]*\x60{3}/gm);
for (const [, yaml] of statblocks) {
try {
properties.push(tp.obsidian.parseYaml(yaml));
} catch {
// Keep using the note's other metadata if this statblock cannot be parsed.
}
}
const tags = [
  ...(cache ? tp.obsidian.getAllTags(cache) ?? [] : []),
  ...properties.flatMap(props => [field(props, ["tags"])].flat())
].flatMap(value => normalize(value).split(/[,\s]+/g))
  .map(tag => tag.replace(/^#/, ""));
return { properties, tags };

})();
subjectNotes.set(key, pending);
return pending;
}

const rankedSubjects = [];
for (const subject of subjects) {
const override = subject.match(/^(.*?)\s+@\s+(.+)$/);
const name = override ? override[1] : subject;
const note = await readSubjectNote(name);
const get = keys => note.properties.map(props => field(props, keys))
.find(value => String(value ?? "").trim());
const explicitRank = override && parseRank(override[2]);
if (override && !explicitRank) {
new tp.obsidian.Notice("Invalid rank override for " + name + ". Use a format like Iron 4.");
return;
}
const fallbackRank = field(sourceProperties, ["dungeonrank"]) ??
field(dungeonProperties, ["rank", "dungeonrank"]);
const noteRank = get(rankFields);
const limit = explicitRank || (noteRank
? parseRank(noteRank, get([...rankValueFields, "level"]))
: parseRank(fallbackRank));
// A Dungeon's rank supplies a tier, but never a subject's numeric cap.
if (limit && !explicitRank && !noteRank) limit.value = null;
const minion = note.tags.includes("creature/role/minion");
const solo = !minion && note.tags.includes("creature/role/solo");
const nonCreature = !minion && !solo && (
  ["hazard", "trap", "challenge"].includes(normalize(get(["type", "layout"]))) ||
  note.tags.some(tag => /^(?:hazard|trap|challenge)(?:\/|$)/.test(tag))
);
const creatureEssences = creatureEssenceFields.flatMap(keys => essenceEntries(get(keys)));
const essenceKeys = [...dungeonEssences, ...creatureEssences];
rankedSubjects.push({ limit, minion, solo, nonCreature, essenceKeys, creatureEssences });
}

const rewards = [];
const dungeonRank = normalize(field(sourceProperties, ["dungeonrank"]) ??
field(dungeonProperties, ["rank", "dungeonrank"]));

function wikiLink(file) {
const matches = files.filter(note => normalize(note.basename) === normalize(file.basename));
return matches.length === 1 ? "[[" + file.basename + "]]" :
"[[" + file.path.replace(/\.md$/i, "") + "|" + file.basename + "]]";
}

function silverReward(level) {
// One orb is worth 1.25%–3.75% of the four-PC currency budget.
const budget = partyCurrency[level - 1];
const minSilver = Math.round(budget * 0.125);
const maxSilver = Math.round(budget * 0.375);
const gp = (minSilver + Math.floor(Math.random() * (maxSilver - minSilver + 1))) / 10;
return { name: Math.random() < 0.75 ? "Coin Pouch" : "Gem", color: "silver",
category: "permanent", gp };
}

function equipmentReward({ file: item, rank, isCreatureCore }, rarity) {
const properties = metadataCache.getFileCache(item)?.frontmatter;
const type = normalize(field(properties, ["loottype"]) ?? properties?.type);
const descriptor = [type, item.path].join(" ").toLowerCase().replace(/[*-]+/g, " ");
let category = "equipment";
let color = "bronze";
if (isTrainingManual(item, type)) {
[category, color] = ["consumable", "violet"];
} else if (/\bquintessence\b/.test(descriptor)) {
[category, color] = ["quintessence", "azure"];
} else if (/\b(?:creature )?cores?\b/.test(type.replace(/[*-]+/g, " ")) ||
/\bcreature cores?\b/.test(descriptor)) {
[category, color] = ["creature-core", "gold"];
} else if (/\b(?:coins?|gems?|gemstones?|currency)\b/.test(descriptor)) {
[category, color] = ["currency", "silver"];
} else if (rarity === "unique" || /\b(?:unique|story|relics?)\b/.test(type)) {
[category, color] = ["relic", "orange"];
} else if (/\b(?:consumables?|alchemical|ingredients?|reagents?|potions?)\b/.test(descriptor)) {
[category, color] = ["consumable", "emerald"];
}
const gp = field(properties, ["gp", "pricegp", "costgp", "valuegp", "price", "cost"]);
const numericGp = String(gp ?? "").trim().match(/^(\d+(?:\.\d+)?)(?:\s*gp)?$/i);
return {
name: wikiLink(item), category: category === "consumable" ? "consumable" : "permanent", color,
rank: rank.tier ? [rank.tier, rank.value].filter(value => value != null).join(" ") : "",
gp: numericGp?.[1] ?? "???"
};
}

const baseItems = equipment.filter(item => !item.isEnchantment);
const baseTypes = new Map();
const armorGroups = new Map();

function baseKind(item) {
const { properties, segments } = item;
const explicit = normalize(properties?.equipment_type);
if (explicit) return explicit;
if (segments.includes("shields")) return "shield";
if (segments.includes("armor") || segments.includes("armour")) return "armor";
if (segments.includes("implements")) return "implement";
if (segments.includes("weapons")) return "weapon";
const type = normalize(properties?.type);
return ["weapon", "armor", "shield", "implement"].includes(type) ? type : "";
}

async function weaponMode(item) {
const explicit = normalize(item.properties?.weapon_mode);
if (explicit) return explicit;
if (!baseTypes.has(item.file.path)) {
const content = await vault.cachedRead(item.file);
const metadata = content.match(/^>[ \t]*\[!metadata\][^\r\n]*\r?\n>[ \t]*([^\r\n]*)/im)?.[1];
const mode = metadata?.split("•").map(part => normalize(part.replace(/\*/g, "")))
.find(part => part === "melee" || part === "ranged");
baseTypes.set(item.file.path, mode ?? "");
}
return baseTypes.get(item.file.path);
}

async function armorGroup(item) {
  const explicit = normalize(field(item.properties, ["armorgroup"]));
  if (explicit) return explicit;

  if (!armorGroups.has(item.file.path)) {
    const content = await vault.cachedRead(item.file);
    const group = content
      .replace(/[*_]/g, "")
      .match(/(?:^|[•|])[ \t]*(?:>[ \t]*)*(?:[-+][ \t]+)?armor group[ \t]*(?::|\|)[ \t]*([^\r\n•|]+)/im)?.[1];
    armorGroups.set(item.file.path, normalize(group));
  }
  return armorGroups.get(item.file.path);
}

async function compatibleBases(enchantment) {
  const { properties } = enchantment;
  const kind = normalize(properties?.applies_to);
  const weapon = normalize(properties?.weapon_mode);
  const armor = normalize(properties?.armor_mode);
  if (!["weapon", "armor", "shield", "implement"].includes(kind)) return [];
  if (weapon && (kind !== "weapon" || !["any", "melee", "ranged"].includes(weapon))) return [];
  if (armor && kind !== "armor") return [];

  const candidates = baseItems.filter(item => baseKind(item) === kind &&
    !/^unarmed(?:\b|$)/i.test(item.file.basename) && !item.properties?.enchantment);
  const mode = kind === "armor" ? armor : weapon;
  if (!mode || mode === "any") return candidates;

  const modes = await Promise.all(candidates.map(kind === "armor" ? armorGroup : weaponMode));
  return candidates.filter((item, index) => modes[index] === mode);
}

function enchantedReward(enchantment, base, rarity) {
const reward = equipmentReward(enchantment, rarity);
const baseName = base.file.basename.replace(/\s+\(Dungeon-Born\)$/i, "");
const basePath = base.file.path.replace(/\.md$/i, "");
return { ...reward, category: "permanent", color: "bronze", gp: "???",
name: "[[" + basePath + "|" + enchantment.file.basename + " " + baseName + "]]",
enchantment: wikiLink(enchantment.file) };
}

function renderTreasure(rewards) {
const lines = ["> [!tip]+ Treasure " + tp.date.now("MM.DD.YYYY"), ">"];
if (!rewards.length) {
lines.push("> The last of the purple-and-gold wisps fade without forming a treasure orb.");
return lines.join("\n");
}

const counts = new Map();
for (const { color } of rewards) counts.set(color, (counts.get(color) ?? 0) + 1);
const colors = [...counts].map(([color, count]) => count === 1 ? color : color + " ×" + count);
const orbText = rewards.length === 1
? "a softly glowing " + colors[0] + " orb"
: rewards.length + " softly glowing orbs (" + colors.join(", ") + ")";
const touch = rewards.length === 1
? "Touching the orb causes it to dissolve into harmless light, leaving behind:"
: "Touching the orbs causes them to dissolve into harmless light, leaving behind:";

lines.push("> As the encounter ends, the remaining purple-and-gold wisps circle one another before condensing into " +
orbText + " suspended just above the ground. " + touch, ">");
for (const { category, name, rank, gp, enchantment } of rewards) {
const rankField = rank ? " [rank::" + rank + "]" : "";
lines.push("> - " + category + "::" + name + rankField + " [gp::" + gp + "] [qty::001]" +
(enchantment ? " [enchantment::" + enchantment + "]" : ""));
}
return lines.join("\n");
}

async function rollReward({ limit, minion, essenceKeys, creatureEssences }) {
  const groups = new Map();
  const matchingBases = new Map();

  for (const item of equipment) {
    if (!itemFits(item.rank, limit, minion)) continue;
    if (item.isCreatureCore && !item.coreAttunements.some(key => creatureEssences.includes(key))) continue;
    if (item.isEnchantment) {
      const bases = (await compatibleBases(item)).filter(base => itemFits(base.rank, limit, minion));
      if (!bases.length) continue;
      matchingBases.set(item, bases);
    }

    if (!groups.has(item.group)) groups.set(item.group, new Map());
    const pool = groups.get(item.group);
    if (!pool.has(item.rarity)) pool.set(item.rarity, []);
    pool.get(item.rarity).push(item);
  }

  const defaultEssenceRank = parseRank(dungeonRank) ?? (limit?.tier
    ? { tier: limit.tier, value: null } : { tier: null, value: null });
  const essencePool = [];
  for (const key of essenceKeys) {
    const matches = essences.get(key) ?? [];
    const eligible = matches.filter(item => itemFits(item.rank ?? defaultEssenceRank, limit, minion));
    if (eligible.length !== 1) continue;
    const [item] = eligible;
    essencePool.push({ ...item, rank: item.rank ?? defaultEssenceRank });
  }

  const stones = awakeningStones.filter(item => itemFits(item.rank, limit, minion));
  const progressionRarities = [];
  if (stones.length) progressionRarities.push("uncommon");
  if (essencePool.length) progressionRarities.push("rare");

  const categories = [];
  if (groups.size) categories.push("equipment");
  if (progressionRarities.length) categories.push("progression");
  if (!minion) categories.push("currency");

  const category = weightedKey(categories, categoryWeights);
  if (category === "currency") {
    rewards.push({ color: "silver", generatedCurrency: true });
  } else if (category === "progression") {
    const rarity = weightedKey(progressionRarities, rarityWeights);
    if (rarity === "uncommon") {
      rewards.push({ ...equipmentReward(pick(stones), rarity), category: "consumable", color: "emerald" });
    } else {
      const item = pick(essencePool);
      rewards.push({ ...equipmentReward(item, item.rarity), category: "consumable", color: "crimson" });
    }
  } else if (category === "equipment") {
    const pool = pick([...groups.values()]);
    const rarity = weightedKey([...pool.keys()], rarityWeights);
    const item = pick(pool.get(rarity));
    rewards.push(item.isEnchantment
      ? enchantedReward(item, pick(matchingBases.get(item)), rarity)
      : equipmentReward(item, rarity));
  }
}

for (const subject of rankedSubjects) {
  if (subject.solo) {
    for (let drop = 0; drop < soloGuaranteedDrops; drop++) {
      await rollReward(subject);
    }
  }

  const attempts = subject.minion || subject.nonCreature ? 1 : 1 + Math.floor(Math.random() * 3);
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (Math.random() * 100 < dropChance) await rollReward(subject);
  }
}

let partyLevel;
if (rewards.some(reward => reward.generatedCurrency)) {
const configuredLevel = Number(field(sourceProperties, ["partylevel"]) ??
field(dungeonProperties, ["partylevel"]));
if (Number.isInteger(configuredLevel) && configuredLevel >= 1 && configuredLevel <= 20) {
partyLevel = configuredLevel;
} else {
const levelInput = await tp.system.prompt("PF2e party level (1–20)", String(defaultPartyLevel));
if (levelInput == null) return;
partyLevel = Number(levelInput);
if (!Number.isInteger(partyLevel) || partyLevel < 1 || partyLevel > 20) {
new tp.obsidian.Notice("Enter a party level from 1 to 20. No treasure was inserted.");
return;
}
}
}
const treasure = rewards.map(reward => reward.generatedCurrency ? silverReward(partyLevel) : reward);
tR += "\n\n" + renderTreasure(treasure) + "\n";
%>
