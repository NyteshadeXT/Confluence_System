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

# Maul

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **30 gp**

*A massive hammer head mounted on a sturdy two-handed haft delivers crushing impacts.*

> [!power|weapon]-
> **Weapon Group:** Hammer
> 
> **Damage** 2d6 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Staggering Blow* Once per turn on a hit, the target takes a −1 circumstance penalty to its next attack roll before the end of its next turn.
> 
> **Weight** 12 lb.
> **Hands** 2
