const { MarkdownRenderer, MarkdownRenderChild, ItemView, Plugin, parseYaml } = require("obsidian");

const PF2_LAYOUT = /pathfinder\s*(?:2e|second edition)|\bpf\s*2e\b/i;
const DUNGEON_LAYOUT = /^basic\s+dungeon\s+layout$/i;
const DUNGEON_GROUPS = {
    traits: "Traits", actions: "Actions", bonus_actions: "Bonus Actions",
    reactions: "Reactions", legendary_actions: "Legendary Actions", spells: "Spells"
};
const NOTE_TYPE = new Map([["pf2eMonster", "Creature"], ["pf2eHazard", "Hazard"]]);
const TRAIT_FIELD = /^(rare|trait)_?\d+$/i;
const CREATURE_TYPES = new Set("aberration animal astral beast celestial construct dragon elemental ethereal fey fiend fungus giant humanoid monitor ooze plant spirit undead".split(" "));
const ATTRIBUTES = ["Str", "Dex", "Con", "Int", "Wis", "Cha"];

function scalar(value) {
    if (typeof value === "number") return String(value);
    if (typeof value === "string") return value.trim();
    // Unquoted Obsidian wikilinks in legacy frontmatter parse as nested arrays.
    if (Array.isArray(value) && value.length === 1 &&
        Array.isArray(value[0]) && value[0].length === 1) {
        return "[[" + scalar(value[0][0]) + "]]";
    }
    return "";
}

function label(value) {
    const text = scalar(value);
    const wiki = /^!?\[\[([^\]]+)\]\]$/.exec(text);
    if (wiki) return wiki[1].split("|").at(-1).split("/").at(-1).replace(/\.md$/i, "");
    const link = /^\[([^\]]+)\]\(.+\)$/.exec(text);
    return link ? link[1] : text;
}

function key(value) {
    return label(value).toLowerCase();
}

