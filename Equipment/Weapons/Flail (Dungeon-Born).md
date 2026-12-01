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

# Flail

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **10 gp**

*A weighted striking head attached to a short chain allows this weapon to swing around defenses and deliver powerful blows.*

> [!power|weapon]-
> **Weapon Group:** Flail
> 
> **Damage** 1d10 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Entangling Strike* Once per turn when you hit with this weapon, you may slide the target 1 square if it is no more than one size larger than you.
> 
> **Weight** 5 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
