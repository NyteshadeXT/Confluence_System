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

# Greatclub

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **1 gp**

*A massive club wielded with both hands to deliver powerful impacts.*

> [!power|weapon]-
> **Weapon Group:** Mace
> 
> **Damage** 2d4 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Impact* Once per turn, when you hit a target with this weapon, you may push it 1 square if it is no more than one size larger than you.
> 
> **Weight** 10 lb.
> **Hands** 2
