Button is the one call to action: a square, ink-outlined block with a hard offset shadow that moves toward the shadow on hover and press.

- **Primary:** `yellow` fill, `ink` text in `button` style, 3px `ink` border, `shadow-md`, padding 14px by `space-5`. Use one per view.
- **Secondary:** same, with `surface` fill. Pair it next to a primary button with a `space-4` gap.
- **States:** hover moves it 3px right and down and halves the shadow; press moves it 6px and removes the shadow; both take 120ms and are off under reduced motion. Focus is a 4px `blue` ring, 3px offset.
- **Consumer provides:** the label (short, a verb: "Provjeri termin", "Check your date") and the link or action.
- **Do:** make it full width under 560px. Keep labels under four words.
- **Don't:** use `pink`, `mint` or `blue` as button fills, add icons or arrows, round the corners, or use a soft shadow.
