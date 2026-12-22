---
cssclasses:
  - dnd4e-item
art: zz-attachments/creature-core-tail.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Tail Core"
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

# Creature Core - Tail

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_A curved crystal enclosing the Tail sigil, surrounded by sweeping bands of pale blue light. The bands arc around its center in perfect counterbalance, embodying leverage, controlled movement, and the instinct to turn an approaching threat aside._

> [!power|passive]-  
> **Crafting Resource**
> 
> Tail Creature Cores are used when crafting or enhancing equipment tied to sweeping attacks, balance, reactive strikes, tripping, forced movement, and close-range positional control.
> 
> They are most commonly recovered from creatures aligned with the Tail Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that disrupt approaching enemies, sweep foes off their feet, and maintain balance while controlling nearby space.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.
