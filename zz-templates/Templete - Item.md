---
cssclasses:
  - dnd4e-item
art: zz-attachments/placeholder - item.png
rank: 
rarity: 
type: 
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

# `=this.file.name`

> [!metadata]
> **Rank** • **Type** • **Rarity** • **Value in gp**

*Description*

> [!power|item type]-
> **Action Cost**
>
> Usage

## Arcane Pattern
**Discipline** Skill (Proficiency)
**Pattern** Pattern Name
**Complexity** Pattern Complexity

**Crafting DC** Number (Rank)
**Crafting Progress** Number
**Batch Size** quantity and output

**Supplies**
- Material/Ingredient/Quintessence/Gold
- Material/Ingredient/Quintessence/Gold
- Material/Ingredient/Quintessence/Gold
- Material/Ingredient/Quintessence/Gold

> [!Info|sources & usage]-
> ## Sources
> Optional source of the item. 
> 
> ## Uses
> Optional bulletpoint list of various uses for the item.

> [!info|notes]-
> ## Notes
> Optional notes for the GM.

> ### Lore
> 
>> _"Quote"_  
>> —Attributed to
>
> Optional lore section.
