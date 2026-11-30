# PF2e Bestiary Blocks

An Obsidian plugin for PF2e creature and hazard statblocks. It reads the `statblock` YAML emitted by PF2e Exporter and existing notes using Pathfinder 2e layouts. The default layout follows the Monster Core statblock hierarchy with a compact title, colored traits, and rules between the overview, defenses, and offenses. Source credits and token art are displayed when provided.

## Install

1. Close Obsidian or disable Fantasy Statblocks in your vault.
2. Extract the `pf2e-bestiary-blocks` folder into your vault's `.obsidian/plugins/` directory. The files should be at `.obsidian/plugins/pf2e-bestiary-blocks/main.js`, `manifest.json`, and `styles.css`.
3. Open or reload Obsidian and enable **PF2e Bestiary Blocks** under **Settings → Community plugins**. Keep Fantasy Statblocks disabled in this vault because both plugins register the `statblock` code fence.
4. Enable **Pathfinder 2E Action Icons** to render `pf2:1`, `pf2:2`, `pf2:3`, `pf2:0`, `pf2:r`, and `pf2:p` as icons. The action codes are readable inline code when that plugin is disabled.
5. Open an exported note in Reading view or Live Preview. You can also copy the block from [Example.md](Example.md) into a vault note.

Keep the default PF2e Exporter actor and hazard templates in Foundry. Existing exports using those templates can be used directly. Exporter column settings are ignored in favor of the responsive book-style layout.

The community **PF2e Statblocks** plugin by Tyler Pixley can stay enabled. It uses the `pf2e-stats` fence. PF2e Bestiary Blocks uses the `statblock` fence produced by PF2e Exporter. If you installed the earlier build over the community plugin, reinstall the community plugin to restore its original files.

## Vault notes and other plugins

Inline PF2e blocks can use the exporter's fields, including `rare_03`, numbered `trait_XX`, `abilityMods`, `armorclass`, `health`, `abilities_top`, `abilities_mid`, `attacks`, and `abilities_bot`. Markdown stays active in descriptive rows. Use `layout: Basic Pathfinder 2e Layout` when the data format otherwise does not identify itself as PF2e.

Use `monster: "Creature Name"` or `monster: "[[Path/Creature Note]]"` inside another `statblock` fence to reuse an indexed creature, with optional field overrides. The index reads PF2e blocks from the vault and recognizes PF2e frontmatter records marked `statblock: true` or `statblock: frontmatter`. It provides a subset of the Fantasy Statblocks v4 bestiary API for initiative tools, including lookup by name and the original `ac`, `hp`, and `modifier` fields. Settings, imported bestiary records saved inside Fantasy Statblocks, custom layout definitions, dice integrations, and other RPG systems are outside this replacement's scope.

## Search and preview creatures

Click the skull tab at the top of the right sidebar, alongside the Initiative Tracker when it is open there. **PF2e Bestiary Blocks: Search bestiary** in the Command Palette also opens that tab. Search by name or alias and combine rarity, size, creature type, and exact-level filters. Unmarked rarity is Common. Click a result to read its statblock. Hover over the artwork or focus it with Tab to enlarge it. Press Escape while focused to dismiss the artwork preview.

PF2e Initiative Tracker can open the indexed statblock when you click a named combatant. For renamed combatants, keep the original bestiary creature as the source and change the display name in the tracker.

## Customize the look

Create a CSS snippet under `.obsidian/snippets/` and enable it in **Settings → Appearance → CSS snippets**. For example:

```css
body .pf2-statblock {
    --pf2-font-size: 0.95rem;
    --pf2-trait-bg: #45332a;
    --pf2-portrait-display: none;
    --pf2-source-display: none;
}

.theme-dark .pf2-statblock {
    --pf2-surface: #24211d;
    --pf2-ink: #f2e9da;
    --pf2-rule: #a89a87;
    --pf2-link: #a6d1b1;
}
```

See `styles.css` for the complete variables and selectors. Section hooks are `[data-section="overview"]`, `[data-section="defense"]`, and `[data-section="offense"]`.

- [Fantasy Statblocks](https://github.com/obsidian-ttrpg-community/fantasy-statblocks)
- [PF2e Exporter](https://github.com/MostTornBrain/pf2e-md-exporter)
- [Pathfinder 2E Action Icons](https://github.com/thiagocoutinhor/pf2-action-icons)

### GM Core hazard layout

Hazards use the same typography and trait badges as creatures. The first section contains Stealth and Description, followed by Disable, defenses and triggered actions, then separate Routine and Reset sections when present. Complex hazards show a Complex trait badge. Hazard artwork is omitted.

PF2e Exporter hazard blocks use this layout automatically. Existing Markdown notes with `cssclass: pf2e,pf2e-hazard` may use standalone headings, lists and admonitions. For those notes, see [Hazard-Example.md](Hazard-Example.md) for a Toppling Furniture statblock you can copy in place of the formatted rules body. Keep the note's frontmatter and any text outside the statblock that you want to retain.

### Dice rolls

Click a dotted-underlined skill modifier, Fort/Ref/Will save modifier, or Melee/Ranged attack bonus to roll a d20 plus that modifier. Click **Damage** in a strike to roll its typed damage components together and see individual totals and die results. Abilities with typed damage dice have a **Roll damage** button beneath their text. Standalone dice formulas in abilities, such as `1d4` rounds or `2d8+5` HP, each get their own roll button. Existing notes need no dice-specific markup. The roller is built in.

### Basic Dungeon Layout

Use `layout: Basic Dungeon Layout` in an Obsidian `statblock` fence for Aetheria Fracta Dungeon creatures. See [Dungeon-Example.md](Dungeon-Example.md) for a complete example. The layout displays rank, level, encounter role, creature type, Essence affinities, ability scores, defenses, movement, initiative, and populated ability groups. It uses `image` for the portrait and omits empty fields and placeholder entries.

Inline formulas such as `\`dice: 1d20+6|form\`` become roll buttons. The plugin uses the formula and displays the result in the same row.

Dungeon creatures are searchable in the Bestiary Blocks sidebar and can be embedded using a `monster` reference. Initiative Tracker can use their HP, AC, initiative modifier, and portrait. Dungeon portraits use the `token`, `image`, or `art` field in that order, with vault links resolved relative to the creature note. Re-add creatures previously loaded with blank stats to initialize new combatants. The tracker’s current encounter difficulty calculation uses PF2e XP and does not measure Dungeon difficulty.

### Style Settings and ITS Theme

With [Style Settings](https://github.com/community-archive/obsidian-style-settings) installed, open **Settings → Style Settings → PF2e Bestiary Blocks**. Turn on **Follow active theme** to use your current theme's colors and fonts on creature, hazard, and Dungeon cards. With [ITS Theme](https://github.com/SlRvb/Obsidian--ITS-Theme), cards pick up its statblock palette and typography. If **Disable ITS Styled Statblocks** is enabled, Bestiary Blocks follows the regular ITS workspace colors and fonts.

Use the same section to adjust text size and maximum card width or hide portraits and source credits. The default appearance is the book-style palette. Style Settings is optional.
