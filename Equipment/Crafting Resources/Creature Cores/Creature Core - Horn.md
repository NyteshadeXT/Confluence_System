---
cssclasses:
  - dnd4e-item
art: zz-attachments/creature-core-horn.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Horn Core"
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

# Creature Core - Horn

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A dense, wedge-shaped crystal bearing the Horn sigil. Amber light gathers behind its tapered facets, as though poised to surge forward in a single decisive impact. Each core embodies commitment, penetration, and the breaking of resistance._

> [!power|passive]-  
> **Crafting Resource**
> 
> Horn Creature Cores are used when crafting or enhancing equipment tied to charging attacks, goring, momentum-driven impact, breaking defensive formations, and forced movement.
> 
> They are most commonly recovered from creatures aligned with the Horn Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward committed advances, drive enemies from their positions, and overcome resistance through concentrated impact.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
