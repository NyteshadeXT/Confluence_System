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
# Chainmail

> [!metadata]
> **Iron** • **Heavy** • **Common** • **40 gp**

*Metal rings woven together into a shirt, leggings, and a hood make up a suit of chainmail. Chainmail grants good protection, but it’s cumbersome, so it reduces your mobility and agility.*

> [!power|weapon]-
> **Armor Group:** Chainmail
> 
> **AC Bonus** +6
> **Dexterity Cap** +0
> **Check Penalty** -1
> **Speed Penalty** -1
> 
> **Expert Bonus** +1 AC
> **Master Bonus** *Resistance* You gain resistance 3 to slashing damage.
> 
> **Weight** 40
