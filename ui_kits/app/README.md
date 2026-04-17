# Mobile App UI Kit

iOS-style ordering app for Cafe Olé. Two iPhone frames side-by-side:
the **order flow** (home → cart → confirm) and the **Cap Club** (loyalty).

## Files
- `index.html` — interactive demo (tap drinks → cart → place order → see the confirmation screen)
- `components.jsx` — reusable Cafe-Olé-branded components
- `ios-frame.jsx` — iOS device bezel scaffolding (status bar, dynamic island, home indicator)

## Components
- `AppTopBar` — brand row with sign-in avatar
- `GreetingCard` — dark espresso hero "your usual?" prompt
- `CategoryChips` — filter row (Mushroom / Classic / Cold / Pastry)
- `MenuItem` — drink row with gradient thumb, tags, price
- `CartFab` — floating terracotta "view cart" action
- `TabBar` — 4-tab bottom nav (Order · Cap Club · Past · Account)
- `CapClubCard` — dashed-border loyalty punch card

## Interaction
- Tap **Order it now** or any menu row → adds to cart. Cart FAB appears.
- **View cart** → itemized list + subtotal + place-order button.
- **Place order** → confirmation screen with order #, pickup time, and reset.

## Branding notes
All brand colors are inlined as constants in `components.jsx` because JSX
components run in the blob context — but the values mirror the tokens in
`colors_and_type.css` 1:1.
