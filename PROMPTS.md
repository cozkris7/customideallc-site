# Custom Idea LLC — image prompts

All files go in `assets/img/`. Export each at 1920 px wide (16:9) and run
`scripts/make-webp.sh` to make the `.webp` and `-1000.webp` mobile versions.
Until a file exists, the site shows a labelled placeholder in its slot.

---

## 1. Hero "time-lapse" — 6 stage photos

One kitchen corner, built up stage by stage. **Generate stage 1 first.** Make
each later stage by *editing the previous image* with the edit prompt, so the
camera, room and light never move.

Leave the **left ~40 % of the frame visually quiet** (plain wall/floor): the
headline text sits there on desktop. On phones the text sits at the bottom, so
keep the main subject in the upper-middle.

### Stage 1 — `stage-1.webp` · 01 · YOUR IDEA (base generation)

> Photorealistic interior photograph, 16:9, wide shot of one empty corner of a
> bright residential kitchen under renovation. Bare skim-coated walls in warm
> off-white, light oak floor protected by brown builder's paper, a large window on
> the right letting in soft late-morning daylight from the upper left of frame.
> In the centre-right, a pair of wooden sawhorses with a sheet of plywood on top;
> on it a rolled-out pencil cabinet drawing, a tape measure and a carpenter's
> pencil. Nothing else in the room. Camera at chest height (1.4 m), 35 mm lens,
> straight-on, level verticals, f/8, deep focus. Calm, warm, natural colours,
> subtle wood tones. Left 40 % of the frame is empty wall and floor. No people,
> no text, no logos. Editorial architecture photography, high detail.

### Stage 2 — `stage-2.webp` · 02 · DESIGN

> Keep identical camera, room, lens, framing and lighting. Change only: the
> sawhorse table now also holds a small physical sample board — three cabinet
> door samples (sage green shaker, white painted, natural walnut), a brass pull
> and a quartz countertop chip — and the drawing has blue tape marks and
> dimensions. Faint pencil layout lines for cabinets are drawn on the back wall.

### Stage 3 — `stage-3.webp` · 03 · MATERIALS

> Keep identical camera, room, lens, framing and lighting. Change only: the
> sawhorses are gone. A neat stack of premium hardwood plywood sheets and solid
> maple boards leans against the right wall, with a few edge-banded panels on top.
> The pencil layout lines remain on the back wall.

### Stage 4 — `stage-4.webp` · 04 · BUILD

> Keep identical camera, room, lens, framing and lighting. Change only: the
> lumber stack is gone. Unfinished raw-maple cabinet boxes are now installed
> along the back wall following the pencil lines: a run of base cabinets and
> matching upper cabinets, no doors yet, interiors visible, a level resting on top.

### Stage 5 — `stage-5.webp` · 05 · FINISH

> Keep identical camera, room, lens, framing and lighting. Change only: the
> cabinets now have sage-green painted shaker doors and drawer fronts with slim
> brass pulls, perfectly aligned with even gaps. A white quartz countertop is
> installed. The floor paper is still down.

### Stage 6 — `stage-6.webp` · 06 · YOUR HOME

> Keep identical camera, room, lens, framing and lighting. Change only: the
> renovation is complete. Floor paper removed showing the light oak floor, a
> white zellige tile backsplash, under-cabinet lighting softly on, a ceramic
> vase with olive branches, a wooden cutting board and two cookbooks styled on
> the countertop. Lived-in, finished, inviting.

---

## 2. Service card photos — template

Cards are 4:3. Export 1600×1200, save as `card-<slug>.webp`.

**Template**

> Photorealistic product photograph, 4:3. **[SUBJECT]** placed on a seamless warm
> light-grey paper backdrop (#e9e6e1) that curves from floor to wall. Soft
> diffused daylight from the upper left, gentle long shadow to the lower right.
> Camera at a 3/4 high angle, about 35° down, 50 mm lens, f/8. The subject fills
> no more than 40 % of the frame, lots of empty space around it. Calm, premium,
> minimal. **[PROPS]**. Any label shows only the made-up brand "**[BRAND]**".
> No real brand names, no people, no extra text.

### Filled prompts

| File | Service | SUBJECT | PROPS | BRAND |
|---|---|---|---|---|
| `card-kitchens.webp` | Custom kitchen cabinets | a miniature section of a kitchen run: one sage-green shaker base cabinet with two drawers, a slab of white quartz on top | a small brass pull and a fan of three paint swatches | "Halden Cabinet Works" on a swatch card |
| `card-vanities.webp` | Bathroom vanities | a floating walnut bathroom vanity with a white vessel basin and a matte black faucet | a rolled white towel and a small amber soap bottle | "Ostra Bath" on the soap bottle |
| `card-built-ins.webp` | Built-ins & storage | a free-standing white painted built-in bookcase module with cabinet doors below and open shelves above | a few hardcover books, a ceramic bowl and a small plant on the shelves | "Northlight Press" on a book spine |
| `card-refinishing.webp` | Cabinet refinishing | two cabinet doors side by side: left one worn honey oak, right one freshly refinished in deep navy satin | a paint brush resting on a tin of paint, a sanding block | "Fernway Finish Co." on the paint tin |
| `card-millwork.webp` | Custom millwork | a short wall section with raised-panel wainscoting and a crown moulding sample, painted soft white | loose moulding profile offcuts and a combination square | "Brightwood Mill" stamped on an offcut |
| `card-trade.webp` | Contractor & trade pricing | a neat stack of three cabinet door samples next to a rolled set of plans tied with string | a clipboard with a blank quote sheet and a carpenter's pencil | "Kestrel Builders" on the plans' title block |

Generated 2026-12-02 with GPT Image 2.6 (stage 4 was regenerated so the base cabinets stand on the floor). If a card file is missing, the kitchens, millwork and trade cards fall back to real project photos
from the current site (`assets/img/real-*.webp`).
