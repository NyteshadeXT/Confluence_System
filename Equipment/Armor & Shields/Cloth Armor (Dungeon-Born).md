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
# Cloth Armor

> [!metadata]
> **Iron** • **Light** • **Common** • **1 gp**

*Jackets, mantles, woven robes, and padded vests don’t, by themselves, provide any significant protection. However, you can imbue them with protective magic. Cloth armor doesn’t slow you down or hinder your movement at all.*

> [!power|weapon]-
> **Armor Group:** Cloth
> 
> **AC Bonus** +0
> **Dexterity Cap** None
> **Check Penalty** -
> **Speed Penalty** -
> 
> **Expert Bonus** +1 AC
> **Master Bonus** *Evasion* You gain a +1 bonus to Reflex.
> 
> **Weight** 4
