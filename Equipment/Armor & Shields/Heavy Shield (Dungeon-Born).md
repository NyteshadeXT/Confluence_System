---
cssclasses:
  - dnd4e-item
art: 
rank: iron
rarity: common
type: permanent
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

# Light Shield

> [!metadata]
> **Iron** • **Common** • **10 gp**

*You need to use your shield hand to wield a heavy shield properly. When you use a heavy shield, you
gain a greater bonus to your AC and Reflex defense, but you can’t use your shield hand for any other task.*

> [!power|weapon]-
> **Armor Group:** Shields
> 
> **AC Bonus** +2
> **Check Penalty** -2
> **Speed Penalty** -
> 
> **Expert Bonus** +1 AC
> **Master Bonus** 
> 
> **Weight** 15
