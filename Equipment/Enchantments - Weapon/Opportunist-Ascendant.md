---
cssclasses:
  - dnd4e-item
art: barkskin_armor.png
rank: silver 8
rarity: uncommon
type: enchantment
applies_to: weapon
weapon_mode: melee
weapon_group: light blade
enchantment: opportunist
enchantment_level: 6
enchantment_tier: ascendant
alias: "Opportunist Enchantment (Ascendant)"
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

# Opportunist (Ascendant)

> [!metadata]
> **Silver 8** • **Light Blade Weapon Enchantment** • **Uncommon** • **??? gp**

_The weapon carries a ascendant magical aura that gathers along its striking edge whenever an opponent leaves an opening. Its magic rewards precision, timing, and the exploitation of momentary weaknesses._

> [!power|passive]-
> ## Opportunist
>
> **Enhancement Bonus:** +6 to attack rolls and damage rolls made using this weapon.
>
> **Critical:** +6d6 damage, or +6d8 damage instead if you have combat advantage against the target.
>
> ## Exploit Opening - Daily
>
> **Single Action**
>
> **Effect:** You have combat advantage against the next creature you attack with this weapon on this turn.

> [!Info|Arcane Pattern]-
> **Discipline** Blacksmith (Trained)  
> **Pattern** Opportunist (Ascendant)  
> **Complexity** Standard
>
> **Crafting DC** 30 (Silver)  
> **Crafting Progress** 40  
> **Batch Size** 1 weapon
>
> **Supplies**
> - Dungeon-bound Light Blade Weapon ×1
> - Silver Rank Creature Core (Hunt or Perception) ×1
> - [[Quintessence]] ×7
> - Gold 212,500 gp
>
> **Notes**
>
> The Opportunist (Ascendant) Pattern applies the Opportunist enchantment to an existing Dungeon-bound weapon belonging to the Light Blade Weapon Group. The base weapon retains its mundane statistics and properties.

> [!Info|sources & usage]-
>
> ## Sources
> - Dungeon reward from a significant challenge or manifestation.
> - An Arcane Pattern may be discovered as Dungeon treasure.
> - The Pattern may be learned by successfully reverse engineering an existing weapon bearing this enchantment.
>
> ## Uses
> - Enchants a Dungeon-bound Light Blade weapon with Opportunist (Ascendant).
> - May serve as the basis for researching higher-Rank Opportunist enchantments.

> [!info|notes]-
>
> ## Notes
>
> Opportunist is an enchantment rather than a specific weapon. The resulting item's name incorporates its base weapon, such as Opportunist Dagger (Ascendant) or Opportunist Rapier (Ascendant).
>
> The two critical damage expressions are alternatives, not cumulative. Enhancement bonuses do not stack.
>
> The Pattern above creates a Silver 8 Opportunist enchantment. Higher-Rank versions require an appropriate higher-Rank Pattern and materials.

> ### Lore
>
> > _"Every defense has a moment of weakness. The finest blade is the one that finds it before it disappears."_  
> > —Attributed to Master Artificer Edran Voss
>
> Opportunist enchantments reproduce the supernatural precision of a predator striking at the instant its prey becomes vulnerable. Rather than forcing a weapon through a defense, the magic guides its wielder toward fleeting openings in an opponent's guard. Stronger manifestations of the enchantment magnify the consequences of a perfectly timed strike.
