Slikai rents out photo booths with instant AI photo edits for weddings, birthdays and other events in Croatia. The look is neubrutalism: flat saturated color, thick ink outlines, hard offset shadows, playful and loud, never soft. Use this system for the website, the photo booth app screens, the Backable raise page, printed material and anything else with the Slikai name on it.

## Content fundamentals

- **Two languages, split by audience.** Customers get Croatian. X, Backable and investors get English. A customer page offers a HR/EN switch with HR as the default.
- **Currency follows the audience.** Customer pricing and the website show EUR. Investor-facing material shows USD. Never mix them on one page. Do not show a price until Mate has confirmed the EUR figure; until then use "Javi se za ponudu" / "Get in touch for a quote".
- **Short and active.** Headlines are verbs: "Slikaj. AI uredi. Ispiši." / "Snap. AI edit. Print." One sentence of intro, then the action. Say what the guest does, not how the system works.
- **Plain words for products.** Say "Photo Booth" (large, mirror-sized, weddings) and "Photo Box" (small, portable, birthdays and other events). Always capitalised, always two words, never translated.
- **Playful, not childish.** No emoji, no exclamation marks in headlines, no jokes about the AI. Address the reader directly ("Planiraš proslavu?" / "Planning a celebration?").
- **Numbers and dates.** Dates are written YYYY-MM-DD in documents and as the reader's local format on the website.
- **Never invent.** No testimonials, event counts, partner logos or prices that Mate and Ante have not supplied.

## Visual foundations

- **Ground and ink.** Page background is `paper`. Cards and inputs are `surface`. All text, borders and shadows are `ink`. The only dark area is the contact band, where the ground is `ink` and text is `surface`.
- **Color fills.** Use `yellow` first. Add `pink` and `mint` as second and third accents and `blue` as the fourth. Give each section one or two fills, not all four. Text on `yellow`, `pink` and `mint` is `ink`. Text on `blue` is `on-blue`. Put `muted` only on `paper` or `surface`.
- **Borders.** Every outlined element has `border-width` in `ink`. No hairlines, no gray borders.
- **Shadows.** Hard offset only: `shadow-sm` for small things, `shadow-md` for buttons and cards, `shadow-lg` for the photo strip. No blur, no soft drop shadows, no glows. `shadow-yellow` is for a `surface` element on the dark band.
- **Corners.** Everything is square (`radius-square`). The only round things are the logo dot and step badges (`radius-round`).
- **Tilt.** Stickers (tags, chips, the photo strip) may rotate between -2 and 4 degrees. Cards, buttons, text and sections never rotate.
- **Highlighted headlines.** The hero headline words sit in separate blocks (`yellow`, `pink`, `blue`) with `border-width` and `shadow-sm`. Section titles use one `yellow` block.
- **Motif.** The photo strip: four stacked 4:3 frames in a white strip. Use it once on the home page. Frames are flat color with a simple figure; no photographs of real people unless the guests or clients gave permission.
- **Layout.** Content max width 1120px. Side gutter at least `space-4`. Sections are `space-8` apart on desktop and `space-7` on phones. Grids drop to one column under 560px.
- **Motion.** Only one effect: a button moves toward its shadow on hover (3px) and on press (6px), 120ms. Respect reduced motion.
- **Focus.** A 4px `blue` ring with a 3px offset on paper, surface, yellow and the dark band. Do not rely on it on pink or mint: put focusable things on `surface` instead.

## Typography

- Set display, h1 to h3 in Bricolage Grotesque 800 (family key `display`). Set everything else in DM Sans (family key `sans`). Both load from Google Fonts: the `link` tag in the page head is the consumer's job.
- One `display` per page. Titles balance their lines (`text-wrap: balance`). Running text stays under 65 characters wide.
- Labels (`label`) are capitals with wide tracking and only appear on the photo strip.

## Logo

- The logo is the wordmark "Slikai" in Bricolage Grotesque 800 with a `yellow` circle before it (`border-width` ink outline, `shadow-sm`-style 3px offset). See the Logo component for exact sizes.
- Keep clear space equal to the dot's diameter on every side. Never stretch, recolor the dot, outline the letters or put it on `pink`, `mint` or `blue`. On the `ink` band set the word in `surface`.
- The logo is a working draft built from type. A final mark, if one is made, replaces it in this section and the Logo component.

## Iconography

- No icon set yet. Use numbered circles for steps, the photo strip for the brand, and plain words for everything else. Never use emoji as icons.
- Any icon added later must be drawn with `border-width` ink strokes and flat color fills.

## Accessibility

- All text pairs listed in the token notes hold at least 4.5:1. Do not put `blue` text on `pink`, `mint` or `ink` (under 4.5:1).
- Language buttons carry `aria-pressed`. The photo strip is decorative (`aria-hidden`).
