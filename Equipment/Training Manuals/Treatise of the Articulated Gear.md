---
cssclasses:
  - dnd4e-item
art: training-manual.png
rank: iron
rarity: common
type: consumable
alias: "Training Manual - Engineering"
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

# Treatise of the Articulated Gear

> [!metadata]
> **Training Manual** • **??? gp**

*This weathered tome contains far more than ink and parchment. As you read its pages, the accumulated expertise of mechanists and artificers flows through your mind. You instinctively begin to assemble mechanisms, calibrate moving components, and repair intricate devices. Techniques that once seemed unfamiliar become increasingly intuitive with every page. When the final page is turned, the knowledge settles into your memory, granting proficiency in Engineering forever.*

> [!power|consumable]-
> **10 minutes**
>
> Spend 10 minutes studying this training manual. At the end of that time, you become Trained 1 with the Engineering Skill. The knowledge becomes a permanent part of your training, and the manual crumbles into shimmering purple-and-gold motes that quickly fade away.
>
> The sudden influx of knowledge is difficult for the mind to process. Become [[Stupefied]] 3 for the next 10 minutes.
