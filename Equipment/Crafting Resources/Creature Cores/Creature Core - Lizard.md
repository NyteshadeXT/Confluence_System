---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-lizard.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Lizard Core"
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

# Creature Core - Lizard

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A mottled green crystal crossed by delicate seams that appear to knit together beneath its surface. At its heart rests the Lizard sigil, glowing with steady amber light. Each core embodies the capacity to adapt to hostile conditions and recover from harm._

> [!power|passive]-  
> **Crafting Resource**
> 
> Lizard Creature Cores are used when crafting or enhancing equipment tied to resilience, regeneration, environmental tolerance, adaptive defenses, recovery, and survival.
> 
> They are most commonly recovered from creatures aligned with the Lizard Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that support recovery from setbacks and adaptation to physical or environmental stress.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
