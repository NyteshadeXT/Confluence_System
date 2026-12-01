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

# Longspear

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **10 gp**

*An elongated shaft tipped with a narrow metal point keeps enemies at a distance with powerful thrusts.*

> [!power|weapon]-
> **Weapon Group:** Polearm, Spear
> 
> **Damage** 1d10 piercing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** Choose one applicable mastered weapon group for each attack; its Master Bonus applies.
> 
> **Polearm Mastery** *Keep at Bay* Once per turn, when you hit a target that is not adjacent to you with this weapon, you may push it 1 square if it is no more than one size larger than you.
> **Spear Mastery** *Precision Thrust* Gain a +2 circumstance bonus to attacks against a target that moved at least 2 squares toward you since the end of your last turn.
> 
> **Weight** 9 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Reach|Reach]]
