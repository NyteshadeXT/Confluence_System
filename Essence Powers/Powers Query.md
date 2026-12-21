```base
and:
  - file.hasTag("Ape")
views:
  - type: table
    name: Table
    filters:
      and:
        - file.inFolder("Essence Powers")
        - essences.contains("Ape")
    groupBy:
      property: slot
      direction: ASC
    order:
      - file.name
      - slot
      - essences
    summaries:
      file.name: Filled
  - type: cards
    name: View

```