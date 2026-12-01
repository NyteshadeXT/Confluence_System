---
cssclasses:
  - dnd4e-item
art: training-manual.png
rank: iron
rarity: common
type: consumable
alias: "Training Manual - Dungeoneering"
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

# Codex of the Hidden Depths

> [!metadata]
> **Training Manual** • **??? gp**

*This weathered tome contains far more than ink and parchment. As you read its pages, the accumulated wisdom of explorers of subterranean passages and ancient ruins flows through your mind. You instinctively begin to recognize underground hazards, interpret unfamiliar structures, and navigate treacherous depths. Techniques that once seemed unfamiliar become increasingly intuitive with every page. When the final page is turned, the knowledge settles into your memory, granting proficiency in Dungeoneering forever.*

> [!power|consumable]-
> **10 minutes**
>
> Spend 10 minutes studying this training manual. At the end of that time, you become Trained 1 with the Dungeoneering Skill. The knowledge becomes a permanent part of your training, and the manual crumbles into shimmering purple-and-gold motes that quickly fade away.
> 
> The amount of information absorbed is difficult for the mind to absorb.  Become [[Stupefied]] 3 for the next 10 minutes.