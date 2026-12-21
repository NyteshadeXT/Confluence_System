---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-spike.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Spike Core"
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

# Creature Core - Spike

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Angular crystal encloses the Spike sigil, its sharp internal facets catching light like the tips of barbs. Each core embodies the threat of consequence, making careless movement and hostile contact costly._

> [!power|passive]-  
> **Crafting Resource**
> 
> Spike Creature Cores are used when crafting or enhancing equipment tied to punishment, deterrence, reactive damage, retaliation, hazardous terrain, and area denial.
> 
> They are most commonly recovered from creatures aligned with the Spike Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that punish hostile contact, discourage enemy movement, or make contested ground dangerous to cross.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.