function mapping(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

function parseBlock(source) {
    // Quote bare wiki and Markdown links used as scalar values by exporter templates.
    const input = source.replace(
        /^([ \t]*(?:-[ \t]+)?[\w]+:[ \t]+)(!?\[\[[^\r\n]+?\]\]|!?\[[^\r\n\]]*\]\([^\r\n]+\))([ \t]*(?:#.*)?)$/gm,
        (_, prefix, value, suffix) => prefix + JSON.stringify(value) + suffix
    );
    // Older Dungeon notes use a bare dash to mark an empty Languages field.
    const yaml = /^layout:[ \t]*Basic[ \t]+Dungeon[ \t]+Layout[ \t]*(?:#.*)?\r?$/im.test(input)
        ? input.replace(/^(languages:[ \t]+)-([ \t]*(?:#.*)?)(?=\r?$)/gim, '$1"-"$2')
        : input;
    const data = parseYaml(yaml);
    if (!mapping(data)) throw new Error("Expected a YAML mapping");
    return data;
}

function blockSources(markdown) {
    const sources = [];
    let fence;
    for (const line of markdown.split(/\r?\n/)) {
        const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
        if (!fence) {
            if (match) fence = { marker: match[1], statblock: match[2].trim() === "statblock", lines: [] };
        } else if (match && match[1][0] === fence.marker[0] &&
            match[1].length >= fence.marker.length && !match[2].trim()) {
            if (fence.statblock) sources.push(fence.lines.join("\n"));
            fence = undefined;
        } else if (fence.statblock) {
            fence.lines.push(line);
        }
    }
    if (fence?.statblock) sources.push(fence.lines.join("\n"));
    return sources;
}

function isPF2(data, frontmatter = {}) {
    const layout = scalar(data.layout);
    if (layout && !PF2_LAYOUT.test(layout)) return false;
    return Boolean(PF2_LAYOUT.test(layout) || NOTE_TYPE.get(data.noteType) ||
        NOTE_TYPE.get(frontmatter.noteType) || /^(?:creature|hazard)\s+[+-]?\d+$/i.test(scalar(data.level)) ||
        Object.keys(data).some(field => TRAIT_FIELD.test(field)) ||
        ("armorclass" in data && ("abilities_mid" in data || "abilityMods" in data)));
}

function isDungeon(data) {
    return DUNGEON_LAYOUT.test(scalar(data.layout));
}

function normalize(data, frontmatter, fallbackName) {
    const name = scalar(data.name ?? frontmatter.name ?? frontmatter.title) || fallbackName;
    if (isDungeon(data)) return { ...data, name, level: scalar(data.level ?? frontmatter.level) };
    const type = NOTE_TYPE.get(data.noteType) || NOTE_TYPE.get(frontmatter.noteType) ||
        (/^hazard\b/i.test(scalar(data.level)) ? "Hazard" : "Creature");
    const level = scalar(data.level ?? frontmatter.level);
    const normalized = { ...data, name, level: /^[+-]?\d+$/.test(level) ? type + " " + level : level || type };
    if (type === "Hazard") {
        const complex = traits(data).some(({ trait }) => key(trait) === "complex") ||
            (Array.isArray(frontmatter.tags) && frontmatter.tags.includes("complex"));
        const declared = key(data.hazard ?? data.complexity);
        normalized.hazard = ["simple", "complex"].includes(declared) ? declared : complex ? "complex" : "simple";
    }
    return normalized;
}

function entries(value, fallback = "") {
    if (scalar(value)) return [{ name: fallback, desc: scalar(value) }];
    return (Array.isArray(value) ? value : [value]).flatMap(entry => {
        if (mapping(entry)) {
            const desc = scalar(entry.desc ?? entry.description);
            const name = scalar(entry.name) || (desc ? fallback : "");
            return name || desc ? [{ name, desc }] : [];
        }
        const desc = scalar(entry);
        return desc ? [{ name: fallback, desc }] : [];
    });
}

function stat(value, alternate, name) {
    const rows = entries(value).filter(row => row.desc || row.name);
    return rows.length ? rows : entries(alternate, name);
}

function signed(value) {
    const text = scalar(value);
    return /^\d+$/.test(text) ? "+" + text : text;
}

function list(value) {
    return Array.isArray(value) ? value.map(scalar).filter(Boolean).join(", ") : scalar(value);
}

function bonuses(value) {
    if (mapping(value)) return Object.entries(value);
    if (!Array.isArray(value)) return [];
    return value.flatMap(entry => mapping(entry) ?
        (entry.name ? [[entry.name, entry.value ?? entry.modifier ?? entry.desc]] : Object.entries(entry)) : []);
}

function printBonuses(pairs, boldLabels = false) {
    return pairs.flatMap(([name, value]) => {
        const amount = signed(value);
        if (!amount) return [];
        const visible = name.charAt(0).toUpperCase() + name.slice(1);
        return [(boldLabels ? bold(visible) : visible) + " " + amount];
    }).join(", ");
}

function abilityEntries(value, name) {
    return entries(value, name).map(row => ({ ...row, ability: true }));
}

function dungeonRows(data) {
    const detail = (name, value) => {
        const desc = list(value);
        return desc && !/^[-–—]$/.test(desc) ? [{ name, desc }] : [];
    };
    const values = pairs => pairs.flatMap(([name, value]) =>
        scalar(value) ? [bold(name) + " " + scalar(value)] : []).join(", ");
    const rows = {
        overview: [
            ...detail("Primary Essence", data.prim_essence),
            ...detail("Secondary Essences", data.sec_essence),
            ...detail("Associated Essences", data.assoc_essence),
            ...detail("Senses", data.senses),
            ...detail("Languages", data.languages),
            ...detail("Skills", values(bonuses(data.skillsaves))),
            ...detail("Ability Scores", Array.isArray(data.stats) &&
                values(ATTRIBUTES.map((name, index) => [name, data.stats[index]]))),
            ...detail("FAGE Stats", mapping(data.fage_stats) ? values(bonuses(data.fage_stats)) : data.fage_stats)
        ],
        defenses: [
            ...detail("AC", data.ac),
            ...detail("HP", data.hp),
            ...detail("Saves", values(bonuses(data.saves))),
            ...detail("Vulnerabilities", data.damage_vulnerabilities),
            ...detail("Resistances", data.damage_resistances),
            ...detail("Damage Immunities", data.damage_immunities),
            ...detail("Condition Immunities", data.condition_immunities)
        ],
        movement: [...detail("Speed", data.speed), ...detail("Initiative", signed(data.modifier))]
    };
    for (const [field, title] of Object.entries(DUNGEON_GROUPS)) {
        rows[field] = entries(data[field], field === "spells" ? "" : title)
            .map(row => ({ ...row, dungeonDice: true }));
    }
    return rows;
}

function makeRows(data) {
    const attributeMap = new Map(bonuses(data.attributes).map(([name, value]) => [key(name).slice(0, 3), value]));
    const abilityMods = Array.isArray(data.abilityMods) ? data.abilityMods :
        ATTRIBUTES.map(name => data[name.toLowerCase()] ?? attributeMap.get(name.toLowerCase()));
    const modifiers = printBonuses(ATTRIBUTES.map((name, index) => [name, abilityMods[index]]), true);
    const hazard = /^Hazard\b/i.test(data.level);
    const defense = entries(data.armorclass, "AC");
    if (!defense.length) {
        const saveMap = new Map(bonuses(data.saves).map(([name, value]) => [key(name).slice(0, 3), value]));
        const ac = [scalar(data.ac), scalar(data.acNote)].filter(Boolean).join(" ");
        const saves = printBonuses([
            ["Fort", data.fort ?? saveMap.get("for")],
            ["Ref", data.ref ?? saveMap.get("ref")],
            ["Will", data.will ?? saveMap.get("wil")]
        ], true);
        const text = [ac ? "**AC** " + ac : "", saves].filter(Boolean).join("; ");
        if (text) defense.push({ name: "", desc: text });
    }

    const hp = [scalar(data.hp), scalar(data.hpNote)].filter(Boolean).join(" ");
    const healthDetails = [["Hardness", data.hardness], ["Immunities", data.immunities],
        ["Weaknesses", data.weaknesses], ["Resistances", data.resistances]]
        .flatMap(([name, value]) => list(value) ? [bold(name) + " " + list(value)] : []);
    const health = [hp ? "**HP** " + hp : "", ...healthDetails].filter(Boolean).join("; ");
    if (hazard) {
        const complex = data.hazard === "complex";
        const stealth = entries(data.stealth ?? data.perception, "Stealth").map(row => {
            const exported = /^Stealth DC ([+-]?\d+)$/i.exec(row.name);
            if (!exported) return row;
            const value = Number(exported[1]);
            const detail = signed(row.desc) === signed(data.modifier) ? "" : row.desc;
            return {
                name: "Stealth",
                desc: [complex ? signed(value) : "DC " + value, detail].filter(Boolean).join(" ")
            };
        });
        if (!stealth.length && scalar(data.modifier)) {
            const modifier = Number(data.modifier);
            if (Number.isFinite(modifier)) {
                stealth.push({ name: "Stealth", desc: complex ? signed(modifier) : "DC " + (modifier + 10) });
            }
        }
        const top = abilityEntries(data.abilities_top);
        const rest = [...abilityEntries(data.abilities_mid), ...abilityEntries(data.attacks), ...abilityEntries(data.abilities_bot)];
        const matches = (row, name) => key(row.name).replace(/[*_]/g, "") === name;
        const disable = entries(data.disable, "Disable").concat(rest.filter(row => matches(row, "disable")));
        return {
            overview: [...stealth, ...entries(data.description, "Description"), ...top],
            defense: [
                ...disable,
                ...defense,
                ...stat(data.health, health),
                ...rest.filter(row => !["disable", "routine", "reset"].some(name => matches(row, name)))
            ],
            routine: [...abilityEntries(data.routine, "Routine"), ...rest.filter(row => matches(row, "routine"))],
            reset: [...abilityEntries(data.reset, "Reset"), ...rest.filter(row => matches(row, "reset"))]
        };
    }
    const perception = [signed(data.modifier), list(data.senses)].filter(Boolean).join("; ");
    const skills = Array.isArray(data.skills) && data.skills.some(entry => mapping(entry) && "desc" in entry) ?
        entries(data.skills, "Skills") :
        entries(printBonuses(bonuses(data.skills)) || list(data.skills), "Skills");
    const speed = typeof data.speed === "number" ? data.speed + " feet" : list(data.speed);

    return {
        overview: [
            ...stat(data.perception, perception || undefined, "Perception"),
            ...entries(list(data.languages), "Languages"),
            ...skills,
            ...entries(modifiers),
            ...entries(list(data.items), "Items"),
            ...abilityEntries(data.abilities_top)
        ],
        defense: [
            ...defense,
            ...stat(data.health, health),
            ...abilityEntries(data.abilities_mid)
        ],
        offense: [
            ...entries(speed, "Speed"),
            ...abilityEntries(data.attacks),
            ...abilityEntries(data.spellcasting, "Spells"),
            ...abilityEntries(data.abilities_bot)
        ]
    };
}

function traits(data) {
    const pairs = Object.keys(data).filter(field => TRAIT_FIELD.test(field))
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const result = [];
    const seen = new Set();
    const add = (value, kind) => {
        const trait = scalar(value);
        const id = key(trait);
        if (id && !seen.has(id) && !(kind === "rarity" && id === "common")) {
            seen.add(id);
            result.push({ trait, kind: kind === "rarity" ? id.replace(/[^a-z]/g, "") || "rarity" : kind });
        }
    };
    for (const field of pairs.filter(field => /^rare/i.test(field))) add(data[field], "rarity");
    add(data.rarity, "rarity");
    add(data.alignment, "alignment");
    add(data.size, "size");
    for (const field of pairs.filter(field => /^trait/i.test(field))) add(data[field], "trait");
    const extra = scalar(data.traits) ? [scalar(data.traits)] : data.traits;
    if (Array.isArray(extra)) {
        for (const trait of extra) add(trait, "trait");
    }
    return result;
}

function bold(name) {
    if (!name || name.startsWith("**")) return name;
    return "**" + name + "**";
}

function rowMarkdown({ name, desc }) {
    const markdown = [bold(name), desc].filter(Boolean).join(desc.startsWith("\n") ? "" : " ");
    // Keep the label and action together when the icon plugin replaces the inline code.
    return markdown.replace(/(\S)[ \t]*(`pf2:[^`\r\n]+`)/gi, "$1&ensp;$2");
}

const DICE_FORMULA = "(?:\\d*d\\d+|\\d+)(?:\\s*[+-]\\s*(?:\\d*d\\d+|\\d+))*";
const DUNGEON_DICE = new RegExp("^dice:\\s*(" + DICE_FORMULA + ")(?:\\|[^\\r\\n]*)?$", "i");
const DAMAGE_TYPES = "acid|bleed|bludgeoning|chaotic|cold|electricity|evil|fire|force|good|lawful|mental|negative|piercing|poison|positive|slashing|sonic|spirit|vitality|void";

function damageRolls(text) {
    const typedDamage = new RegExp(
        "\\b(" + DICE_FORMULA + ")\\s+(?:persistent\\s+)?(" + DAMAGE_TYPES + ")\\b", "gi"
    );
    return Array.from(text.matchAll(typedDamage), match => ({
        start: match.index,
        end: match.index + match[1].length,
        formula: match[1].replace(/\s/g, ""),
        type: (/persistent/i.test(match[0]) ? "persistent " : "") + match[2].toLowerCase()
    }));
}

function standaloneAbilityRolls(text, typedDamage) {
    const formulas = new RegExp("\\b" + DICE_FORMULA + "\\b", "gi");
    return Array.from(text.matchAll(formulas)).flatMap(match => {
        const formula = match[0].replace(/\s/g, "");
        if (!/d/i.test(formula)) return [];
        const end = match.index + match[0].length;
        const typed = typedDamage.some(part =>
            (match.index >= part.start && end <= part.end) ||
            (part.formula.toLowerCase() === formula.toLowerCase() &&
                text[match.index - 1] === "(" && /^\)\s*$/.test(text.slice(end, part.start)) &&
                part.start > end));
        return typed ? [] : [{ text: "Roll " + formula, label: "Roll ability dice", parts: [{ formula, type: "" }] }];
    });
}

function rollDice(formula, random = Math.random) {
    let total = 0;
    const dice = [];
    for (const match of formula.matchAll(/([+-]?)(?:(\d*)d(\d+)|(\d+))/gi)) {
        const sign = match[1] === "-" ? -1 : 1;
        if (match[4] !== undefined) {
            total += sign * Number(match[4]);
            continue;
        }
        const count = Number(match[2] || 1);
        const sides = Number(match[3]);
        if (!Number.isSafeInteger(count) || !Number.isSafeInteger(sides) || count > 1000 || sides < 1) {
            throw new Error("Dice formula is out of range.");
        }
        for (let index = 0; index < count; index++) {
            const value = 1 + Math.floor(random() * sides);
            dice.push(sign * value);
            total += sign * value;
        }
    }
    return { total, detail: dice.length ? "[" + dice.join(", ") + "]" : "" };
}

function statblockRolls(text, name) {
    const rolls = [];
    const damage = /\bDamage\b/i.exec(text);
    if (/^(?:melee|ranged)\b/i.test(name)) {
        const attackText = damage ? text.slice(0, damage.index) : text;
        const attack = /[+−-]\s*\d+(?=\s|\[|\(|$)/.exec(attackText);
        if (attack) rolls.push({
            start: attack.index, text: attack[0], label: "Roll attack",
            parts: [{ formula: "1d20" + attack[0].replace(/\s/g, "").replace("−", "-"), type: "" }]
        });
    } else if (/^skills\b/i.test(name)) {
        for (const match of text.matchAll(/[+−-]\s*\d+\b/g)) {
            rolls.push({
                start: match.index, text: match[0], label: "Roll skill check",
                parts: [{ formula: "1d20" + match[0].replace(/\s/g, "").replace("−", "-"), type: "" }]
            });
        }
    }
    if (/^(?:ac|fort(?:itude)?|ref(?:lex)?|will|saves?)\b/i.test(name || text.trim())) {
        const savePattern = /\b(Fort(?:itude)?|Ref(?:lex)?|Will)\s*:?\s*([+−-]\s*\d+|0)\b/gi;
        for (const match of text.matchAll(savePattern)) {
            const modifier = match[2].replace(/\s/g, "").replace("−", "-");
            rolls.push({
                start: match.index + match[0].lastIndexOf(match[2]),
                text: match[2],
                label: "Roll " + match[1] + " save",
                parts: [{ formula: "1d20" + (modifier === "0" ? "+0" : modifier), type: "" }]
            });
        }
    }
    if (damage && /^(?:melee|ranged)\b/i.test(name)) {
        const parts = damageRolls(text.slice(damage.index + damage[0].length));
        if (parts.length) rolls.push({ start: damage.index, text: damage[0], label: "Roll damage", parts });
    }
    return rolls;
}

function addRollControls(el, row) {
    const name = row.name.replace(/[*_]/g, "").trim();
    if (!row.dungeonDice && !row.ability && name && !/^(?:skills|melee|ranged|ac|fort(?:itude)?|ref(?:lex)?|will|saves?)\b/i.test(name)) return;
    const doc = el.ownerDocument;
    const walker = doc.createTreeWalker(el, 4);
    const nodes = [];
    let text = "";
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        nodes.push({ node, start: text.length });
        text += node.data;
    }
    const inlineDice = row.dungeonDice ? nodes.flatMap(({ node }) => {
        const code = node.parentElement.closest("code");
        const formula = code?.textContent.trim().match(DUNGEON_DICE)?.[1];
        if (!formula || !/d/i.test(formula) || code.closest("a, button, pre")) return [];
        return [{ code, formula: formula.replace(/\s/g, "") }];
    }) : [];
    const rolls = row.dungeonDice ? [] : statblockRolls(text, name);
    const abilityDamage = row.ability && !rolls.some(roll => roll.label === "Roll damage")
        ? damageRolls(text) : [];
    const hasAbilityDamage = abilityDamage.some(({ formula }) => /d/i.test(formula));
    const standalone = row.ability
        ? standaloneAbilityRolls(text, hasAbilityDamage ? abilityDamage : damageRolls(text)) : [];
    if (!rolls.length && !hasAbilityDamage && !standalone.length && !inlineDice.length) return;
    const output = el.createEl("output", { cls: "pf2-statblock__roll-result", attr: { "aria-live": "polite" } });
    const makeButton = roll => {
        const button = doc.createElement("button");
        button.type = "button";
        button.className = "pf2-statblock__roll";
        button.textContent = roll.text;
        const formulas = roll.parts.map(part => [part.formula, part.type].filter(Boolean).join(" ")).join(" + ");
        button.title = roll.label + " (" + formulas + ")";
        button.setAttribute("aria-label", button.title);
        button.addEventListener("click", () => {
            try {
                output.textContent = roll.parts.map(({ formula, type }) => {
                    const { total, detail } = rollDice(formula);
                    return [total, type, "(" + [formula, detail].filter(Boolean).join(" ") + ")"].filter(Boolean).join(" ");
                }).join(" + ");
            } catch (error) {
                output.textContent = error.message;
            }
        });
        return button;
    };
    for (const { code, formula } of inlineDice) {
        code.replaceWith(makeButton({ text: formula, label: "Roll dice", parts: [{ formula, type: "" }] }));
    }
    if (row.dungeonDice) return;
    const abilityRolls = hasAbilityDamage
        ? [{ text: "Roll damage", label: "Roll damage", parts: abilityDamage }, ...standalone]
        : standalone;
    for (const roll of abilityRolls) {
        const button = makeButton(roll);
        button.classList.add("pf2-statblock__ability-roll");
        output.before(button);
    }
    for (const { node, start } of nodes) {
        const end = start + node.length;
        if (node.parentElement.closest("a, button, code")) continue;
        const fragment = doc.createDocumentFragment();
        let cursor = start;
        for (const roll of rolls.filter(roll => roll.start >= start && roll.start + roll.text.length <= end)) {
            fragment.append(text.slice(cursor, roll.start));
            fragment.append(makeButton(roll));
            cursor = roll.start + roll.text.length;
        }
        if (cursor === start) continue;
        fragment.append(text.slice(cursor, end));
        node.replaceWith(fragment);
    }
}

function portraitMarkdown(token) {
    const text = scalar(token);
    if (text.startsWith("![[") || text.startsWith("![")) return text;
    if (text.startsWith("[[") || /^\[[^\]]*\]\(/.test(text)) return "!" + text;
    if (/^https?:\/\/\S+$/i.test(text)) return "![](<" + text.replace(/[<>]/g, encodeURIComponent) + ">)";
    if (!/[\[\]\r\n]/.test(text)) return "![[" + text + "]]";
    return "";
}

function trackerRecord(record) {
    if (!record) return null;
    const { block, path } = record;
    if (!isDungeon(block)) return block;

    const portrait = scalar(block.token) || scalar(block.image) || scalar(block.art);
    // The tracker accepts plain paths, wikilinks and web URLs for its token.
    const markdownLink = /^!?\[[^\]]*\]\(<?([^<>]+?)>?\)$/.exec(portrait);
    return { ...block, path, token: markdownLink?.[1] ?? portrait };
}

function creatureFacets(block) {
    const badges = traits(block);
    const explicitTypes = Array.isArray(block.type) ? block.type : [block.type];
    const validTypes = explicitTypes.map(key).filter(Boolean);
    const traitTypes = badges.filter(badge => badge.kind === "trait").map(badge => key(badge.trait));
    const level = /(?:^|\s)([+-]?\d+)$/.exec(block.level)?.[1];
    return {
        rarity: badges.find(badge => ["uncommon", "rare", "unique"].includes(badge.kind))?.kind || "common",
        size: key(block.size),
        types: [...new Set([...validTypes, ...traitTypes.filter(type => CREATURE_TYPES.has(type))])],
        level: level === undefined ? "" : String(Number(level))
    };
}

const BESTIARY_VIEW = "pf2e-bestiary-search";

class BestiarySearch {
    constructor(plugin, contentEl) {
        this.plugin = plugin;
        this.contentEl = contentEl;
        this.filters = {};
    }

    onOpen() {
        this.contentEl.addClass("pf2-bestiary-search");
        const controls = this.contentEl.createDiv({ cls: "pf2-bestiary-search__filters" });
        const nameLabel = controls.createEl("label", { text: "Creature name" });
        this.query = nameLabel.createEl("input", { type: "search", placeholder: "Search by name or alias" });
        this.query.addEventListener("input", () => this.renderResults());
        for (const [key, title] of [["rarity", "Rarity"], ["size", "Size"], ["type", "Type"], ["level", "Level"]]) {
            const field = controls.createEl("label", { text: title }).createEl("select");
            field.addEventListener("change", () => this.renderResults());
            this.filters[key] = field;
        }
        this.status = this.contentEl.createEl("p", { attr: { "aria-live": "polite" } });
        this.results = this.contentEl.createDiv({ cls: "pf2-bestiary-search__results" });
        const actions = this.contentEl.createDiv({ cls: "pf2-bestiary-search__actions" });
        actions.createEl("button", { text: "Back to results" }).addEventListener("click", () => {
            this.showResults();
            this.lastResult?.focus();
        });
        this.detail = this.contentEl.createDiv();
        this.actions = actions;
        this.controls = controls;
        this.unsubscribe = this.plugin.api.onUpdated(() => this.refresh());
        this.refresh();
        this.showResults();
    }

    refresh() {
        this.creatures = [];
        for (const [path, { blocks, aliases }] of this.plugin.files) {
            for (const block of blocks) {
                if (/^Hazard\b/i.test(block.level)) continue;
                this.creatures.push({ path, block, aliases, ...creatureFacets(block) });
            }
        }
        this.creatures.sort((a, b) => a.block.name.localeCompare(b.block.name, undefined, { numeric: true }) || a.path.localeCompare(b.path));
        for (const [key, field] of Object.entries(this.filters)) {
            const previous = field.value;
            const values = [...new Set(this.creatures.flatMap(creature => key === "type" ? creature.types : [creature[key]]).filter(Boolean))];
            values.sort(key === "level" ? (a, b) => Number(a) - Number(b) : (a, b) => a.localeCompare(b));
            field.replaceChildren();
            field.createEl("option", { text: "Any", value: "" });
            for (const value of values) {
                field.createEl("option", { text: value.charAt(0).toUpperCase() + value.slice(1), value });
            }
            if (values.includes(previous)) field.value = previous;
        }
        this.renderResults();
    }

    renderResults() {
        const query = key(this.query.value);
        const { rarity, size, type, level } = this.filters;
        const matches = this.creatures.filter(creature =>
            (!query || [creature.block.name, ...creature.aliases].some(name => key(name).includes(query))) &&
            (!rarity.value || creature.rarity === rarity.value) &&
            (!size.value || creature.size === size.value) &&
            (!type.value || creature.types.includes(type.value)) &&
            (!level.value || creature.level === level.value));
        this.status.textContent = this.plugin.ready ? matches.length + (matches.length === 1 ? " creature" : " creatures") : "Indexing creatures…";
        this.results.replaceChildren();
        this.lastResult = null;
        const showMore = start => {
            const end = Math.min(start + 100, matches.length);
            for (const { block, path } of matches.slice(start, end)) {
                const button = this.results.createEl("button", { cls: "pf2-bestiary-search__result", attr: { title: path } });
                button.createSpan({ text: label(block.name) });
                button.createSpan({ text: block.level });
                button.addEventListener("click", () => this.showCreature(block, path, button));
            }
            if (end < matches.length) {
                const more = this.results.createEl("button", { text: "Show more creatures" });
                more.addEventListener("click", () => {
                    more.remove();
                    showMore(end);
                    this.results.children[start + 100]?.focus();
                });
            }
        };
        showMore(0);
    }

    showCreature(block, path, button) {
        this.lastResult = button;
        this.controls.hidden = this.status.hidden = this.results.hidden = true;
        this.actions.hidden = this.detail.hidden = false;
        this.statblock = new StatblockView(this.detail, this.plugin, path, block);
        this.statblock.load();
        this.actions.querySelector("button").focus();
    }

    showResults() {
        this.statblock?.unload();
        this.statblock = null;
        this.controls.hidden = this.status.hidden = this.results.hidden = false;
        this.actions.hidden = this.detail.hidden = true;
    }

    onClose() {
        this.unsubscribe?.();
        this.statblock?.unload();
        this.contentEl.replaceChildren();
    }
}

class BestiarySidebar extends ItemView {
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
    }

    getViewType() { return BESTIARY_VIEW; }
    getDisplayText() { return "PF2e Bestiary"; }
    getIcon() { return "skull"; }

    async onOpen() {
        this.search = new BestiarySearch(this.plugin, this.contentEl);
        this.search.onOpen();
    }

    async onClose() {
        this.search?.onClose();
    }
}

class StatblockView extends MarkdownRenderChild {
    constructor(container, plugin, sourcePath, data) {
        super(container);
        this.plugin = plugin;
        this.sourcePath = sourcePath;
        this.data = data;
    }

    onload() {
        this.render().catch(error => {
            if (this.containerEl.isConnected) {
                this.containerEl.createDiv({ cls: "pf2-statblock-error", text: "PF2e Bestiary Blocks: " + error.message });
            }
        });
    }

    async render() {
        const data = this.data;
        const dungeon = isDungeon(data);
        const renderMarkdown = (text, el) =>
            MarkdownRenderer.render(this.plugin.app, text, el, this.sourcePath, this);
        const block = this.containerEl.createEl("article", { cls: dungeon ? "pf2-statblock pf2-statblock--dungeon" : "pf2-statblock" });
        this.block = block;
        const header = block.createEl("header", { cls: "pf2-statblock__header" });
        header.createSpan({ cls: "pf2-statblock__name", text: label(data.name) });
        const level = dungeon ? [label(data.rank), data.level && "Level " + data.level].filter(Boolean).join(" · ") : data.level;
        if (level) header.createSpan({ cls: "pf2-statblock__level", text: level });

        const allTraits = dungeon
            ? [data.size, data.type, data.subtype, data.encounter_role].flatMap((value, index) =>
                (Array.isArray(value) ? value : [value]).filter(scalar)
                    .map(trait => ({ trait: scalar(trait), kind: index === 0 ? "size" : "trait" })))
            : traits(data);
        if (/^Hazard\b/i.test(data.level) && data.hazard === "complex" && !allTraits.some(({ trait }) => key(trait) === "complex")) {
            allTraits.unshift({ trait: "Complex", kind: "trait" });
        }
        const pending = [];
        if (allTraits.length) {
            const strip = block.createDiv({ cls: "pf2-statblock__traits" });
            for (const { trait, kind } of allTraits) {
                const badge = strip.createDiv({ cls: "pf2-statblock__trait", attr: { "data-kind": kind } });
                if (trait.startsWith("[[")) pending.push(renderMarkdown(trait, badge));
                else badge.textContent = trait;
            }
        }

        const token = dungeon
            ? scalar(data.token) || scalar(data.image) || scalar(data.art)
            : scalar(data.token ?? data.image ?? data.art);
        const image = !/^Hazard\b/i.test(data.level) && token && portraitMarkdown(token);
        const body = block.createDiv({ cls: "pf2-statblock__body" });
        if (image) {
            const portrait = body.createDiv({ cls: "pf2-statblock__portrait" });
            pending.push(renderMarkdown(image, portrait).then(() => this.bindPortrait(portrait)));
        }

        for (const [kind, rows] of Object.entries(dungeon ? dungeonRows(data) : makeRows(data))) {
            if (!rows.length) continue;
            const section = body.createDiv({ cls: "pf2-statblock__section", attr: { "data-section": kind } });
            if (dungeon && DUNGEON_GROUPS[kind]) {
                section.createEl("h4", { cls: "pf2-statblock__group-title", text: DUNGEON_GROUPS[kind] });
            }
            for (const row of rows) {
                const el = section.createDiv({ cls: "pf2-statblock__row" });
                pending.push(renderMarkdown(rowMarkdown(row), el).then(() => {
                    if (el.isConnected && el.ownerDocument.createTreeWalker) addRollControls(el, row);
                }));
            }
        }
        const source = scalar(data.sourcebook ?? data.source);
        if (source) pending.push(renderMarkdown(source, block.createEl("footer", { cls: "pf2-statblock__source" })));
        await Promise.all(pending);
    }

    bindPortrait(portrait) {
        const show = () => {
            const img = portrait.querySelector("img");
            if (!img || this.preview || !portrait.isConnected) return;
            const doc = portrait.ownerDocument;
            const win = doc.defaultView;
            const url = img.currentSrc || img.src;
            if (!url) return;
            const preview = doc.body.createDiv({ cls: "pf2-statblock-art-preview", attr: { "aria-hidden": "true" } });
            this.preview = preview;
            const picture = preview.createEl("img", { attr: { src: url, alt: "" } });
            const rect = portrait.getBoundingClientRect();
            const width = Math.min(460, win.innerWidth - 24);
            const height = Math.min(460, win.innerHeight - 24);
            picture.style.width = width - 18 + "px";
            picture.style.maxHeight = height - 18 + "px";
            picture.style.objectFit = "contain";
            const left = rect.left >= width + 20 ? rect.left - width - 8 : rect.right + 8;
            preview.style.left = Math.max(12, Math.min(left, win.innerWidth - width - 12)) + "px";
            preview.style.top = Math.max(12, Math.min(rect.top, win.innerHeight - height - 12)) + "px";
            preview.style.width = width + "px";
        };
        const hide = () => this.hidePortrait();
        const addImageFocus = () => {
            if (portrait.querySelector("img")) portrait.tabIndex = 0;
        };
        addImageFocus();
        const observer = new portrait.ownerDocument.defaultView.MutationObserver(addImageFocus);
        observer.observe(portrait, { childList: true, subtree: true });
        this.register(() => observer.disconnect());
        this.registerDomEvent(portrait, "mouseenter", show);
        this.registerDomEvent(portrait, "mouseleave", hide);
        this.registerDomEvent(portrait, "focus", show);
        this.registerDomEvent(portrait, "blur", hide);
        this.registerDomEvent(portrait, "keydown", event => { if (event.key === "Escape") hide(); });
        this.registerDomEvent(portrait.ownerDocument.defaultView, "resize", hide);
        this.registerDomEvent(portrait.ownerDocument, "scroll", hide, { capture: true, passive: true });
    }

    hidePortrait() {
        this.preview?.remove();
        this.preview = null;
    }

    onunload() {
        this.hidePortrait();
        this.block?.remove();
    }
}

module.exports = class PF2eStatblocks extends Plugin {
    onload() {
        this.files = new Map();
        this.openViews = new WeakMap();
        this.ready = false;
        this.stopped = false;
        this.revisions = new Map();
        this.listeners = new Set();
        this.resolvedListeners = new Set();
        this.whenReady = new Promise(resolve => { this.resolveReady = resolve; });

        this.registerMarkdownCodeBlockProcessor("statblock", this.processBlock.bind(this));
        this.app.workspace.trigger("parse-style-settings");
        this.registerEvent(this.app.metadataCache.on("changed", (file, text, cache) => {
            if (this.update(file, text, cache) && this.ready) this.notify();
        }));
        this.registerEvent(this.app.vault.on("delete", file => {
            this.invalidate(file.path);
            if (this.files.delete(file.path)) this.notify();
        }));
        this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
            this.invalidate(oldPath);
            const deleted = this.files.delete(oldPath);
            if (deleted) this.notify();
            if (file.extension === "md") void this.index(file).then(() => this.notify());
        }));

        this.registerView(BESTIARY_VIEW, leaf => new BestiarySidebar(leaf, this));
        this.addCommand({ id: "search-bestiary", name: "Search bestiary", callback: () => void this.openBestiary() });

        // Expose the Fantasy Statblocks v4 methods the tracker uses.
        this.api = {
            render: (creature, container, display) => {
                const path = scalar(creature?.path);
                const target = creature?.name ?? display;
                const block = this.files.get(path)?.blocks.find(entry => key(entry.name) === key(target));
                const match = block ? { path, block } : this.lookupRecord(target);
                const name = display || creature?.name || match?.block.name;
                const data = { ...creature, ...match?.block, name };
                container.classList.add("pf2-statblock-combatant");
                const view = new StatblockView(container, this, match?.path ?? path, normalize(data, {}, "Creature"));
                this.openViews.get(container)?.unload();
                this.openViews.set(container, view);
                view.load();
                return view;
            },
            getVersion: () => ({ major: 4, minor: 0, patch: 0 }),
            getBestiary: () => this.bestiary(),
            getBestiaryCreatures: () => [...this.bestiary().values()],
            getBestiaryNames: () => [...this.bestiary().keys()],
            hasCreature: name => Boolean(this.lookup(name)),
            getCreatureFromBestiary: name => this.lookup(name),
            getCreature: async name => { await this.whenReady; return this.lookup(name); },
            isResolved: () => this.ready,
            onResolved: callback => {
                if (this.ready) callback();
                else this.resolvedListeners.add(callback);
                return () => this.resolvedListeners.delete(callback);
            },
            onUpdated: callback => {
                this.listeners.add(callback);
                return () => this.listeners.delete(callback);
            }
        };
        if (!window.FantasyStatblocks) {
            window.FantasyStatblocks = this.api;
            this.ownsAPI = true;
            this.connectTracker();
            this.app.workspace.trigger("fantasy-statblocks:loaded");
        }
        this.register(() => {
            this.stopped = true;
            this.resolveReady();
            this.restoreTracker?.();
            if (window.FantasyStatblocks === this.api) delete window.FantasyStatblocks;
        });
        this.registerEvent(this.app.workspace.on("layout-change", () => this.connectTracker()));
        this.app.workspace.onLayoutReady(() => {
            if (this.stopped) return;
            this.connectTracker();
            void this.indexVault();
            void this.getBestiaryLeaf().catch(error => console.error("Could not open the PF2e Bestiary sidebar", error));
        });
    }

    getBestiaryLeaf() {
        if (!this.bestiaryLeafTask) {
            this.bestiaryLeafTask = this.ensureBestiaryLeaf().finally(() => {
                this.bestiaryLeafTask = null;
            });
        }
        return this.bestiaryLeafTask;
    }

    async ensureBestiaryLeaf() {
        const workspace = this.app.workspace;
        const existing = workspace.getLeavesOfType(BESTIARY_VIEW);
        const rightLeaves = existing.filter(leaf => leaf.getRoot() === workspace.rightSplit);
        const trackerLeaf = workspace.getLeavesOfType("initiative-tracker-view")
            .find(leaf => leaf.getRoot() === workspace.rightSplit);
        const tabs = trackerLeaf?.parent;
        let leaf = tabs && rightLeaves.find(candidate => candidate.parent === tabs);
        if (!leaf && tabs && Array.isArray(tabs.children)) {
            leaf = workspace.createLeafInParent(tabs, tabs.children.length);
            await leaf.setViewState({ type: BESTIARY_VIEW, active: false });
        }
        if (!leaf) leaf = rightLeaves[0];
        if (!leaf && !existing.length && typeof workspace.ensureSideLeaf === "function") {
            leaf = await workspace.ensureSideLeaf(BESTIARY_VIEW, "right", {
                split: false, active: false, reveal: false
            });
        }
        if (!leaf) {
            leaf = workspace.getRightLeaf(false);
            if (!leaf) return null;
            await leaf.setViewState({ type: BESTIARY_VIEW, active: false });
        }
        for (const previous of existing) {
            if (previous !== leaf) previous.detach();
        }
        return leaf;
    }

    async openBestiary() {
        const leaf = await this.getBestiaryLeaf();
        if (!leaf || this.stopped) return;
        await this.app.workspace.revealLeaf(leaf);
        leaf.view.search?.query.focus();
    }

    connectTracker() {
        if (!this.ownsAPI) return;
        const tracker = this.app.plugins?.plugins?.["pf2e-initiative-tracker"];
        if (this.connectedTracker === tracker) return;
        this.restoreTracker?.();
        this.restoreTracker = null;
        this.connectedTracker = tracker;
        if (!tracker || tracker.canUseStatBlocks !== false || typeof tracker.openCombatant !== "function") return;
        // Older tracker builds gate the shared API behind Fantasy Statblocks' plugin ID.
        const existing = Object.getOwnPropertyDescriptor(tracker, "canUseStatBlocks");
        if (existing && !existing.configurable) return;
        const getter = () => window.FantasyStatblocks === this.api;
        Object.defineProperty(tracker, "canUseStatBlocks", { configurable: true, get: getter });
        this.restoreTracker = () => {
            if (Object.getOwnPropertyDescriptor(tracker, "canUseStatBlocks")?.get !== getter) return;
            if (existing) Object.defineProperty(tracker, "canUseStatBlocks", existing);
            else delete tracker.canUseStatBlocks;
        };
    }

    invalidate(path) {
        const revision = (this.revisions.get(path) ?? 0) + 1;
        this.revisions.set(path, revision);
        return revision;
    }

    async index(file) {
        const path = file.path;
        const revision = this.invalidate(path);
        try {
            const text = await this.app.vault.cachedRead(file);
            if (!this.stopped && this.revisions.get(path) === revision) {
                this.update(file, text, this.app.metadataCache.getFileCache(file));
            }
        } catch (error) {
            if (this.app.vault.getAbstractFileByPath(path)) console.warn("PF2e Bestiary Blocks could not index", path, error);
        }
    }

    async indexVault() {
        const files = this.app.vault.getMarkdownFiles().filter(file => {
            const cache = this.app.metadataCache.getFileCache(file);
            return !cache?.sections || cache.frontmatter?.statblock ||
                cache.sections.some(section => section.type === "code");
        });
        for (let offset = 0; offset < files.length && !this.stopped; offset += 24) {
            await Promise.all(files.slice(offset, offset + 24).map(file => this.index(file)));
        }
        if (this.stopped) return;
        this.ready = true;
        this.resolveReady();
        for (const callback of this.resolvedListeners) callback();
        this.resolvedListeners.clear();
        if (this.ownsAPI) this.app.workspace.trigger("fantasy-statblocks:bestiary:resolved");
        this.notify();
    }

    update(file, text, cache) {
        this.invalidate(file.path);
        const frontmatter = cache?.frontmatter ?? {};
        const blocks = [];
        for (const source of blockSources(text)) {
            try {
                const data = parseBlock(source);
                if ((isDungeon(data) || isPF2(data, frontmatter)) && (data.name || data.level || data.ac !== undefined ||
                    data.hp !== undefined || data.armorclass || data.attacks)) {
                    blocks.push(normalize(data, frontmatter, file.basename));
                }
            } catch {
                // A malformed block reports its own error when opened.
            }
        }
        if (!blocks.length && (frontmatter.statblock === true || frontmatter.statblock === "frontmatter") &&
            (isDungeon(frontmatter) || isPF2(frontmatter))) {
            blocks.push(normalize(frontmatter, frontmatter, file.basename));
        }
        if (!blocks.length) {
            return this.files.delete(file.path);
        }
        this.files.set(file.path, { blocks, aliases: [file.basename, ...(Array.isArray(frontmatter.aliases) ? frontmatter.aliases : [frontmatter.aliases])] });
        return true;
    }

    notify() {
        for (const callback of this.listeners) callback();
        if (this.ownsAPI) this.app.workspace.trigger("fantasy-statblocks:bestiary:updated");
    }

    bestiary() {
        const result = new Map();
        for (const [path, { blocks }] of this.files) {
            for (const block of blocks) {
                if (!result.has(block.name)) result.set(block.name, trackerRecord({ block, path }));
            }
        }
        return result;
    }

    lookup(name, sourcePath = "") {
        return trackerRecord(this.lookupRecord(name, sourcePath));
    }

    lookupRecord(name, sourcePath = "", accepts = () => true) {
        const target = key(name);
        if (!target) return null;
        const wikiTarget = /^!?\[\[([^|\]]+)/.exec(scalar(name));
        const dest = (wikiTarget?.[1] ?? label(name)).split("#")[0];
        const linked = sourcePath && this.app.metadataCache.getFirstLinkpathDest(dest, sourcePath);
        const matchRecord = record => record?.blocks.find(block => accepts(block) && key(block.name) === target);
        const linkedRecord = linked && this.files.get(linked.path);
        if (linkedRecord) {
            const block = matchRecord(linkedRecord) || linkedRecord.blocks.find(accepts);
            if (block) return { path: linked.path, block };
        }
        let alias;
        for (const [path, record] of this.files) {
            const block = matchRecord(record);
            if (block) return { path, block };
            if (!alias && record.aliases.some(value => key(value) === target)) {
                const accepted = record.blocks.find(accepts);
                if (accepted) alias = { path, block: accepted };
            }
        }
        return alias ?? null;
    }

    async processBlock(source, el, ctx) {
        try {
            const data = parseBlock(source);
            const frontmatter = this.app.metadataCache.getCache(ctx.sourcePath)?.frontmatter ?? {};
            const dungeon = isDungeon(data);
            const isInline = dungeon || isPF2(data, frontmatter);
            const reference = data.monster ?? (data.creature ?? (data.name && Object.keys(data).length === 1 ? data.name : undefined));
            const explicitOtherLayout = scalar(data.layout) && !dungeon && !PF2_LAYOUT.test(scalar(data.layout));
            if (explicitOtherLayout || (!isInline && !reference)) {
                el.createDiv({ cls: "pf2-statblock-error", text: "This statblock needs a Pathfinder 2e layout, Basic Dungeon Layout, or a bestiary reference." });
                return;
            }

            let resolved = data;
            let renderPath = ctx.sourcePath;
            if (reference) {
                await this.whenReady;
                if (this.stopped) return;
                const match = this.lookupRecord(reference, ctx.sourcePath,
                    block => !data.layout || dungeon === isDungeon(block));
                if (!match) throw new Error("Could not find " + label(reference));
                const base = match.block;
                renderPath = match.path;
                resolved = { ...base, ...data, name: data.name === reference ? base.name : data.name ?? base.name };
            }
            const fileName = ctx.sourcePath.split("/").at(-1)?.replace(/\.md$/i, "") || "Statblock";
            ctx.addChild(new StatblockView(el, this, renderPath, normalize(resolved, frontmatter, fileName)));
        } catch (error) {
            el.createDiv({ cls: "pf2-statblock-error", text: "PF2e Bestiary Blocks: " + error.message });
        }
    }
};
