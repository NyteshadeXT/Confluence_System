---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-swift.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Swift Core"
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

# Creature Core - Swift

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Pale blue crystal streaked with bright silver lines that seem to shift before the eye can follow. At its heart rests the Swift sigil, flickering with restless light. Each core embodies rapid movement, decisive timing, and immediate response._

> [!power|passive]-  
> **Crafting Resource**
> 
> Swift Creature Cores are used when crafting or enhancing equipment tied to speed, initiative, reflexes, rapid repositioning, evasion, and decisive movement.
> 
> They are most commonly recovered from creatures aligned with the Swift Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward quick reactions, timely movement, and acting before opposition.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.