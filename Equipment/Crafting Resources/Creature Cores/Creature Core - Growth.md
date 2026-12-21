---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-growth.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Growth Core"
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

# Creature Core - Growth

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense crystal whose inner layers appear to expand outward from the Growth sigil in increasingly intricate formations. Each core preserves a manifestation’s capacity to amplify existing qualities and transform beyond its original limits._

> [!power|passive]-  
> **Crafting Resource**
> 
> Growth Creature Cores are used when crafting or enhancing equipment tied to escalation, transformation, amplification, physical expansion, accumulating power, and adaptive evolution.
> 
> They are most commonly recovered from creatures aligned with the Growth Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that amplify existing capabilities, build momentum, or undergo progressive transformation.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.