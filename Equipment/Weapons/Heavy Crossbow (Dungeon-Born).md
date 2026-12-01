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

# Heavy Crossbow

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **40 gp**

*A reinforced crossbow with a powerful draw mechanism that trades reload speed for force and range.*

> [!power|weapon]-
> **Weapon Group:** Crossbow
> 
> **Damage** 1d12 piercing
> **Range** 20/40
> 
> **Expert Bonus** +2
> **Master Bonus** *Armor Piercer* Once per turn, when you hit a creature with this weapon, ignore up to 2 points of resistance to the piercing damage dealt by the attack.
> 
> **Weight** 8 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Load|Load standard]]
