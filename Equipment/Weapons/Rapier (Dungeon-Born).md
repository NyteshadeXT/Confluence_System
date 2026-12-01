---
cssclasses:
  - dnd4e-item
art: 
rank: iron
rarity: common
type: permenant
alias: 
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

# Rapier

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **25 gp**

*A slender, finely balanced sword designed for precise thrusts and controlled dueling.*

> [!power|weapon]-
> **Weapon Group:** Light Blade
> 
> **Damage** 1d8 piercing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Quick Cut* You gain a +2 circumstance bonus to your attack roll against a target you have already hit with a different weapon this turn.
> 
> **Weight** 2 lb.
> **Hands** 1
