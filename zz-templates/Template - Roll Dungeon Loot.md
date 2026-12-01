<%*
const dropChance = 40;
const silverChanceWithinDrop = 25;
const defaultPartyLevel = 5;
// GM Core Table 10-9, Party Currency for four PCs at levels 1–20.
const partyCurrency = [40, 70, 120, 200, 320, 500, 720, 1000, 1400, 2000,
  2800, 4000, 6000, 9000, 13000, 20000, 30000, 50000, 80000, 140000];
const essenceChanceWithinRare = 25;
const offAttunementChance = 5;
const rarityWeights = { common: 60, uncommon: 25, rare: 10, scarce: 4, unique: 1 };
const { vault, metadataCache } = tp.app;
const source = tp.config.target_file;
const files = vault.getMarkdownFiles();
const normalize = value => String(value ?? "").trim().toLowerCase();
const fieldKey = value => normalize(value).replace(/[^a-z]/g, "");
const field = (properties, names) => Object.entries(properties ?? {})
  .find(([key]) => names.includes(fieldKey(key)))?.[1];
const distinct = values => [...new Map(values.map(value => [normalize(value), value])).values()];
const essenceNames = value => distinct((Array.isArray(value) ? value : [value])
  .flatMap(entry => String(entry ?? "").split(/[,;\r\n]+/))
  .map(entry => entry.trim().replace(/^\[\[(?:[^|\]]*\|)?([^\]]+)\]\]$/, "$1")
    .split("/").pop().replace(/^essence\s*[-–—:]\s*|\s+essence$/gi, "").trim())
  .filter(Boolean));
const pick = values => values[Math.floor(Math.random() * values.length)];
const isTrainingManual = (file, type) =>
  /\b(?:training manuals?|manuals?|treatise|codex)\b/i.test(type + " " + file.path);

const pools = new Map(Object.keys(rarityWeights).map(rarity => [rarity, []]));
for (const file of files) {
  const [root, ...segments] = file.path.split("/").map(normalize);
  const filename = segments.pop();
  if (root !== "equipment" || /^wyrmtooth\b/i.test(file.basename) ||
      segments.some(folder => /^weapon propert(?:y|ies)$/.test(folder))) continue;

  const properties = metadataCache.getFileCache(file)?.frontmatter;
  const rarity = normalize(properties?.rarity);
  if (!pools.has(rarity)) continue;

  const type = fieldKey(properties?.type);
  if (["essence", "essences"].includes(type) || segments.includes("essences") ||
      /^essence\s*[-–—:]|\bessence\.md$/i.test(filename)) continue;

  const typeForLoot = normalize(field(properties, ["loottype"]) ?? properties?.type);
  pools.get(isTrainingManual(file, typeForLoot) ? "uncommon" : rarity).push(file);
}

const sourceProperties = metadataCache.getFileCache(source)?.frontmatter;
const attunementFields = ["dungeonattunements", "dungeonattunement", "attunements", "attunement"];
const dungeonLink = String(field(sourceProperties, ["dungeon"]) ?? "")
  .trim().replace(/^\[\[|\]\]$/g, "").split("|")[0];
const dungeon = dungeonLink && metadataCache.getFirstLinkpathDest(dungeonLink, source.path);
const dungeonProperties = dungeon && metadataCache.getFileCache(dungeon)?.frontmatter;
const localAttunements = essenceNames(field(sourceProperties, attunementFields));
const defaultAttunements = localAttunements.length
  ? localAttunements : essenceNames(field(dungeonProperties, attunementFields));
const attunementInput = await tp.system.prompt(
  "Dungeon attunements, separated by commas (e.g. Fungus, Hunt, Growth)",
  defaultAttunements.join(", ")
);
if (attunementInput == null) return;
const attunements = essenceNames(attunementInput);
if (!attunements.length) {
  new tp.obsidian.Notice("Enter at least one Dungeon attunement to roll loot.");
  return;
}

const input = await tp.system.prompt(
  "Defeated foes or completed challenges, separated by commas. Repeat names for multiple foes."
);
const subjects = (input ?? "").split(/[,\r\n]+/).map(name => name.trim()).filter(Boolean);
if (!subjects.length) return;

