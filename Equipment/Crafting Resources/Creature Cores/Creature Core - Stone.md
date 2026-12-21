---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-stone.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Stone Core"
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

# Creature Core - Stone

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense, slate-gray crystal surrounds the Stone sigil, its steady light seemingly unaffected by movement or impact. Each core embodies permanence, unyielding stability, and the strength to outlast opposition._

> [!power|passive]-  
> **Crafting Resource**
> 
> Stone Creature Cores are used when crafting or enhancing equipment tied to endurance, stability, fortification, damage resistance, resistance to forced movement, and physical denial.
> 
> They are most commonly recovered from creatures aligned with the Stone Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that withstand punishment, hold their ground, and endure where lesser creations would fail.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.