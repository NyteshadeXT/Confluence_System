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

# Longbow

> [!metadata]
> **Iron** • **Martial** • **Ranged** • **Common** • **30 gp**

*A tall bow with powerful limbs designed to send arrows across great distances.*

> [!power|weapon]-
> **Weapon Group:** Bow
> 
> **Damage** 1d10 piercing
> **Range** 20/40
> 
> **Expert Bonus** +2
> **Master Bonus** *Steady Aim* When you attack with this weapon, gain a +2 circumstance bonus to your attack roll if you have not moved during your current turn before making the attack.
> 
> **Weight** 3 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Load|Load free]] 
