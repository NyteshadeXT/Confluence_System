---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-wing.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Wing Core"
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

# Creature Core - Wing

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A pale, translucent crystal with featherlike strands of silver light suspended within. At its heart rests the Wing sigil, seemingly floating free of the surrounding crystal. Each core embodies movement unbound by terrain and physical obstacles._

> [!power|passive]-  
> **Crafting Resource**
> 
> Wing Creature Cores are used when crafting or enhancing equipment tied to flight, aerial maneuverability, freedom of movement, overcoming terrain, and mobility beyond ordinary physical limitations.
> 
> They are most commonly recovered from creatures aligned with the Wing Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that allow movement beyond obstacles and the constraints of ordinary terrain.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
