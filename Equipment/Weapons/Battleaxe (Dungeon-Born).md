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

# Battleaxe

> [!metadata]
> **Iron** • **Marital** • **Melee** • **Common** • **15 gp**

*These axes are designed explicitly as weapons, rather than tools. They typically weigh less, with a shaft reinforced with metal bands or bolts, and have a sharper blade, making them ideal for chopping limbs rather than wood.*

> [!power|weapon]-
> **Weapon Group:** Axe
> 
> **Damage** 1d10 slashing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Rend* Once per turn, when you hit a Bloodied creature with this weapon, deal additional damage equal to your Strength modifier (minimum 1).
> 
> **Weight** 1
> **Hands** 1
