---
cssclasses:
  - dnd4e-item
art: zz-attachments/creature-core-fang.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Fang Core"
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

# Creature Core - Fang

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A narrow crystal enclosing the Fang sigil, its ivory-white facets converging around a deep crimson point. Threads of light gather along the same fracture, embodying the instinct to seize a vulnerability and exploit it without relent._

> [!power|passive]-  
> **Crafting Resource**
> 
> Fang Creature Cores are used when crafting or enhancing equipment tied to piercing strikes, exploiting wounded prey, sustained close engagement, latching onto targets, and focused predatory pressure.
> 
> They are most commonly recovered from creatures aligned with the Fang Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward attacks against injured foes, maintain pressure on a chosen target, and exploit openings through precise penetration.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
