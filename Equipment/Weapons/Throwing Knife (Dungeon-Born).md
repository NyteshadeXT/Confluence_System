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

# Throwing Knife

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **1 gp**

*A slender knife balanced for throwing rather than close combat.*

> [!power|weapon]-
> **Weapon Group:** Light Blade
> 
> **Damage** 1d4 piercing
> **Range** 5/10
> 
> **Expert Bonus** +2
> **Master Bonus** *Quick Cut* You gain a +2 circumstance bonus to attacks against a target already hit with a different weapon this turn.
> 
> **Weight** 1/2 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Light Thrown|Light thrown]]
