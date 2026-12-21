---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-mind.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Mind Core"
---

```base
views:
  - type: cards
    name: View
    filters:
      and:
        - if(this.art, art == this.art, false)
    order: []
    image: note.art
    limit: 1
  - type: table
    name: Table

```

# Creature Core - Mind

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A clear crystal threaded with fine violet filaments. At its heart rests the Mind sigil, its shifting patterns suggesting thoughts arranged with deliberate precision. Each core preserves a fragment of disciplined awareness and subtle influence._

> [!power|passive]-  
> **Crafting Resource**
> 
> Mind Creature Cores are used when crafting or enhancing equipment tied to psychic influence, foresight, perception, mental discipline, concentration, manipulation, and mental defenses.
> 
> They are most commonly recovered from creatures aligned with the Mind Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward careful calculation, exploit hesitation, and shape thought through sustained focus.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
