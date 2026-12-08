Slikai rents out photo booths with instant AI photo edits for weddings, birthdays and other events in Croatia. The look is **Retro film** (brand kit v2, adopted 2026-11-29): warm cream paper, 70s film colours, a chunky serif, pill buttons, soft shadows and real photos in film strips and polaroids. Warm and nostalgic, never cold or techy. Use this system for the website, the photo booth app screens, the Backable raise page, printed material and anything else with the Slikai name on it. Brand kit v1 (neubrutalism) is in git history.

## Content fundamentals

- **Two languages, split by audience.** Customers get Croatian. X, Backable and investors get English. A customer page offers a HR/EN switch with HR as the default.
- **Currency follows the audience.** Customer pricing and the website show EUR. Investor-facing material shows USD. Never mix them on one page. Do not show a price until Mate has confirmed the EUR figure; until then use "Zatražite ponudu" / "Get a quote".
- **Short and plain.** The home headline says what we rent: "Photo booth s virtualnim temama." / "Photo booth with virtual themes." (only "with virtual" / "s virtualnim" in rust) (since 2026-12-08, replacing "Slikaj. Odaberi temu. Ispiši." / "Snap. Pick a theme. Print.", which read as AI-written). One sentence of intro, then the action. Say what the guest does, not how the system works.
- **Plain words for products.** Say "Photo Booth" (large, mirror-sized, weddings) and "Photo Box" (small, portable, birthdays and other events). Always capitalised, always two words, never translated.
- **Warm, not twee.** No emoji, no exclamation marks in headlines, no jokes about the AI. Address the reader directly ("Planirate proslavu?" / "Planning a celebration?").
- **Formal Croatian.** Croatian copy addresses the reader formally, with the "vi" form ("Rezervirajte", "Odaberite datum"), never "ti" (Mate, 2026-12-08). Write "vi"/"vam" in lowercase on the website.
- **Numbers and dates.** Dates are written YYYY-MM-DD in documents and as the reader's local format on the website.
- **Never invent.** No testimonials, event counts, partner logos or prices that Mate and Ante have not supplied.

## Visual foundations

