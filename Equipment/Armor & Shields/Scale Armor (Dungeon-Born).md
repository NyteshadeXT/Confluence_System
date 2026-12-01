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
# Scale Armor

> [!metadata]
> **Iron** • **Heavy** • **Common** • **45 gp**

*Overlapping pieces of highly durable material, such as steel or even dragon scales, make up scale armor. Despite its heaviness, scale is surprisingly easy to wear; its straps and buckles make it adjustable and able to fit snugly on the body, allowing flexibility and agility. Mundane scale armor uses metal plates.*

> [!power|weapon]-
> **Armor Group:** Scale
> 
> **AC Bonus** +7
> **Dexterity Cap** +0
> **Check Penalty** -
> **Speed Penalty** -1
> 
> **Expert Bonus** +1 AC
> **Master Bonus** *Resistance* You gain resistance 3 to piercing damage.
> 
> **Weight** 45
