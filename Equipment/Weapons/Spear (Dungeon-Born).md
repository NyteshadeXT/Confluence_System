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

# Spear

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **5 gp**

*A long wooden shaft tipped with a sharpened metal point.*

> [!power|weapon]-
> **Weapon Group:** Spear
> 
> **Damage** 1d8 piercing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Precision Thrust* You gain a +2 circumstance bonus to your attack roll against a target that moved at least 2 squares toward you since the end of your last turn.
> 
> **Weight** 6 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
