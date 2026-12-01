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

# Shuriken

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **1 gp (5)**

*Small sharpened throwing stars designed for precise attacks. Sold in sets of five.*

> [!power|weapon]-
> **Weapon Group:** Light Blade
> 
> **Damage** 1d4 piercing
> **Range** 6/12
> 
> **Expert Bonus** +3
> **Master Bonus** *Quick Cut* You gain a +2 circumstance bonus to attacks against a target already hit with a different weapon this turn.
> 
> **Weight** 1/2 lb. (5)
> **Hands** 1
> **Properties** [[Weapon Property - Light Thrown|Light thrown]]
