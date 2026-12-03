# Slikai Photo Booth: working spec

![2D drawing](drawing.png)

**Purpose:** concept pictures of a prototype for slikai.me, the /raise page and social media. Not a manufacturing drawing. Every size here is approximate and only sets the look. Engineering details come later, when the real booth is built.

## How we got here (3 Dec 2026)

- **Parts, from the proposal's component table:** 32" touchscreen, mini PC, Canon EOS R100, DNP QW410 printer, custom enclosure on a stand. Mate said the exact camera model doesn't matter for these pictures.
- **Shape:** based on Mate's reference photo, a portrait screen enclosure on a stand.
- **Mockup 1:** tripod with a round light and the camera on top. Mate asked for changes.
- **Mockup 2:**
  - the camera is hidden behind black glass above the screen;
  - the black glass also runs below the screen, so it reads as one tall screen;
  - the print slot is in the black glass under the screen;
  - the white edges stay.
  - Mate chose **legs A**, a column on a round base.
- **Mockup 3:** tried shorter splayed legs in brand colours. Mate went back to **legs A** and asked for the whole booth to be **about 15 cm shorter** than mockup 2.

The mockups are kept in this folder as `mockup-1.png`, `mockup-2.png` and `mockup-3.png`.

## The design

| Part | What it is (sizes in mm, approximate) |
|---|---|
| **Screen** | 32" 16:9 touchscreen, **portrait only**, about 398 × 708 visible |
| **Front** | One sheet of **black glass**, about 418 × 1168. It runs about 190 above the screen (hidden camera) and about 270 below it (print slot), so the screen looks taller |
| **Camera** | Hidden behind the black glass above the screen. Only the lens shows. Lens centre at about **1744** above the floor |
| **Print slot** | In the black glass under the screen, about 180 × 18, centre at about **786** above the floor. The photos come out at the front |
| **Printer** | DNP QW410, inside the lower part of the enclosure, facing the slot |
| **Enclosure** | Rounded block about **510 wide × 1260 tall × 270 deep**, corner radius about 44, with a **46 white border** around the black glass |
| **Back** | Plain, with a service panel outline and a cable hole near the bottom (placeholders) |
| **Stand (legs A)** | Slim **column Ø70** in the panel colour, on a **round oak base Ø450 × 30** |
| **Height** | Enclosure from about **620** to about **1880** above the floor, so the whole booth is **about 1.88 m** tall. The screen runs from about 0.94 to 1.64 m |

## Colour versions

- **White** #FFFFFF: the main version, used in the share pack.
- **Cream** #FFFBF2.
- **Sand** #E6D8BF.
- All three have the black glass front, the hidden lens and an oak base.
- Each comes in **gloss** and **satin**, so 6 versions in all.
- The column takes the panel colour.
- There's no logo. Add one later if Mate wants it.

## Files

- `viewer.html`: 3D model to rotate in the browser. Buttons switch colour, finish and view (3/4, front, side, back).
- `drawing.html` / `drawing.png`: 2D drawing with front, side and back views and the main sizes.
- `renders/`: 24 stills, 1600 × 1000: 3 colours × gloss/satin × front corner, front, side and back. Re-render with `render.ps1`.
- `share-pack/`: the white version for social media, the same layout as the Photo Box share pack. It has videos, stills, the 3D viewer and a READ ME FIRST.
- `turntable.mjs`: records the 360° turntable videos with Edge.
- `mockup*.html` / `mockup-*.png`: the three mockups.

## Still open

- All sizes are approximate. Check them against the real parts when building.
- The printer's fit and the exact slot height.
- Whether a 1.88 m booth is stable on a 450 base. The base may need to be wider or heavier.
- The service panel and cable hole on the back are placeholders.
- Logo: none for now.
