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

# Javelin

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **5 gp**

*A light throwing spear balanced for accurate casts and close combat.*

> [!power|weapon]-
> **Weapon Group:** Spear
> 
> **Damage** 1d6 piercing
> **Range** 10/20
> 
> **Expert Bonus** +2
> **Master Bonus** *Precision Thrust* You gain a +2 circumstance bonus to your attack roll against a target that moved at least 2 squares toward you since the end of your last turn.
> 
> **Weight** 2 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Heavy Thrown|Heavy thrown]]
