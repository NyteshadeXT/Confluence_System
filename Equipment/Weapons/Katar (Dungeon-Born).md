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

# Katar

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **3 gp**

*A short thrusting blade with a transverse grip that aligns the point with the wielder’s fist.*

> [!power|weapon]-
> **Weapon Group:** Light Blade
> 
> **Damage** 1d6 piercing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Quick Cut* You gain a +2 circumstance bonus to your attack roll against a target you have already hit with a different weapon this turn.
> 
> **Weight** 1 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Off-Hand|Off-hand]], [[Weapon Property - High Crit|High crit]]
