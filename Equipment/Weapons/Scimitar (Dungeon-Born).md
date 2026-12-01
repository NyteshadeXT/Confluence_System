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

# Scimitar

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **10 gp**

*A curved sword designed to deliver deep slicing cuts with fluid, sweeping motions.*

> [!power|weapon]-
> **Weapon Group:** Heavy Blade
> 
> **Damage** 1d8 slashing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Sweep* This weapon makes wide swinging attacks. When you attack with this weapon, you gain a +2 circumstance bonus to your attack roll if you already attempted to attack a different target this turn using this weapon.
> 
> **Weight** 4 lb.
> **Hands** 1
> **Properties** [[Weapon Property - High Crit|High crit]]
