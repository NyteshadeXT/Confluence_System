---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-life.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Life Core"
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

# Creature Core - Life

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense crystal illuminated by a steady, pulsing light surrounding the Life sigil. Its inner radiance evokes the persistence of vitality even after injury. Each core preserves a manifestation’s capacity for renewal and resistance to finality._

> [!power|passive]-  
> **Crafting Resource**
> 
> Life Creature Cores are used when crafting or enhancing equipment tied to vitality, healing, renewal, endurance, preservation, and resistance to death.
> 
> They are most commonly recovered from creatures aligned with the Life Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that restore vitality, sustain endurance, or protect against the loss of life.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.