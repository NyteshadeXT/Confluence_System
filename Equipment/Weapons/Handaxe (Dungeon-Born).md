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

# Handaxe

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **5 gp**

*A compact axe balanced for close combat and throwing, with a short haft and a broad cutting edge.*

> [!power|weapon]-
> **Weapon Group:** Axe
> 
> **Damage** 1d6 slashing
> **Range** 5/10
> 
> **Expert Bonus** +2
> **Master Bonus** *Rend* Once per turn, when you hit a Bloodied creature with this weapon, deal additional damage equal to your Strength modifier (minimum 1).
> 
> **Weight** 3 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Off-Hand|Off-hand]], [[Weapon Property - Heavy Thrown|Heavy thrown]]
