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

# Morningstar

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **10 gp**

*A heavy two-handed weapon crowned with a rigid spiked metal head.*

> [!power|weapon]-
> **Weapon Group:** Mace
> 
> **Damage** 1d10 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Impact* Once per turn, when you hit a target with this weapon, you may push it 1 square if it is no more than one size larger than you.
> 
> **Weight** 8 lb.
> **Hands** 2
