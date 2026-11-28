Card is a square, ink-outlined box with a `shadow-md` hard shadow, used for the two products and for the four steps.

- **Product card:** 28px padding (`space-6`), `pink` fill for Photo Booth with `ink` text, `blue` fill for Photo Box with `on-blue` text. Contents in order: a Tag, the name in `h2`, one sentence in `body`, a short list, and a `surface` price block pinned to the bottom with `shadow-sm`.
- **Step card:** `surface` fill, 22px padding, a numbered circle (`radius-round`, 44px, one step color each: `yellow`, `pink`, `blue`, `mint`; the `blue` badge takes `on-blue` text), then an `h3` title and one sentence.
- **Consumer provides:** the title, copy and, for products, the confirmed EUR price. Until the price is confirmed the block reads "Javi se za ponudu" / "Get in touch for a quote".
- **Do:** let content set the height and put cards in an even grid that drops to one column under 900px.
- **Don't:** add colored side stripes, round the corners, nest cards, or put `muted` text on a color fill.
