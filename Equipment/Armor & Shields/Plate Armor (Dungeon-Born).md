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
# Plate Armor

> [!metadata]
> **Iron** • **Heavy** • **Common** • **50 gp**

*The heaviest type of armor, made up of shaped plates of metal or similarly resilient material, plate provides the most armor protection. The cost for its superior fortification is mobility and agility.*

> [!power|weapon]-
> **Armor Group:** Plate
> 
> **AC Bonus** +8
> **Dexterity Cap** +0
> **Check Penalty** -2
> **Speed Penalty** -1
> 
> **Expert Bonus** +1 AC
> **Master Bonus** *Deflection* Once per round, when you take bludgeoning, piercing, or slashing damage, reduce that damage by 2 (minimum 0).
> 
> **Weight** 50
