---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-dragon.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Dragon Core"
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

# Creature Core - Dragon

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A dense, multifaceted crystal with a warm golden glow. At its heart rests the Dragon sigil, surrounded by currents of aetheric energy that suggest immense power held in reserve. Each core preserves a fragment of draconic might and supernatural presence._

> [!power|passive]-  
> **Crafting Resource**
> 
> Dragon Creature Cores are used when crafting or enhancing equipment tied to draconic magic, elemental breath, physical strength, supernatural resilience, and imposing presence.
> 
> They are most commonly recovered from creatures aligned with the Dragon Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that express the formidable power and presence associated with dragons.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
