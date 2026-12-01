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

# Mace

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **5 gp**

*A reinforced haft topped with a heavy metal head designed to crush defenses.*

> [!power|weapon]-
> **Weapon Group:** Mace
> 
> **Damage** 1d8 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Impact* Once per turn, when you hit a target with this weapon, you may push it 1 square if it is no more than one size larger than you.
> 
> **Weight** 6 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
