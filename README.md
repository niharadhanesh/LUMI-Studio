# LUMI Studio

A minimal, high-end skincare & beauty landing page built with React + Vite,
using Framer Motion for scroll reveals and hover interactions.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Navbar.jsx              sticky nav, shrinks on scroll, mobile menu
    Hero.jsx                load-in "waking up" animation + ambient glow pulse
    Values.jsx               statement line with the leaf glyph inline
    Services.jsx             desktop 4-up cards, image crossfade + arrow rotate on hover
    ServicesMobilePromo.jsx  the mobile-only feature card (roller image + pills)
    About.jsx                founder section
    Gallery.jsx               simple offset photo grid
    Footer.jsx                booking CTA + contact
    LeafGlyph.jsx            the signature leaf icon, reused as the site's motif
  data/
    services.js              service copy + image URLs
  index.css                  design tokens (color/type/spacing) + shared styles
```

## Imagery

Every image currently points at [Lorem Picsum](https://picsum.photos) with a
fixed seed, so the layout looks finished but uses no real photography. Swap
each `image` / `hoverImage` URL in `src/data/services.js`, and the `src`
props in `Hero.jsx`, `About.jsx`, `ServicesMobilePromo.jsx`, and
`Gallery.jsx`, for your own studio shots — the aspect ratios and crop
positions are already tuned, so real photos should drop straight in.

## Design tokens

Defined at the top of `src/index.css`:

- **Color** — cream `#f7f2e8`, deeper cream `#f1e9da`, beige `#eae0cc`,
  taupe `#b9a487`, dark taupe `#8a6f4e`, ink `#2b2318`, sage `#7c8a63`
  (used only for the leaf glyph).
- **Type** — `Fraunces` (serif, variable optical size) for headlines and
  service titles; `Jost` (geometric sans) for nav, body copy, and labels.
- **Signature element** — the stylized leaf glyph. It appears inline in the
  "leaves you 🍃 feeling your best" line, as every section's eyebrow icon,
  and its rotation is echoed in the service-card hover arrow.

## Motion

- Smooth scroll is enabled globally (`scroll-behavior: smooth`), respected
  under `prefers-reduced-motion`.
- Section content fades/slides in on scroll via Framer Motion's
  `whileInView`, once each, so nothing re-triggers on scroll-back.
- The hero image scales in on load; a soft radial glow pulses gently in a
  slow loop.
- Service cards crossfade between two images on hover and rotate the arrow
  glyph 45°.
