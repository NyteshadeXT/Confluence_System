---
cssclasses:
  - dnd4e-item
art:
rank: iron 1
rarity: common
type: equipment
slot: hands
alias: "Burglar's Gloves"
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

> [!metadata]
> **Iron 1** • **Hands** • **Common** • **??? gp**

_These fingerless black leather gloves are embroidered with dark red sigils. A subtle enchantment enhances the wearer's manual dexterity and tactile sensitivity, allowing for remarkably precise movements._

> [!power|passive]-
> ## Deft Fingers
>
> While wearing these gloves, you gain a +1 item bonus to Thievery checks.

> [!Info|Arcane Pattern]-
> **Discipline** Leatherworker (Trained)
> **Pattern** Burglar's Gloves
> **Complexity** Standard
>
> **Crafting DC** 12 (Iron)
> **Crafting Progress** 15
> **Batch Size** 1 pair
>
> **Supplies**
> - Dungeon-bound Gloves ×1
> - Iron Rank Creature Core (Any) ×1
> - [[Quintessence]] ×1
> - Gold 36 gp
>
> **Notes**
>
> The enchantment enhances the wearer's fine motor control and tactile sensitivity without interfering with their natural movements.

> [!Info|sources & usage]-
>
> ## Sources
> - Dungeon reward from a completed challenge or defeated manifestation.
> - An Arcane Pattern may be discovered as Dungeon treasure.
> - The Pattern may be learned by successfully reverse engineering an existing pair of Burglar's Gloves.
>
> ## Uses
> - Assists with picking locks, disabling mechanisms, picking pockets, and other tasks governed by Thievery.

> [!info|notes]-
>
> ## Notes
>
> The item bonus provided by Burglar's Gloves does not stack with other item bonuses to Thievery checks.
>
> ### Lore
>
>> _"The difference between a locked door and an open one is often no more than a movement too small for the eye to perceive."_
>> —Attributed to Master Artificer Edran Voss
>
> Despite their somewhat disreputable name, Burglar's Gloves were originally developed for artificers and locksmiths working with delicate mechanisms. The embroidered sigils channel aetheric energy through the wearer's hands, heightening their sensitivity to subtle vibrations, resistance, and movement. Their popularity among thieves eventually overshadowed their more legitimate applications, though many craftsmen still consider them indispensable tools of their trade.
