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

# Spiked Chain

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **30 gp**

*A long chain fitted with spikes, wielded in sweeping arcs to strike opponents at a distance.*

> [!power|weapon]-
> **Weapon Group:** Flail
> 
> **Damage** 2d4 piercing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Entangling Strike* Once per turn when you hit with this weapon, you may slide the target 1 square if it is no more than one size larger than you.
> 
> **Weight** 10 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Reach|Reach]]
