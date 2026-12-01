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

# Halberd

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **25 gp**

*An axe blade, thrusting spike, and rear hook mounted on a long shaft make this a versatile battlefield weapon.*

> [!power|weapon]-
> **Weapon Group:** Axe, Polearm
> 
> **Damage** 1d10 slashing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** Choose one applicable mastered weapon group for each attack; its Master Bonus applies.
> 
> **Axe Mastery** *Rend* Once per turn, when you hit a Bloodied creature with this weapon, deal additional damage equal to your Strength modifier (minimum 1).
> **Polearm Mastery** *Keep at Bay* Once per turn, when you hit a target that is not adjacent to you with this weapon, you may push it 1 square if it is no more than one size larger than you.
> 
> **Weight** 12 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Reach|Reach]]
