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

# Longsword

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **15 gp**

*A straight, double-edged sword balanced for controlled cuts and powerful sweeping strikes.*

> [!power|weapon]-
> **Weapon Group:** Heavy Blade
> 
> **Damage** 1d8 slashing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Sweep* This weapon makes wide swinging attacks. When you attack with this weapon, you gain a +2 circumstance bonus to your attack roll if you already attempted to attack a different target this turn using this weapon.
> 
> **Weight** 4 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
