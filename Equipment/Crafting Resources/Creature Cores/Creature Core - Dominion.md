---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-dominion.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Dominion Core"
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

# Creature Core - Dominion

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A dark, angular crystal enclosing a rigid lattice of golden light. At its heart rests the Dominion sigil, its ordered lines extending toward the boundaries of the crystal. Each core embodies the authority of an established presence over the space it occupies._

> [!power|passive]-  
> **Crafting Resource**
> 
> Dominion Creature Cores are used when crafting or enhancing equipment tied to territorial control, imposed order, fortification, protective zones, sustained presence, and resistance to forced movement.
> 
> They are most commonly recovered from creatures aligned with the Dominion Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reinforce occupied ground, enforce boundaries, and punish opposition within controlled space.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
