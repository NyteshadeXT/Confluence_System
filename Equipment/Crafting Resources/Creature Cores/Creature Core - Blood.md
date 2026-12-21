---
cssclasses:
  - dnd4e-item
art: zz_attachments/creature-core-blood.png
rank: Iron
rarity: Rare
type: Crafting Resource
loot_type: creature core
alias: "Blood Core"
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

# Creature Core - Blood

> [!metadata]  
> **Iron+** • **Crafting Resource** • **Rare** • **Variable Value**

_Deep crimson crystal with branching veins that pulse like a measured heartbeat. At its heart rests the Blood sigil, glowing more intensely with each pulse. Each core embodies vitality transformed through sacrifice, risk, and expenditure._

> [!power|passive]-  
> **Crafting Resource**
> 
> Blood Creature Cores are used when crafting or enhancing equipment tied to blood magic, vitality expenditure, sacrifice, injury-driven empowerment, and power gained through personal cost.
> 
> They are most commonly recovered from creatures aligned with the Blood Attunement, though particularly powerful manifestations may yield larger or more refined cores. Skilled artisans can combine them with Quintessence and other crafting materials to imbue weapons, armor, and magical items with abilities that transform harm, commitment, and sacrificed vitality into strength.
> 
> Each Creature Core possesses a specific attunement and may only be substituted for recipes that require a matching core or a generic Creature Core. Different attunements grant access to different categories of magical creations.