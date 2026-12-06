---
cssclasses:
  - dnd4e-item
art: 
rank: bronze 1
rarity: common
type: enchantment
applies_to: armor
armor_group: any
alias: "Fortified Enchantment (Glimmering)"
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
````

# Fortified (Glimmering)

> [!metadata]  
> **Bronze 1** • **Armor Enchantment** • **Common** • **??? gp**

_A set of basic yet effective enchanted armor._

> [!power|passive]-  
> ## Fortified
> 
> Wearing this armor grants an Enhancement bonus to Armor Class equal to the strength of the enchantment.
> 
> **Glimmering** +2

> [!Info|Arcane Pattern]-
> **Discipline** Blacksmith (Trained)  
> **Pattern** Fortified  
> **Complexity** Standard
> 
> **Crafting DC** 19 (Bronze)  
> **Crafting Progress** 15  
> **Batch Size** 1 armor
> 
> **Supplies**
> - Dungeon-bound Armor ×1
> - Iron Rank Creature Core (Any) ×1
> - [[Quintessence]] ×1
> - Gold 50 gp
> 
> **Notes**
> 
> The Fortified Pattern applies the Fortified enchantment to an existing Dungeon-bound armor. The base armor determines its Armor Group, AC bonus, proficiency requirements, and other mundane properties.
> 
> The enchantment subtly alters the aura of the armor but does not otherwise change its mundane statistics.

> [!Info|sources & usage]-
> 
> ## Sources
> - Dungeon reward from a significant challenge or powerful manifestation.
> - An Arcane Pattern may be discovered as Dungeon treasure.
> - The Pattern may be learned by successfully reverse engineering an existing Fortified armor.
> 
> ## Uses
> - Enchants Dungeon-bound armor with Fortified.
> - May serve as the basis for researching higher-Rank Fortified enchantments.

> [!info|notes]-
> 
> ## Notes
> 
> Fortified is an enchantment rather than a specific armor. The resulting item's name incorporates its base weapon: Fortified Plate Armor, Fortified Cloth Armor, and so forth.
> 
> The Pattern above creates an Bronze Rank 1 Fortified enchantment. Higher-Rank versions of the enchantment require an appropriate higher-Rank Pattern and materials.

> ### Lore
> 
>>  _"Steel may turn a blade, but it is the strength woven between its grains that determines whether it will yield. Fortification is the art of strengthening that which already protects."_  
>> —Attributed to Master Artificer Edran Voss
> 
> Fortified is among the most fundamental enchantments known to artificers. Rather than altering the physical composition of armor, the enchantment weaves a lattice of magical energy throughout its material, reinforcing its natural protective qualities. As the enchantment grows stronger, this invisible lattice becomes increasingly dense, allowing even ordinary materials to withstand blows that would otherwise penetrate their defenses. Master artificers often describe Fortification as the purest expression of protective magic, requiring no specific Essence attunement, only the careful manipulation of Quintessence.