const attunementKeys = new Set(attunements.map(normalize));
const creatureFields = [
  ["primaryessence", "primaryessences", "primessence"],
  ["secondaryessence", "secondaryessences", "secessence"],
  ["associatedessence", "associatedessences", "assocessence"]
];
const creaturePools = new Map();
async function offAttunementPool(subject) {
  const name = subject.replace(/^\[\[|\]\]$/g, "").split("|")[0];
  const key = normalize(name);
  if (creaturePools.has(key)) return creaturePools.get(key);

  const matches = files.filter(file => normalize(file.basename) === key ||
    normalize(file.path.replace(/\.md$/i, "")) === key);
  const creature = matches.length === 1 ? matches[0] : null;
  const properties = creature && metadataCache.getFileCache(creature)?.frontmatter;
  let names = creatureFields.flatMap(keys => essenceNames(field(properties, keys)));

  if (creature) {
    const content = await vault.cachedRead(creature);
    const labels = /^[ \t]*(?:>[ \t]*)?(?:[-*][ \t]+)?\*{0,2}(?:Primary|Secondary|Associated) Essences?\*{0,2}[ \t]*:?[ \t]*\*{0,2}[ \t]*([^*\s][^\r\n]*)$/gim;
    names = names.concat([...content.matchAll(labels)].flatMap(match => essenceNames(match[1])));

    const statblocks = content.matchAll(/^\s*\x60{3}statblock[^\r\n]*\r?\n([\s\S]*?)^\s*\x60{3}/gm);
    for (const [, yaml] of statblocks) {
      try {
        const block = tp.obsidian.parseYaml(yaml);
        names = names.concat(creatureFields.flatMap(keys => essenceNames(field(block, keys))));
      } catch {
        // A malformed statblock does not prevent the Dungeon roll.
      }
    }
  }

  const pool = distinct(names).filter(value => !attunementKeys.has(normalize(value)));
  creaturePools.set(key, pool);
  return pool;
}

const available = [...pools].filter(([rarity, items]) => rarity === "rare" || items.length);
const totalWeight = available.reduce((sum, [rarity]) => sum + rarityWeights[rarity], 0);
const rewards = [];
const dungeonRank = normalize(field(sourceProperties, ["dungeonrank"]) ??
  field(dungeonProperties, ["rank", "dungeonrank"]));

function wikiLink(file) {
  const matches = files.filter(note => normalize(note.basename) === normalize(file.basename));
  return matches.length === 1 ? "[[" + file.basename + "]]" :
    "[[" + file.path.replace(/\.md$/i, "") + "|" + file.basename + "]]";
}

function essenceLink(essence) {
  const name = essence + " Essence";
  const matches = files.filter(file => normalize(file.basename) === normalize(name) ||
    fieldKey(file.basename) === fieldKey("Essence " + essence));
  return matches.length === 1 ? wikiLink(matches[0]) : name;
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

function equipmentReward(item, rarity) {
  const properties = metadataCache.getFileCache(item)?.frontmatter;
  const type = normalize(field(properties, ["loottype"]) ?? properties?.type);
  const descriptor = [type, item.path].join(" ").toLowerCase().replace(/[_-]+/g, " ");
  let category = "equipment";
  let color = "bronze";
  if (isTrainingManual(item, type)) {
    [category, color] = ["consumable", "violet"];
  } else if (/\bquintessence\b/.test(descriptor)) {
    [category, color] = ["quintessence", "azure"];
  } else if (/\b(?:creature )?cores?\b/.test(type.replace(/[_-]+/g, " ")) ||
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
    rank: normalize(properties?.rank), gp: numericGp?.[1] ?? "???"
  };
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
  for (const { category, name, rank, gp } of rewards) {
    const rankField = rank ? " [rank::" + rank + "]" : "";
    lines.push("> - " + category + "::" + name + rankField + " [gp::" + gp + "] [qty::001]");
  }
  return lines.join("\n");
}

for (const subject of subjects) {
  const roll = 1 + Math.floor(Math.random() * 100);
  if (roll > dropChance) continue;

  if (Math.random() * 100 < silverChanceWithinDrop) {
    rewards.push({ color: "silver", generatedCurrency: true });
    continue;
  }

  let ticket = Math.random() * totalWeight;
  for (const [rarity, items] of available) {
    ticket -= rarityWeights[rarity];
    if (ticket >= 0) continue;

    if (rarity === "rare" && (!items.length || Math.random() * 100 < essenceChanceWithinRare)) {
      const offAttunements = Math.random() * 100 < offAttunementChance
        ? await offAttunementPool(subject) : [];
      const essence = pick(offAttunements.length ? offAttunements : attunements);
      rewards.push({
        category: "permanent", color: "crimson", name: essenceLink(essence),
        rank: dungeonRank, gp: "???"
      });
    } else {
      rewards.push(equipmentReward(pick(items), rarity));
    }
    break;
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
