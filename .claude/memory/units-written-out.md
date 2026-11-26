---
name: units-written-out
description: Write units as full words everywhere (desktop, phone, mockups), e.g. «مترمربع» not «م²», «سانتی‌متر» not «سانت»
metadata:
  type: feedback
---

Write every unit out in full words in labels, totals and cards: «مترمربع» not «م²», «مترمکعب» not «م³», «سانتی‌متر» not «سانت». No symbols and no short forms.

**Why:** on 2026-11-09 the user said "write square meter rather than m^2". On 2026-11-20, reviewing the accounting mockups, they repeated it and extended it to phones: "phone forms should not use symbols, they also should write all the text."

**How to apply:** this covers desktop, phone and design mockups alike. The phone row cards read `STONE_MEASURE_UNIT`/`BLOCK_MEASURE_UNIT` and `STONE_SIZE_FIELDS` in `invoice/row-cards/fields.ts` (now «مترمربع», «مترمکعب», «قطر (سانتی‌متر)»). The desktop invoice column `thickness` in `invoice/common.tsx` still says `unit: 'سانت'`; change it when the user agrees. Related: [[invoice-table-restyle]].
