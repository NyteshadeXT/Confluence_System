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

# Greatsword

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **30 gp**

*A long, double-edged blade with an extended grip balances powerful cuts with precise control.*

> [!power|weapon]-
> **Weapon Group:** Heavy Blade
> 
> **Damage** 1d10 slashing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Sweep* This weapon makes wide swinging attacks. When you attack with this weapon, you gain a +2 circumstance bonus to your attack roll if you already attempted to attack a different target this turn using this weapon.
> 
> **Weight** 8 lb.
> **Hands** 2
