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

# Warhammer (Dungeon Born)

> [!metadata]
> **Iron** • **Martial** • **Melee** • **Common** • **15 gp**

*A reinforced haft supports a heavy metal head designed to deliver crushing blows against armored opponents.*

> [!power|weapon]-
> **Weapon Group:** Hammer
> 
> **Damage** 1d10 bludgeoning
> **Range** -
> 
> **Expert Bonus** +2
> **Master Bonus** *Staggering Blow* Once per turn when you hit with this weapon, the target takes a -1 circumstance penalty to its next attack roll before the end of its next turn.
> 
> **Weight** 5 lb.
> **Hands** 1
> **Properties** [[Weapon Property - Versatile|Versatile]]
