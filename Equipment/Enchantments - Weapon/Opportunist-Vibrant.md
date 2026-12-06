---
cssclasses:
  - dnd4e-item
art: 
rank: bronze 3
rarity: uncommon
type: enchantment
applies_to: weapon
weapon_mode: melee
weapon_group: light blade
enchantment: opportunist
enchantment_level: 3
enchantment_tier: vibrant
alias: "Opportunist Enchantment (Vibrant)"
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

# Opportunist (Vibrant)

> [!metadata]
> **Bronze 3** • **Light Blade Weapon Enchantment** • **Uncommon** • **??? gp**

_The weapon carries a vibrant magical aura that gathers along its striking edge whenever an opponent leaves an opening. Its magic rewards precision, timing, and the exploitation of momentary weaknesses._

> [!power|passive]-
> ## Opportunist
>
> **Enhancement Bonus:** +3 to attack rolls and damage rolls made using this weapon.
>
> **Critical:** +3d6 damage, or +3d8 damage instead if you have combat advantage against the target.
>
> ## Exploit Opening - Daily
>
> **Single Action**
>
> **Effect:** You have combat advantage against the next creature you attack with this weapon on this turn.

> [!Info|Arcane Pattern]-
> **Discipline** Blacksmith (Trained)  
> **Pattern** Opportunist (Vibrant)  
> **Complexity** Standard
>
> **Crafting DC** 20 (Bronze)  
> **Crafting Progress** 25  
> **Batch Size** 1 weapon
>
> **Supplies**
> - Dungeon-bound Light Blade Weapon ×1
> - Bronze Rank Creature Core (Hunt or Perception) ×1
> - [[Quintessence]] ×4
> - Gold 1,700 gp
>
> **Notes**
>
> The Opportunist (Vibrant) Pattern applies the Opportunist enchantment to an existing Dungeon-bound weapon belonging to the Light Blade Weapon Group. The base weapon retains its mundane statistics and properties.

> [!Info|sources & usage]-
>
> ## Sources
> - Dungeon reward from a significant challenge or manifestation.
> - An Arcane Pattern may be discovered as Dungeon treasure.
> - The Pattern may be learned by successfully reverse engineering an existing weapon bearing this enchantment.
>
> ## Uses
> - Enchants a Dungeon-bound Light Blade weapon with Opportunist (Vibrant).
> - May serve as the basis for researching higher-Rank Opportunist enchantments.

> [!info|notes]-
>
> ## Notes
>
> Opportunist is an enchantment rather than a specific weapon. The resulting item's name incorporates its base weapon, such as Opportunist Dagger (Vibrant) or Opportunist Rapier (Vibrant).
>
> The two critical damage expressions are alternatives, not cumulative. Enhancement bonuses do not stack.
>
> The Pattern above creates a Bronze 3 Opportunist enchantment. Higher-Rank versions require an appropriate higher-Rank Pattern and materials.

> ### Lore
>
> > _"Every defense has a moment of weakness. The finest blade is the one that finds it before it disappears."_  
> > —Attributed to Master Artificer Edran Voss
>
> Opportunist enchantments reproduce the supernatural precision of a predator striking at the instant its prey becomes vulnerable. Rather than forcing a weapon through a defense, the magic guides its wielder toward fleeting openings in an opponent's guard. Stronger manifestations of the enchantment magnify the consequences of a perfectly timed strike.
