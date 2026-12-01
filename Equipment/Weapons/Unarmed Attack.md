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

# Unarmed Attack

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **—**

*A strike delivered with the body rather than a manufactured weapon, such as a punch, kick, or elbow strike.*

> [!power|weapon]-
> **Weapon Group:** Unarmed
> 
> **Damage** 1d4 bludgeoning
> **Range** -
> 
> **Expert Bonus** N/A
> **Master Bonus** *Flowing Strikes* Once per turn, when you hit a creature with an unarmed attack, you may shift 1 square.
> 
> **Weight** —
> **Hands** 1