- **Ground and text.** Page background is `paper`. Product cards are `card`. Text on light grounds is `brown`. Text on colour fills (`orange`, `mustard`, `sage`) is `espresso`. Dark bands are `brown` ("How it works") and `film` (footer, film strip).
- **Colour order.** `orange` is the lead fill (contact band, step 1, the logo rings' rim). Then `mustard`, `teal`, `sage`. `rust` is for the primary button, the wedding pill and the hero highlight line. Never put white text on `orange` (3.6:1); use `rust` when a fill needs white text.
- **Film stripe.** A 12px band of three equal stripes (`orange`, `mustard`, `teal`) tops the page. A two-stripe band (`mustard`, `teal`) sits above the footer.
- **Corners.** Buttons, tags and pills are pills (`radius-pill`). Step cards `radius-step`, the before/after frame `radius-frame`, product cards `radius-card`. Photos inside film strips and polaroids stay square.
- **Outlines.** Only one: a 2px `brown` inset outline (`outline-card`) on product cards and the ghost button. No other borders except the white photo frame (`border-photo`).
- **Shadows.** Soft and warm only: `shadow-soft` for the film strip and before/after frame, `shadow-photo` for polaroids. Cards and buttons have no shadow.
- **Tilt.** The film strip rotates -3 degrees. Polaroids rotate between -2 and 1.5 degrees, alternating. Nothing else rotates.
- **Photos.** Real photos are the brand: the film strip (original plus three AI themes), the before/after slider and polaroid event photos. Photos get a light `sepia(0.2–0.25)` warm-up filter, except in the before/after slider, which shows them true. Only use photos of people who agreed to be shown publicly (Mate confirmed this for the current set on 2026-11-29).
- **Layout.** Content max width 1180px. Side gutter 24px on desktop, at least 16px on phones. Sections are `space-8` apart on desktop and `space-7` on phones. Grids use auto-fit and drop to one column on phones.
- **Motion.** Buttons lift 2px on hover, 120ms. The before/after slider follows the finger or mouse. Respect reduced motion.
- **Focus.** A 3px `teal` ring with a 3px offset.

## Typography

- Set display, section titles, product names, step numbers and polaroid captions in Fraunces (900, captions 600; family key `display`). Set everything else in Work Sans (400/500/600; family key `sans`). Both load from Google Fonts: the `link` tag in the page head is the consumer's job.
- One `display` per page. Titles balance their lines (`text-wrap: balance`). Running text stays under 65 characters wide.
- `label` (capitals, 1px tracking) appears only on film-strip frames.

## Logo

- The logo is the film-frame mark followed by the word "Slikai" in Fraunces 900 (final mark, chosen 2026-11-30; it replaces the film-rings dot used as a working draft on 2026-11-29). The mark is a square `film` frame with 3 sprocket holes cut through each of the top and bottom edges, holding the film rings: `teal` centre to 44% of the radius, `mustard` to 85%, `orange` for the last 15%, with a `cream` catchlight (dot on the teal, arc on the mustard). Restyled 2026-12-07 from the 4-hole version, to match the token icon. Mark size is 0.9× the type size, gap 0.28×. See the Logo component.
- Files in `logo/`: `slikai-mark.svg` (light grounds), `slikai-mark-on-dark.svg` (frame in `paper` for `brown`, `film`, `espresso`), `slikai-mark-mono.svg` (one colour), `favicon.svg` (browser tab: the token icon with rounded corners), `slikai-token.svg` and `slikai-token-1024.png` (the $SLIK token icon: full-bleed `film` square, `cream` sprocket holes, everything inside the central circle so wallet crops lose nothing). The site serves copies at `/logo/` and `/favicon.svg`.
- Keep clear space of half the mark's width on every side. Never stretch it, reorder or recolour the rings, change the number of sprocket holes, or set the word in another font or in lowercase. Use the mark alone only as an icon (profile picture, favicon, app icon). On `brown` or `film` use the on-dark mark and set the word in `paper`. Don't place it on `orange`, `mustard` or `teal`.
- The word is live type, not outlined paths, so there is no single-file lockup yet. Outline it in a vector editor if a printer needs one.

## Social images

- `social/pfp-1080.png`: profile picture for X, Instagram and TikTok (1080×1080). The film-frame mark alone on `paper`, 700px wide, so its corners survive the round crop.
- `social/x-banner-1500x500.png`: X header (1500×500). Film stripe on top, logo and the tagline centred ("Photo booths with virtual themes"; Croatian version "Photo boothovi s virtualnim temama" in `x-banner-hr-1500x500.png`), clear of the profile picture at the bottom left.
- `social/backable-banner-1920x1080.png`: banner for the Backable raise page (1920×1080, Backable needs at least 1280×720). Same look as the X banner: film stripe on top, logo and tagline centred.
- `social/backable-booth-banner-1920x1080.png`: Backable raise page banner with the white Photo Booth model on the right, logo, tagline and "Weddings · Birthdays · Events" on the left, all in the top half (Backable darkens the bottom). Source `backable-booth-banner.html`; the booth still `booth-white-gloss-F4EDE2.png` comes from `designs/photo-booth/viewer.html` with `bg=F4EDE2`.
- Each PNG is rendered from the HTML file next to it (headless Edge or Chrome at the stated size). Edit the HTML, then re-render.

## Iconography

- No icon set yet. Use big Fraunces numbers for steps, the film strip for the brand, and plain words for everything else. Never use emoji as icons.
- Any icon added later uses 2.5px rounded strokes in `espresso` or `brown`, like the arrows on the slider knob.

## Accessibility

- All text pairs listed in the token notes hold at least 4.5:1. `rust` on `paper` (4.5:1) is for large headline text only.
- Language buttons carry `aria-pressed`. Photos have Croatian alt text that switches to English with the page. The before/after slider is a labelled range input that works with the keyboard.
