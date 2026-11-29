Card is a rounded box, used for the two products and the four steps.

- **Product card:** `card` fill, `radius-card`, `outline-card`, 40px padding (28px on phones). Contents in order: a Tag pill (`rust` "Za vjenčanja" for Photo Booth, `teal` "Rođendani i ostalo" for Photo Box), the name in Fraunces `h2`, one sentence in `body`, a short list, and a price row pinned to the bottom with "Cijena po događaju" and a dark Button.
- **Step card:** sits on the `brown` band. `radius-step`, 28px padding, one fill per step in order `orange`, `mustard`, `sage`, `paper`, all with `espresso` text. A big Fraunces number (`step-number`), then an `h3` title and one sentence.
- **Consumer provides:** the title, copy and, for products, the confirmed EUR price. Until the price is confirmed the row reads "Cijena po događaju" with a "Javi se za ponudu" / "Get a quote" button.
- **Do:** let content set the height and use an auto-fit grid that drops to one column on phones.
- **Don't:** add shadows, square the corners, nest cards, or put white text on `orange` or `mustard`.
