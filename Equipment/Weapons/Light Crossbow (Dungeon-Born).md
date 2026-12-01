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

# Light Crossbow

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **25 gp**

*A lightweight crossbow with a sturdy stock and a manageable draw weight.*

> [!power|weapon]-
> **Weapon Group:** Crossbow
> 
> **Damage** 1d8 piercing
> **Range** 15/30
> 
> **Expert Bonus** +2
> **Master Bonus** *Armor Piercer* Once per turn, when you hit a creature with this weapon, ignore up to 2 points of resistance to the piercing damage dealt by the attack.
> 
> **Weight** 4 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Load|Load minor]]
