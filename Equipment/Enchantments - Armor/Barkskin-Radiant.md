---
cssclasses:
  - dnd4e-item
art: barkskin_armor.png
rank: bronze 10
rarity: uncommon
type: enchantment
applies_to: armor
armor_group:
  - hide
  - scale
enchantment: barkskin
enchantment_level: 4
enchantment_tier: radiant
alias: "Barkskin Enchantment (Radiant)"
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

# Barkskin (Radiant)

> [!metadata]
> **Bronze 10** • **Hide or Scale Armor Enchantment** • **Uncommon** • **??? gp**

_The armor takes on the rough texture of tree bark as magical energy reinforces its material. When its protective ward awakens, overlapping ridges of spectral bark absorb the force of incoming blows before gradually splintering away._

> [!power|passive]-
> ## Barkskin
>
> **Enhancement Bonus:** +4 to AC while wearing this armor.
>
> ## Barkskin Ward - Daily
>
> **Single Action**
>
> **Effect:** You gain a +3 power bonus to AC until the end of the encounter. Each time an attack hits your AC, reduce this power bonus by 1 (minimum 0). The reduction occurs after resolving the triggering hit.

> [!Info|Arcane Pattern]-
> **Discipline** Blacksmith (Trained)  
> **Pattern** Barkskin (Radiant)  
> **Complexity** Standard
>
> **Crafting DC** 25 (Bronze)  
> **Crafting Progress** 30  
> **Batch Size** 1 armor
>
> **Supplies**
> - Dungeon-bound Hide or Scale Armor ×1
> - Bronze Rank Creature Core (Growth or Wood) ×1
> - [[Quintessence]] ×5
> - Gold 12,500 gp
>
> **Notes**
>
> The Barkskin (Radiant) Pattern applies the Barkskin enchantment to existing Dungeon-bound armor belonging to the Hide or Scale Armor Group. The base armor retains its mundane statistics and properties.

> [!Info|sources & usage]-
>
> ## Sources
> - Dungeon reward from a significant challenge or manifestation.
> - An Arcane Pattern may be discovered as Dungeon treasure.
> - The Pattern may be learned by successfully reverse engineering existing armor bearing this enchantment.
>
> ## Uses
> - Enchants Dungeon-bound Hide or Scale Armor with Barkskin (Radiant).
> - May serve as the basis for researching higher-strength Barkskin enchantments.

> [!info|notes]-
>
> ## Notes
>
> Barkskin is an enchantment rather than a specific suit of armor. The resulting item's name incorporates its base armor, such as Barkskin Hide Armor (Radiant) or Barkskin Scale Armor (Radiant).
>
> Enhancement bonuses do not stack. Barkskin Ward grants a separate power bonus; its reduction does not affect the armor's permanent Enhancement bonus.
>
> The Pattern above creates a Bronze 10 Barkskin enchantment. Higher-strength versions require an appropriate Pattern and materials.

> ### Lore
>
> > _"The oldest trees endure not because their bark never breaks, but because it breaks before the heartwood beneath it."_  
> > —Attributed to Master Artificer Edran Voss
>
> Barkskin reproduces the protective principle found in the outer layers of ancient trees. Rather than transforming armor into wood, the enchantment reinforces its material with aetheric energy arranged in overlapping layers. When awakened, these layers form a temporary ward that yields beneath successive blows, shielding the wearer until its stored energy is exhausted. Stronger manifestations sustain a denser protective ward, capable of enduring more punishment before it dissipates.
