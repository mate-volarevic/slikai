# Slikai Photo Box: working spec

![The box with each side lettered](sides.png)

## Sides

| Letter | Side | What's there |
|---|---|---|
| **A** | Front | 24" touchscreen, thin bezel, enclosed on all 4 sides |
| **B** | Top | **Lens housing** at the front edge, centred left to right (the camera body sits inside, behind the monitor). **Recessed carry handle** in the very centre of B, like a flush car door handle, so the side stays flat |
| **C** | Right | Print slot; the printer sits behind it |
| **D** | Left | Flat: the box stands on D in **portrait** mode |
| **E** | Back | The whole panel is a door, hinged like a house door, for paper and repairs. Power cable hole in one corner |
| **F** | Bottom | Flat: the box stands on F in **landscape** mode. Printer screwed down to it from inside |

**Two orientations:** landscape standing on F, or turned to portrait standing on D, whichever the customer prefers. Landscape is the main mode.

**Camera in portrait:** the camera stays in the housing on B, so in portrait it sits beside the screen. It goes on an **adjustable mount inside the box** so it can be angled towards the middle, keeping people centred in the shot. The lens opening needs room for that angle.

## Parts

- **Screen:** 24" 16:9 touchscreen, about 531 × 299 mm visible area. Thickness: **40 mm (placeholder)**.
- **Camera:** Canon EOS R50 (or another Canon R model), body about 116 × 86 × 69 mm. Lens: **RF-S 18-45 mm assumed** (about 70 mm across, 45 mm long).
- **Printer:** DNP QW410, about 203 × 241 × 197 mm, about 5.9 kg. Prints 10 × 15 cm and 11.4 × 20 cm. It sits on F, screwed down, turned so its paper exit faces C.

## Working size

- **Front (A):** the 2020 frame around the 531 × 299 mm screen makes **571 × 339 mm**. With 3 mm acrylic on the outer sides, about **577 × 345 mm** overall.
- **Depth:** about **300 mm**: front panel, monitor, printer, cable room, back panel.
- **Lens housing (B):** about **130 mm wide**, with a round opening for the lens.
- **Print slot (C):** **165 × 15 mm**. That's wider than needed for 10 × 15 cm prints, so a 15 cm (6") printer could be used later. Height: lined up with the printer's paper exit, **about 70 mm above the inside floor (placeholder: measure on the real printer)**.

## Material and look

- **Frame:** **2020 aluminium profile** (20 × 20 mm, V-slot / T-slot, European standard), 12 bars along the box's edges, joined with corner brackets.
- **Front (A):** the 4 front bars stay **black** and visible, as a 20 mm border around the screen that matches the monitor's thin bezel.
- **Everywhere else:** the acrylic panels **cover the bars**, so the rest of the box reads as a solid block of colour with no black edges.
- **Panels:** plexiglass (acrylic) as the outer cover, **3 mm thick (placeholder)**.
- **Colour versions:**
  - **Cream + mustard:** B, C, D, E and F in **cream #FFFBF2**; lens housing in **mustard #E8B23A**.
  - **Sand + mustard:** B, C, D, E and F in **sand #E6D8BF**; lens housing in **mustard**.
  - **All sand:** every panel and the lens housing in **sand**.
  - **White, no logo:** B, C, D, E and F in **white #FFFFFF**; lens housing **white** too; **teal #2E6E6A** surround around the print slot; no logo on C.
  - All versions: A in black. The first three have a small **orange #D9632B surround around the print slot** on C and the logo above it. The mustard housing helps guests spot the camera.
  - Each comes in gloss and satin, so **8 versions** in all.
- **Rear door (E):** hinges on the left edge; cable hole in the lower left corner (my choice, easy to change).
- **Logo:** probably on C, above the print slot. To be decided for the final draft.
- **Finish:** make **two drafts** once every detail is agreed: one with **gloss** panels and one with **satin** panels, to compare side by side. Gloss is fine for the camera: the lens sits slightly back in its housing, which acts as a short hood.

## What the files are for

Pictures of a **prototype concept** for slikai.me, the /raise page and social media promotion. Not a manufacturing drawing: exact measurements get checked later, when the real box is built.

**Deliverables:** a 2D drawing (front, side and top views with the main sizes), a 3D model to rotate in the browser, and still images for the website and social media. Each comes in a gloss and a satin version.

## Files

- `drawing.html` / `drawing.png`: 2D drawing, top (B), front (A), right side (C) and back (E), with sizes.
- `viewer.html`: 3D model to rotate in the browser. Buttons for colour, finish, orientation and view.
- `renders/`: 32 stills, 1600 × 1000. Each of the 8 versions (4 colours × gloss/satin) in hero, side and back views, plus a portrait hero. Re-render with `render.ps1`.

## Still open

- **Camera vs housing depth:** the camera with its lens is about 126 mm long measured from the housing front (12 mm setback, 45 mm lens, 69 mm body). The housing is 120 deep, so the body would stick out about 6 mm at the back. A deeper housing would hit the handle, which is only 7.5 mm behind it. **Decided 3 Dec 2026: leave the housing and handle as they are for the concept pictures.** Check it when the real box is built.
- **Placeholders:** monitor thickness 40, slot height about 70 above the inside floor, acrylic 3, housing depth 120.

- **Printer in portrait (parked for now):** the printer has to sit level to print. Slikai may engineer a way to rotate it inside the box later. For now the model shows the landscape setup only, with the printer on F and the slot on C.
