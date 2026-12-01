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

# Composite Shortbow

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **50 gp**

*A finely crafted shortbow made from laminated materials, shaped for consistent and accurate shots.*

> [!power|weapon]-
> **Weapon Group:** Bow
> 
> **Damage** 1d8 piercing
> **Range** 15/30
> 
> **Expert Bonus** +3
> **Master Bonus** *Steady Aim* When you attack with this weapon, gain a +2 circumstance bonus to your attack roll if you have not moved during your current turn before making the attack.
> 
> **Weight** 2 lb.
> **Hands** 2
> **Properties**[[Weapon Property - Load| Load free]], [[Weapon Property - Small|Small]], [[Weapon Property - Mighty|Mighty 2]]
