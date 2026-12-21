---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-trap.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Trap Core"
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

# Creature Core - Trap

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_An angular crystal containing the Trap sigil within a lattice of interlocking lines. Small points of light remain motionless until a pulse travels through the lattice, releasing a brief flash. Each core embodies prepared consequences awaiting the moment they are triggered._

> [!power|passive]-  
> **Crafting Resource**
> 
> Trap Creature Cores are used when crafting or enhancing equipment tied to prepared effects, conditional triggers, area denial, punishment of enemy movement, and tactical foresight.
> 
> They are most commonly recovered from creatures aligned with the Trap Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that establish effects in advance and punish enemies when specified conditions are met.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
