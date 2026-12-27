---
name: "Botanical Patisserie — Monginis Rajarampuri"
description: "Warm cream, botanical sage green, and terracotta editorial design system for Monginis Cake Shop, Rajarampuri, Kolhapur, inspired by organic patisserie framing and delicate botanical filigree."
---

## Overview

This alternative design system for **Monginis Cake Shop, Rajarampuri, Kolhapur** pairs an airy warm-cream canvas (`#F7F3E9`) with muted botanical sage green (`#869A8C`), deep forest green (`#3F5447`), and vibrant terracotta (`#E06B3D`) accents, framed by delicate botanical corner filigree and organic curved photography masks.

## Colors

```yaml
colors:
  surface: "#F7F3E9"
  surface-container-low: "#EFEAE0"
  surface-container: "#F4ECE2"
  surface-container-lowest: "#FFFFFF"
  sage: "#4E6456"
  sage-soft: "#869A8C"
  sage-light: "#C8D3C9"
  sage-dark: "#34463B"
  terracotta: "#B84A20"
  terracotta-hover: "#993B17"
  on-terracotta: "#FFFFFF"
  primary: "#34463B"
  on-primary: "#FFFFFF"
  primary-container: "#DCE5DD"
  on-primary-container: "#1E2D24"
  secondary: "#B84A20"
  on-secondary: "#FFFFFF"
  on-surface: "#233028"
  on-surface-variant: "#44544A"
  outline: "#849489"
  outline-variant: "#D6CFC3"
  veg: "#1B6E3A"
  non-veg: "#A62626"
  white: "#FFFFFF"
```

## Typography

**Playfair Display** anchors editorial display headlines and section titles, paired with **Poppins** for clean, friendly body copy, product labels, and pill CTAs.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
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

## Layout, Shapes & Elevation

- **Spacing:** `gutter-xs` (4px), `gutter-sm` (8px), `gutter-md` (16px), `gutter-lg` (24px), `gutter-xl` (32px), `section-sm` (48px), `section-lg` (72px), `page-margin` (24px).
- **Shapes:** Generous rounded corners (`sm: 8px`, `DEFAULT: 12px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `full: 9999px`) with circular plate frames and organic wave-cut hero photography.
- **Shadows:** Soft botanical-tinted ambient shadows (`0 8px 24px -6px rgba(47, 62, 53, 0.12)`).
- **Icons:** Inline SVGs and Material Symbols (`material-symbols-outlined`) in `sage-dark` (`#3F5447`), `white`, or `terracotta` (`#E06B3D`).
