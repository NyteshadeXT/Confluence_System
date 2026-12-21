---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-ambush.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Ambush Core"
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

# Creature Core - Ambush

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A smoky crystal enclosing the Ambush sigil, its light concealed beneath dark facets until it flashes sharply into view. Each core embodies patient preparation, concealed intent, and the decisive advantage of striking at the chosen moment._

> [!power|passive]-  
> **Crafting Resource**
> 
> Ambush Creature Cores are used when crafting or enhancing equipment tied to surprise, initiative, concealed positioning, opening attacks, and decisive first-strike advantages.
> 
> They are most commonly recovered from creatures aligned with the Ambush Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward foresight and establish decisive advantages at the beginning of an engagement.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
