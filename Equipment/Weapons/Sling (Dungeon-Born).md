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

# Sling

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **1 gp**

*A flexible cord and pouch used to hurl stones or shaped bullets with surprising force.*

> [!power|weapon]-
> **Weapon Group:** Sling
> 
> **Damage** 1d6 bludgeoning
> **Range** 10/20
> 
> **Expert Bonus** +2
> **Master Bonus** *Disrupting Shot* Once per turn, when you hit a creature with this weapon, it takes a −1 circumstance penalty to its next attack roll before the end of its next turn.
> 
> **Weight** 0 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Load|Load free]]
