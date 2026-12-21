---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-devouring.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Devouring Core"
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

# Creature Core - Devouring

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Dark crystal surrounding a hollow-looking center into which crimson veins converge. At its heart rests the Devouring sigil, drawing nearby glimmers inward. Each core embodies consumption that feeds its own escalation, threatening to erase what it takes._

> [!power|passive]-  
> **Crafting Resource**
> 
> Devouring Creature Cores are used when crafting or enhancing equipment tied to consumption, energy absorption, life draining, erosion, and power gained through consuming or overcoming opposition.
> 
> They are most commonly recovered from creatures aligned with the Devouring Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that convert consumption into escalating power and reward continued aggression.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.