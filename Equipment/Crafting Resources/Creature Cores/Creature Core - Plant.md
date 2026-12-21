---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-plant.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Plant Core"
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

# Creature Core - Plant

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense crystal containing root-like strands that weave around the Plant sigil. Its interlocking formations suggest vegetation steadily claiming the space around it. Each core preserves a manifestation’s organic resilience and capacity for sustained expansion and control._

> [!power|passive]-  
> **Crafting Resource**
> 
> Plant Creature Cores are used when crafting or enhancing equipment tied to entanglement, movement restriction, environmental control, organic resilience, sustained pressure, and botanical magic.
> 
> They are most commonly recovered from creatures aligned with the Plant Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that restrict movement, reshape terrain, or provide persistent organic protection.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.