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

# Dagger

> [!metadata]
> **Iron** • **Simple** • **Melee** • **Common** • **1 gp**

*Light blades reward accuracy as much as force. Pinpoint attacks, lunges, and agile defenses are the strong points of these weapons.*

> [!power|weapon]-
> **Weapon Group:** Light Blade
> 
> **Damage** 1d4 piercing
> **Range** 5/10
> 
> **Expert Bonus** +3
> **Master Bonus** *Quick Cut* You gain a +2 circumstance bonus to your attack roll against a target you have already hit with a different weapon this turn.
> 
> **Weight** 1
> **Hands** 1
