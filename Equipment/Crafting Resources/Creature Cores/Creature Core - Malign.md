---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-malign.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Malign Core"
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

# Creature Core - Malign

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dark crystal threaded with violet fissures that linger like unhealed wounds. At its heart rests the Malign sigil, pulsing with a cold and deliberate intensity. Each core preserves the imprint of hostile intent and suffering shaped into purpose._

> [!power|passive]-  
> **Crafting Resource**
> 
> Malign Creature Cores are used when crafting or enhancing equipment tied to curses, fear, lingering afflictions, debilitating magic, and effects that exploit existing suffering.
> 
> They are most commonly recovered from creatures aligned with the Malign Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that turn hostile intent into persistent and calculated affliction.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.