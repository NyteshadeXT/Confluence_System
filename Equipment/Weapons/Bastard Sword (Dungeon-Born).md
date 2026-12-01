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

# Bastard Sword

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **30 gp**

*A long, sturdy sword with an extended grip that allows powerful cuts with one or both hands.*

> [!power|weapon]-
> **Weapon Group:** Heavy Blade
> 
> **Damage** 1d10 slashing
> **Range** -
> 
> **Expert Bonus** +3
> **Master Bonus** *Sweep* This weapon makes wide swinging attacks. When you attack with this weapon, you gain a +2 circumstance bonus to your attack roll if you already attempted to attack a different target this turn using this weapon.
> 
> **Weight** 6 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
