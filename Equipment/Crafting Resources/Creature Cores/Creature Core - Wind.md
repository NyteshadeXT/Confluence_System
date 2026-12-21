---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-wind.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Wind Core"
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

# Creature Core - Wind

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Pale translucent crystal encloses the Wind sigil, around which wisps of silver light appear to flow and change direction. Each core embodies fluid motion, redirection, and the freedom to evade danger._

> [!power|passive]-  
> **Crafting Resource**
> 
> Wind Creature Cores are used when crafting or enhancing equipment tied to mobility, momentum, tactical positioning, evasion, redirection, forced movement, and disengagement.
> 
> They are most commonly recovered from creatures aligned with the Wind Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that carry their wielders swiftly across the battlefield, redirect opposing forces, or avoid danger through movement.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.