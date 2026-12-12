---
cssclasses:
  - dnd4e-item
art: zz-attachments/awakening-stone.png
rank: iron
loot_type: awakening_stone
rarity: uncommon
type: consumable
alias: 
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

# Awakening Stone - Foundational

> [!metadata]  
> **Iron+** • **Consumable** • **Uncommon** • **Variable Value**

_A faceted, semi-translucent crystalline stone containing a small concentration of luminous azure-and-gold energy. Delicate geometric patterns are suspended within the crystal, slowly shifting and realigning as the stone is turned. When held by someone who has absorbed an Essence, the stone emits a faint warmth, and its inner patterns pulse with a steady, rhythmic light._

> [!power|consumable]-
> 
> **10 Minutes**
> 
> Absorb the Awakening Stone to unlock one previously unawakened slot (Slots 2–5) within an absorbed Essence. The awakening grants a baseline power associated with the Essence and the newly unlocked slot.
> 
> The Foundational Awakening Stone is consumed upon absorption. It cannot be used to awaken a slot that has already been unlocked or to modify an existing power. The Core Concept (Slot 1) is unlocked automatically when an Essence is absorbed and does not require an Awakening Stone.
> 
> **Notes**
> Foundational Awakening Stones do not grant an Essence of their own. Instead, they awaken previously untapped potential within an Essence the recipient has already absorbed. 


> ### Lore
> 
>> _"To possess an Essence is to hold potential. To awaken it is to give that potential form."_
>> —Unknown
>
> ???

> [!GM Only|Note]-
> NOTE FOR POST DISCOVERY - Awakening Stones are crystalline manifestations of concentrated magical energy. Unlike Essences, which embody distinct concepts, Foundational Awakening Stones draw forth the latent potential of an Essence already absorbed by an individual. These stones may be discovered within Dungeons, often appearing as rewards for overcoming powerful manifestations or completing significant challenges. They may also form spontaneously in areas of concentrated magical energy, though the conditions necessary for their formation remain poorly understood. While their effects can be observed and understood through use, the true nature of Awakening Stones and the processes through which they form remain a mystery.

