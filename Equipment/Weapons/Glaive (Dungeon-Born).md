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

# Glaive

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **25 gp**

*A long shaft tipped with a single-edged blade allows sweeping cuts from a distance.*

> [!power|weapon]-
> **Weapon Group:** Heavy Blade, Polearm
> 
> **Damage** 2d4 slashing
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** Choose one applicable mastered weapon group for each attack; its Master Bonus applies.
> 
> **Heavy Blade Mastery** *Sweep* This weapon makes wide swinging attacks. When you attack with this weapon, you gain a +2 circumstance bonus to your attack roll if you already attempted to attack a different target this turn using this weapon.
> **Polearm Mastery** *Keep at Bay* Once per turn, when you hit a target that is not adjacent to you with this weapon, you may push it 1 square if it is no more than one size larger than you.
> 
> **Weight** 10 lb.
> **Hands** 2
> **Properties** [[Weapon Property - Reach|Reach]]
