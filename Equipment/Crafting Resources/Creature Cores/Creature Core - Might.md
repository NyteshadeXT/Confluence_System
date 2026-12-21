---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-might.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Might Core"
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

# Creature Core - Might

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A heavy crystal with broad facets and a deep crimson glow. At its heart rests the Might sigil, surrounded by dense bands of light that seem to press outward against the crystal. Each core embodies strength expressed through decisive force._

> [!power|passive]-  
> **Crafting Resource**
> 
> Might Creature Cores are used when crafting or enhancing equipment tied to physical strength, exertion, decisive impact, forced movement, stamina, and overcoming resistance.
> 
> They are most commonly recovered from creatures aligned with the Might Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that amplify physical exertion, deliver crushing blows, and overcome opposition through strength.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
