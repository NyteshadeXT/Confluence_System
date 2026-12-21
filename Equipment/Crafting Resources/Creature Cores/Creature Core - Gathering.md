---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-gathering.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Gathering Core"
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

# Creature Core - Gathering

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense crystal containing luminous threads that converge upon the Gathering sigil. Its light appears to concentrate toward the center, suggesting power collected patiently and held in reserve. Each core preserves a manifestation’s capacity for accumulation and convergence._

> [!power|passive]-  
> **Crafting Resource**
> 
> Gathering Creature Cores are used when crafting or enhancing equipment tied to energy accumulation, convergence, stored power, preparation, and the concentration of magical forces.
> 
> They are most commonly recovered from creatures aligned with the Gathering Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that collect charges, store energy, or concentrate accumulated power for later release.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.