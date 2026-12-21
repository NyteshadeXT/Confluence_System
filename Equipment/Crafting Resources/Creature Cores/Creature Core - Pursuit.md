---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-pursuit.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Pursuit Core"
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

# Creature Core - Pursuit

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Deep green crystal crossed by converging amber threads. At its heart rests the Pursuit sigil, its steady glow suggesting a distance slowly closing. Each core embodies relentless engagement and the determination to follow a quarry wherever it flees._

> [!power|passive]-  
> **Crafting Resource**
> 
> Pursuit Creature Cores are used when crafting or enhancing equipment tied to tracking, sustained pressure, pursuit, continued engagement, closing distance, and resistance to displacement.
> 
> They are most commonly recovered from creatures aligned with the Pursuit Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that maintain contact with a chosen quarry and overcome attempts to disengage.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.