---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-hunger.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Hunger Core"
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

# Creature Core - Hunger

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A dark crystal surrounds the Hunger sigil, its dim light drawing inward toward an apparently empty center. Each core embodies an unsatisfied need that drives action and grows more insistent through deprivation._

> [!power|passive]-  
> **Crafting Resource**
> 
> Hunger Creature Cores are used when crafting or enhancing equipment tied to need, compulsion, resource depletion, relentless pursuit, and escalating power fueled by deprivation.
> 
> They are most commonly recovered from creatures aligned with the Hunger Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that draw strength from scarcity, reward continued effort under deprivation, or impose debilitating need upon their targets.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.