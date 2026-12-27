---
name: "Monginis Rajarampuri — Patisserie Editorial System"
description: "Warm, appetizing editorial design system for Monginis Cake Shop, Rajarampuri, Kolhapur, pairing Playfair Display serif headings with Poppins body typography on a warm cream and chocolate brown palette."
---

## Overview

Monginis Cake Shop in Rajarampuri, Kolhapur is a neighbourhood celebration destination offering cakes, pastries, pizzas, sandwiches, pastas, soups, salads, and bakery snacks. This design system translates that warmth into a modern editorial patisserie experience—combining generous cream whitespace, rich chocolate typography, caramel and strawberry accents, authentic product photography, and smooth scroll-driven storytelling.

The aesthetic blends **Editorial Luxury** with **Warm Tactile Patisserie**: unhurried proportions, crisp product framing, subtle ambient shadows tinted in warm cocoa, and lightweight motion that respects `prefers-reduced-motion`.

## Colors

The palette preserves the exact bakery-inspired colors—Warm Cream (`#FFF8EF`), Vanilla (`#F4E7D5`), Chocolate Brown (`#452719`), Caramel (`#C68A52`), Strawberry Pink (`#E9A1A8`), Soft Peach (`#F4C9AD`), and White (`#FFFFFF`)—paired with contrast-compliant semantic roles for text, interactive controls, and dietary indicators.

- **Primary (`#452719`):** Chocolate Brown used for primary headings, key CTAs, and high-emphasis text on warm cream and vanilla surfaces.
- **Caramel (`#C68A52`) & Strawberry Pink (`#E9A1A8`):** Signature patisserie accents for highlights, decorative flourishes, active states, and celebration callouts, backed by deeper accessible text tones (`secondary` and `tertiary`) where needed for WCAG AA contrast.
- **Surfaces:** Warm Cream (`#FFF8EF`) serves as the primary canvas, stepping through Vanilla (`#F4E7D5`) and crisp White (`#FFFFFF`) for cards and elevated containers.

```yaml
colors:
  warm-cream: "#FFF8EF"
  vanilla: "#F4E7D5"
  chocolate-brown: "#452719"
  caramel: "#C68A52"
  strawberry-pink: "#E9A1A8"
  soft-peach: "#F4C9AD"
  white: "#FFFFFF"
  veg: "#1B6E3A"
  non-veg: "#A62626"
  primary: "#452719"
  on-primary: "#FFFFFF"
  primary-container: "#F4E7D5"
  on-primary-container: "#2E1408"
  secondary: "#855320"
  on-secondary: "#FFFFFF"
  secondary-container: "#FFDCC0"
  on-secondary-container: "#2D1600"
  tertiary: "#884E54"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFD9DC"
  on-tertiary-container: "#370C14"
  surface: "#FFF8EF"
  on-surface: "#452719"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F7F0E7"
  surface-container: "#F4E7D5"
  surface-container-high: "#E8E2D9"
  on-surface-variant: "#613F2F"
  outline: "#83746E"
  outline-variant: "#D5C3BC"
```

## Typography

A classic editorial serif-and-sans pairing: **Playfair Display** brings celebratory elegance and editorial authority to display headlines and section titles, while **Poppins** provides clean, friendly legibility for product labels, descriptions, prices, and navigation.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.1px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop layouts (`1280px`–`1440px`) use a centered max-width container (`max-w-7xl` / `1280px`) with a 12-column fluid grid, generous vertical section breathing room (`48px`–`72px`), and `24px` gutters. Mobile layouts (`360px`–`390px`) collapse to single-column or compact 2-column product grids with `16px` page margins and touch-friendly `44px+` tap targets.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering** (`warm-cream` `#FFF8EF` → `vanilla` `#F4E7D5` → `white` `#FFFFFF`) paired with soft cocoa-tinted ambient shadows and delicate `1px` `outline-variant` borders on interactive cards. Heavy drop shadows and neon glows are avoided so authentic bakery photography remains the focal point.

```yaml
shadows:
  cocoa-sm: "0 4px 16px -4px rgba(69, 39, 25, 0.08)"
  cocoa-md: "0 12px 32px -8px rgba(69, 39, 25, 0.12)"
  cocoa-lg: "0 24px 48px -12px rgba(69, 39, 25, 0.16)"
surfaces:
  patisserie-frame: "radial-gradient(circle at top left, #FFF8EF 0%, #F4E7D5 100%)"
  cream-dots-bg: "radial-gradient(rgba(198, 138, 82, 0.14) 1px, transparent 1px) / 20px 20px"
```

## Photography & Brand Mark

- **Brand mark:** Circular typographic `M` monogram (`primary` `#452719` fill, `on-primary` `#FFFFFF` Playfair Display glyph) paired with the `Monginis` wordmark and `Rajarampuri · Kolhapur` subtitle (no fictional vector logo).
- **Photography:** Exclusively real photographs extracted from the supplied reference PDF under `public/assets/`. Compact thumbnails sit inside warm `.patisserie-frame` containers with subtle CSS framing (`.photo-crop-square`, `.photo-crop-clean`) to hide outer screenshot borders without altering the original images.

## Shapes

Generous, patisserie-inspired curves give cards, pills, and buttons an approachable, handcrafted feel.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion communicates warmth and freshness without slowing down browsing. Implemented with **GSAP ScrollTrigger** (hero staggered entrance, scroll parallax, 6-step flour-to-pizza craft sequence, layered cake assembly sequence, animated `4.4` / `172` rating counters), **Framer Motion** (mobile drawer, product grid filtering, modal/lightbox transitions), and lightweight CSS keyframes (`floatSlow`, `floatAlt`). All scroll animations animate `transform` and `opacity` only, clean up via `gsap.context()` on unmount, and respect `prefers-reduced-motion: reduce`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  scroll-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  drawer-slide:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, celebratory, and authentic—never generic or exaggerated. Copy highlights real bakery offerings without fabricating establishment dates, founders, missing prices, or unverified claims.
- **Capitalisation:** Title Case for navigation items, category headings, and primary buttons; Sentence case for descriptions and review quotes.
- **Prices & Figures:** Display verified prices in Indian Rupees (`₹`) with `tabular-nums`, and keep verified rating figures distinct per source.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
