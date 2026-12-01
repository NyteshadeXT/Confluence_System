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

# Hand Crossbow

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **25 gp**

*A compact crossbow with a short stock, designed for quick shots with a single hand.*

> [!power|weapon]-
> **Weapon Group:** Crossbow
> 
> **Damage** 1d6 piercing
> **Range** 10/20
> 
> **Expert Bonus** +2
> **Master Bonus** *Armor Piercer* Once per turn, when you hit a creature with this weapon, ignore up to 2 points of resistance to the piercing damage dealt by the attack.
> 
> **Weight** 2 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Load|Load free]]
