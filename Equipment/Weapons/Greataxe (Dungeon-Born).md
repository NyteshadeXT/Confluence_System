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

# Greataxe

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **30 gp**

*A massive axe head mounted on a reinforced haft delivers devastating two-handed chops.*

> [!power|weapon]-
> **Weapon Group:** Axe
> 
> **Damage** 1d12 slashing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Rend* Once per turn, when you hit a Bloodied creature with this weapon, deal additional damage equal to your Strength modifier (minimum 1).
> 
> **Weight** 12 lb.
> **Hands** 2
> **Properties** [[Weapon Property - High Crit|High crit]]
