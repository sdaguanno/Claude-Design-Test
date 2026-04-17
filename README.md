# Cafe Olé Design System

> Mushroom coffee, Ocean Park, Santa Monica. Warm, wide-awake, neighborhoody.

Cafe Olé is a trendy-but-approachable new café specializing in **mushroom-based coffee** (lion's mane, reishi, chaga and cordyceps blended into espresso drinks). We live on a shady corner in **Ocean Park, Santa Monica** — two blocks from the sand, with salt on the windows and succulents in the planters. The whole brand lives in the Venn diagram between *California surf café*, *functional wellness*, and *neighborhood coffee shop*. Wholesome, not clinical. Grounded, not woo-woo.

## Products

1. **Marketing website** (`ui_kits/website/`) — a one-shop lander with menu, story, hours, location, and an order-ahead CTA.
2. **Mobile ordering app** (`ui_kits/app/`) — order ahead, customize your drink, pick up from the bar. Loyalty ("Cap Club") built in.

## Sources

The user attached the GitHub repo [`sdaguanno/Claude-Design-Test`](https://github.com/sdaguanno/Claude-Design-Test), which was **empty at time of build** (no commits / files). No existing code, Figma, or decks were provided. The system below is therefore built **from scratch** against the written brief:

> *"Cafe Olé is a trendy but approachable new cafe in Ocean Park, Santa Monica that specializes in mushroom-based coffee. Warm earthy palette. Trendy sans or slab serif for display; clean geometric sans for body."*

## Index

- `README.md` — you are here (brand context, content fundamentals, visual foundations, iconography)
- `colors_and_type.css` — design tokens (CSS custom properties) for color + type
- `fonts/` — webfonts used by the system
- `assets/` — logos, marks, textures, icon set, photography placeholders
- `preview/` — design-system preview cards (rendered on the Design System tab)
- `ui_kits/website/` — marketing site UI kit (components + interactive demo)
- `ui_kits/app/` — mobile ordering app UI kit (components + interactive demo)
- `SKILL.md` — skill entrypoint for Claude Code compatibility

---

## Content fundamentals

**Voice** — warm, wry, slightly knowing. We know "mushroom coffee" sounds like a wellness cult; we're not one. We write like the barista who remembers your order and also knows what day the new Sally Rooney drops. A little Ocean Park sun-bleach.

**Person** — **You & us, never "one"**. First-person plural when the café speaks ("*we pull our shots on a Linea Mini*"), second person when we talk to the guest ("*your usual, with an extra half-shot?*"). Never third-person corporate ("*customers can enjoy...*").

**Casing** — **Sentence case everywhere.** Menu items, buttons, headings. Title Case feels like an airport menu. We reserve ALL CAPS for tiny labels (`FEATURED`, `SOLD OUT`) and the occasional display moment.

**Punctuation** — em-dashes are fine. Oxford commas yes. Exclamation points rarely — mostly the logo's one (`Olé!`) does the heavy lifting.

**Emoji** — essentially no. The one exception: the 🍄 mushroom glyph used *very* sparingly as a bullet in the app, and only when it reads as a design element, not as "fun chat." Prefer the custom mushroom icon from `assets/icons/`.

**What we sound like — examples**

- ✅ "Lion's mane latte. Sharper than it sounds."
- ✅ "Order ahead, skip the line, sip by the sand."
- ✅ "Today we opened at 6:30. Tomorrow, probably the same."
- ✅ "Your 2nd cap this week is on us."
- ❌ "Unlock your cognitive potential with adaptogenic mushrooms!"
- ❌ "Welcome to Cafe Olé, where quality meets community."
- ❌ "Join our rewards program today for exclusive benefits."

**Product copy rules**

- Name the drink first. Describe second. No adjective parades.
- Numbers as numerals once past two (`2 shots`, `180°F`, `$5.75`).
- Prices unpadded, no trailing zeros stripped (`$5.75`, not `$5.75 USD`).
- Times lowercase with period-less am/pm (`6:30am`, `4pm`).

---

## Visual foundations

### Color
A warm earth palette with one cool accent (a nod to the ocean four blocks west). Terracotta is the hero. Cream is the page. Espresso is ink. Full tokens in `colors_and_type.css`.

| Role | Token | Hex |
|---|---|---|
| Page background | `--cream` | `#F5EBD8` |
| Surface / card | `--sand` | `#E8DCC4` |
| Primary ink | `--espresso` | `#2B1D14` |
| Secondary ink | `--mycelium` | `#6B4A2B` |
| Primary accent | `--terracotta` | `#C75A3C` |
| Highlight | `--sunbleached` | `#E8A04A` |
| Forest (mushroom cue) | `--moss` | `#6B7A4A` |
| Ocean cool accent | `--ocean` | `#5A7A8C` |

Rules: **Terracotta is rare.** It's for the one primary action on a screen. Sunbleached for highlights/hover. Moss for secondary chips and mushroom-related tags. Ocean only on links/info, never next to terracotta (muddy).

### Type
- **Display**: **Caprasimo** — chunky neo-slab, very 2024 café. Used for logos, H1, big price tags.
- **Body**: **Sofia Sans** — geometric sans, wide weight range, clean at small sizes.
- **Mono**: **JetBrains Mono** — receipts, timestamps, order numbers.

Scale is a 1.25 (major third), anchored at 16px body.

### Spacing + layout
- Base unit: **4px**. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Content max-width **1200px** on desktop, 720px for long-form text.
- **Generous negative space.** Cards breathe. The brand is "a quiet morning," not "a full dashboard."

### Backgrounds + texture
- Default background is flat `--cream`. No gradients on the page.
- One reusable **paper-grain texture** (`assets/textures/grain.svg`) layered at ~8% opacity on hero sections and card surfaces. Gives physical warmth without being kitsch.
- Full-bleed photography is used sparingly — only on hero and story sections. Imagery is **warm, slightly golden, slight film grain**, never cold digital. Subjects are drinks, hands, tile, shadow patterns, the Pacific.
- No repeating geometric patterns. No blurred circle "blobs."

### Borders + radii
- Radii are **friendly but not bubbly**. `--radius-sm: 6px`, `--radius-md: 12px`, `--radius-lg: 20px`, `--radius-pill: 999px`. Avatars + tags are pills. Cards are `--radius-lg`. Buttons are `--radius-pill`.
- Borders when used are **1px hairline** in `--espresso` at 12% alpha. We prefer tonal background changes over hard borders.

### Shadows + elevation
- Two shadows total.
  - `--shadow-soft`: `0 1px 2px rgba(43,29,20,.06), 0 8px 24px rgba(43,29,20,.06)` — resting cards
  - `--shadow-lifted`: `0 2px 4px rgba(43,29,20,.08), 0 16px 40px rgba(43,29,20,.12)` — menus, modals, floating buttons
- Never a dark drop-shadow on dark surfaces. No glow shadows.

### Interaction states
- **Hover**: surfaces darken by 4% (a touch warmer/darker, not cooler). Buttons lift with a `1px` translate-up. Links underline.
- **Press**: 96% scale on buttons (`transform: scale(.96)`), no ripple. Brief — 120ms.
- **Focus**: 2px `--sunbleached` ring, 2px offset. Keyboard-first; matches brand.
- **Disabled**: 40% opacity, cursor `not-allowed`.

### Motion
- Easing: **`cubic-bezier(0.22, 1, 0.36, 1)`** (a soft out-expo). Gentle settle, never bouncy/springy.
- Duration: 120ms micro-interactions, 220ms layout transitions, 400ms page-in.
- **No bounce, no spring, no parallax.** The brand moves like a ceiling fan on a warm morning.
- Fades + tiny translates only. Never slide-across-screen.

### Transparency + blur
- Navigation bar uses **saturated blur** when content scrolls under it: `backdrop-filter: saturate(140%) blur(14px)` with `rgba(245,235,216,.7)` cream tint. Otherwise the brand avoids glassmorphism.
- Toasts/snackbars: solid `--espresso` ink, `--cream` text. No blur.

### Cards
- Background: `--sand`. Radius: `--radius-lg` (20px). Shadow: `--shadow-soft`. No border.
- Inside padding: 24px on mobile, 32px on desktop.
- Optional paper-grain overlay at 6% opacity for warmth.

### Layout rules
- **Fixed elements**: navigation bar (top), order-cart FAB (bottom-right on app), now-playing bar if added later. No floating chat bubbles.
- **Sticky**: section headers may stick on long menu pages.

---

## Iconography

**Approach** — custom outline icons that feel drawn with a brush pen: **1.75px stroke, round caps, round joins, friendly corners**. The set is kept intentionally small — we'd rather use a word than a generic icon.

**Sources**
- **Primary set**: [**Lucide**](https://lucide.dev/) via CDN (`https://unpkg.com/lucide@latest`). Lucide's rounded-cap outline style matches the brand direction precisely.
- **Brand-specific icons** (mushroom, coffee cup with foam heart, wave, sun) are custom SVGs in `assets/icons/`. These are the only icons drawn specifically for Cafe Olé.

**Weights + sizes**
- Stroke 1.75px (Lucide default is 2, we override via `stroke-width="1.75"`).
- Common sizes: 16, 20, 24, 32. Match to adjacent text's cap-height.
- Color: inherit `currentColor`. Never hard-coded.

**Emoji + unicode**
- **No emoji in UI chrome.** Don't use 🍄 for the mushroom drink tag — use `assets/icons/mushroom.svg`.
- Unicode arrows (→, ←) are fine inline for "learn more →" style CTAs.

**Logo**
- Primary wordmark: `assets/logo-wordmark.svg` — Caprasimo "Cafe Olé" with the *olé* accent doubling as a coffee-foam swoosh.
- Mark: `assets/logo-mark.svg` — a circular stamp version for favicons, app icon, and small spaces.

---

## Font substitution — flag for the user

No font files were provided. The system uses **Caprasimo** (display) and **Sofia Sans** (body), both free on Google Fonts, loaded via `@import` in `colors_and_type.css`.

If you have a bespoke brand face (common for independent cafés — e.g. a foundry face like Dinamo's *Whyte* or a custom-drawn logotype), **please drop the `.woff2` files into `fonts/` and update `colors_and_type.css`**.

---

*Built from the written brief — no codebase, Figma, or deck was provided. See the "Caveats" note returned by the agent for what to double-check.*
