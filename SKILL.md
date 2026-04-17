---
name: cafe-ole-design
description: Use this skill to generate well-branded interfaces and assets for Cafe Olé, the mushroom-coffee cafe in Ocean Park, Santa Monica — either for production or throwaway prototypes / mocks / slides. Contains essential design guidelines, colors, type, fonts, brand assets, and UI kit components for prototyping.
user-invocable: true
---

# Cafe Olé — Design skill

Read the `README.md` file within this skill first — it covers brand voice, visual foundations, iconography, and how the palette and type tokens are expressed. Then explore the other files:

- `colors_and_type.css` — CSS custom properties for colors, type, spacing, radii, shadows, motion
- `assets/` — logo, mark, brand icons (mushroom, coffee cup, wave, sun), paper-grain texture
- `preview/` — spec cards for the design-system (great reference for "what does a card/button/etc. actually look like")
- `ui_kits/website/` — marketing-site components and a working demo (`index.html`)
- `ui_kits/app/` — iOS ordering-app components and a working demo (`index.html`)

## When creating visual artifacts (slides, mocks, throwaway prototypes)

- Copy assets out into your output folder rather than linking across folders.
- Import `colors_and_type.css` at the top of every HTML file you create. Use its tokens (`--terracotta`, `--cream`, `--font-display`, etc.) — never hardcode hex values.
- Use **Caprasimo** for display / H1 / big prices; **Sofia Sans** for body and UI; **JetBrains Mono** for order numbers and receipts.
- Terracotta is reserved for the one primary action on a screen.
- Keep emoji out of UI chrome. Use the custom icons in `assets/icons/` for brand-specific glyphs; use Lucide via CDN for everything else.

## When working on production code

Copy the rules from this skill's `README.md` into your context and treat them as house style. The CSS token file can be imported or inlined as-is.

## If the user invokes this skill without other guidance

Ask what they want to build or design, ask a few clarifying questions (audience, surface, fidelity, how many variations), then act as an expert brand designer — outputting either HTML artifacts or production code depending on the need.
