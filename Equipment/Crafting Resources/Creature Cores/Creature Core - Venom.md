---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-venom.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Venom Core"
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

# Creature Core - Venom

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A dark crystal surrounding the Venom sigil, beneath which thin veins of violet-green light slowly spread. The discoloration seems to deepen with every pulse. Each core embodies corruption that takes hold through contact and unfolds into lasting consequences._

> [!power|passive]-  
> **Crafting Resource**
> 
> Venom Creature Cores are used when crafting or enhancing equipment tied to poison, progressive corruption, lingering damage, persistent afflictions, and delayed harmful effects.
> 
> They are most commonly recovered from creatures aligned with the Venom Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that reward precise application and allow harmful effects to develop over time.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
