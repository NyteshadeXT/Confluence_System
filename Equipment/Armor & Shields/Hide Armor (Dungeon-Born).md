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
# Hide Armor

> [!metadata]
> **Iron** • **Light** • **Common** • **30 gp**

*Thicker and heavier than leather, hide armor is composed of skin from any creature that has a tough hide, such as a bear, a griffon, or a dragon. Hide armor can bind and slightly hinder your precision, but it’s light enough that it doesn’t affect your speed.*

> [!power|weapon]-
> **Armor Group:** Hide
> 
> **AC Bonus** +3
> **Dexterity Cap** +2
> **Check Penalty** -1
> **Speed Penalty** -
> 
> **Expert Bonus** +1 AC
> **Master Bonus** *Surefooted* When an effect pushes, pulls, or slides you, you may reduce the forced movement by 1 square (minimum 0).
> 
> **Weight** 25
