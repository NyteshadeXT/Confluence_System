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

# Throwing Hammer

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **5 gp**

*A small hammer balanced for throwing as well as delivering precise blows in close combat.*

> [!power|weapon]-
> **Weapon Group:** Hammer
> 
> **Damage** 1d6 bludgeoning
> **Range** 5/10
> 
> **Expert Bonus** +2
> **Master Bonus** *Staggering Blow* Once per turn when you hit with this weapon, the target takes a -1 circumstance penalty to its next attack roll before the end of its next turn.
> 
> **Weight** 2 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Off-Hand|Off-hand]], [[Weapon Property - Heavy Thrown|Heavy thrown]]
