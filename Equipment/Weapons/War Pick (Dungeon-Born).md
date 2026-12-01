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

# War Pick

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **15 gp**

*A sturdy haft bears a narrow pointed metal head designed to concentrate the force of a blow into a small area.*

> [!power|weapon]-
> **Weapon Group:** Pick
> 
> **Damage** 1d8 piercing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Piercing Strike* Once per turn when you critically hit with this weapon, deal additional piercing damage equal to your weapon damage die (one die).
> 
> **Weight** 6 lb.
> **Hands** 1
> **Properties** [[Weapon Property - High Crit|High crit]], [[Weapon Property - Versatile|Versatile]]
