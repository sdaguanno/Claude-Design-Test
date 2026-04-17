# Website UI Kit

Marketing site for Cafe Olé. Sticky nav with blur, a warm hero, info ribbon, filterable menu grid, story split, visit + map panel, footer.

## Files
- `index.html` — full interactive demo (Nav, Hero, Ribbon, Menu, Story, Visit, Footer)
- `website.css` — UI-kit-specific CSS on top of `colors_and_type.css`

## Components (in `index.html`)
- `Nav` — brand + links + CTAs, backdrop-blurred
- `Hero` — display h1 with terracotta accent word, lead copy, dual CTA, art panel
- `Ribbon` — espresso ribbon with live status (hours / "now brewing")
- `Menu` — chip filter + 3-col item grid. Click chips to filter.
- `Story` — 2-col split w/ portrait placeholder + body
- `Visit` — hours table + map placeholder with terracotta pin
- `Footer` — 4-col dark footer

## Interaction notes
- Menu category chips filter items live.
- Uses only design tokens from `colors_and_type.css` — no hardcoded colors in component CSS except the placeholder gradients.
- Placeholders (gradient rectangles) stand in for real photography. Replace with warm, slightly-golden, light-film-grain imagery.
