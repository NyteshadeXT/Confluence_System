---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-fungus.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Fungus Core"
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

# Creature Core - Fungus

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dense crystal threaded with branching, spore-like filaments. Its Fungus sigil glows faintly through cloudy layers that seem to persist even where the crystal appears fractured. Each core preserves a manifestation’s capacity to endure decay and spread through adversity._

> [!power|passive]-  
> **Crafting Resource**
> 
> Fungus Creature Cores are used when crafting or enhancing equipment tied to decay, proliferation, attrition, condition resistance, slow regeneration, and environmental resilience.
> 
> They are most commonly recovered from creatures aligned with the Fungus Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that endure hostile conditions or turn prolonged exposure and damage into advantage.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.