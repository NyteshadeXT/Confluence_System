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

# Quarterstaff (Dungeon-Born)

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **5 gp**

*A balanced wooden staff used for sweeping strikes and defensive maneuvers.*

> [!power|weapon]-
> **Weapon Group:** Staff
> 
> **Damage** 1d8 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Defensive Stance* Once per turn, when you hit with this weapon, you gain a +1 circumstance bonus to AC until the start of your next turn.
> 
> **Weight** 4 lb.
> **Hands** 2
