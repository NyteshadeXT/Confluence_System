---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-water.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Water Core"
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

# Creature Core - Water

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A translucent blue crystal formed around the lingering essence of flowing water. At its heart rests the Water sigil, its lines shimmering like ripples across a quiet pool. Currents of pale light bend around imperfections within the crystal, embodying the ability to adapt, recover, and persist under pressure._

> [!power|passive]-  
> **Crafting Resource**
> 
> Water Creature Cores are used when crafting or enhancing equipment tied to adaptation, fluid movement, force redirection, sustained exertion, healing, restoration, gradual condition recovery, and water magic.
> 
> They are most commonly recovered from creatures aligned with the Water Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that redirect opposing forces, sustain recovery, and preserve effectiveness through changing conditions.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.