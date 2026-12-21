---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-eye.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Eye Core"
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

# Creature Core - Eye

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Clear crystal surrounds the Eye sigil, its luminous center appearing sharply focused regardless of the angle from which it is viewed. Each core embodies vigilance, revelation, and the pressure of being observed._

> [!power|passive]-  
> **Crafting Resource**
> 
> Eye Creature Cores are used when crafting or enhancing equipment tied to awareness, vigilance, detection, revelation, exposure of concealed targets, and resistance to deception.
> 
> They are most commonly recovered from creatures aligned with the Eye Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reveal hidden threats, sharpen perception, or deny enemies the protection of secrecy.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.