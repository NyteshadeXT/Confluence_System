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

# Heavy Flail

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **25 gp**

*A heavy striking head suspended from a chain on a long handle delivers crushing blows around defenses.*

> [!power|weapon]-
> **Weapon Group:** Flail
> 
> **Damage** 2d6 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Entangling Strike* Once per turn when you hit with this weapon, you may slide the target 1 square if it is no more than one size larger than you.
> 
> **Weight** 10 lb.
> **Hands** 2
