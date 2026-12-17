# Variables

Everything in `projects/pumpkin-library/src/lib/shared/`. In a stylesheet, `@use 'shared' as *;` loads all Sass variables and mixins.

## Contents

- [Colors](#colors): [Surfaces](#surfaces), [Text](#text), [Brand](#brand), [Lines and states](#lines-and-states), [Status](#status)
- [Sass variables](#sass-variables): [Font size and line height](#font-size-and-line-height), [Spacing and layout](#spacing-and-layout), [Shadows](#shadows), [Border radius](#border-radius)
- [Typography mixins](#typography-mixins)
- [Breakpoints](#breakpoints)
- [Mixins](#mixins)
- [Animations](#animations)
- [Base styles](#base-styles)

## Colors

CSS custom properties with defaults in `shared/_theme.scss`. Each one also exists as a Sass variable without `--color-`, e.g. `--color-primary` → `$primary`. Override them in the app's global stylesheet: light in `:root`, dark in `@include dark-mode`.

Text on a colored surface uses its `text-on-…` partner. Change both together. All defaults meet WCAG AA: text 4.5:1, `border-strong` and `focus` 3:1. `border` is for decorative lines only and stays below 3:1.

### Surfaces

| Token | Use for | Light | Dark |
|---|---|---|---|
| `--color-background-primary` | page background | `#ffffff` | `#121212` |
| `--color-background-primary-transparent` | translucent header | `#ffffffef` | `#121212ef` |
| `--color-background-secondary` | second surface, e.g. a section | `#e8e8e8` | `#2e2e2e` |
| `--color-background-accent` | emphasized surface | `#4a4a4a` | `#4a4a4a` |
| `--color-surface` | cards, modal | `#f5f5f5` | `#1e1e1e` |
| `--color-overlay` | backdrop behind a modal, no text on it | `#00000080` | `#000000a6` |

### Text

| Token | Use on | Light | Dark |
|---|---|---|---|
| `--color-text-primary` | page background, surface | `#1a1a1a` | `#ededed` |
| `--color-text-muted` | page background, surface; less important text | `#595959` | `#a8a8a8` |
| `--color-text-on-background-secondary` | `background-secondary` | `#1a1a1a` | `#ededed` |
| `--color-text-on-background-accent` | `background-accent` | `#ffffff` | `#ffffff` |
| `--color-text-on-primary` | `primary` | `#ffffff` | `#121212` |
| `--color-text-on-secondary` | `secondary` | `#ffffff` | `#121212` |
| `--color-text-on-accent` | `accent` | `#ffffff` | `#121212` |

### Brand

| Token | Use for | Light | Dark |
|---|---|---|---|
| `--color-primary` | primary button, border of the secondary button | `#1a1a1a` | `#ededed` |
| `--color-secondary` | second brand color | `#525252` | `#b0b0b0` |
| `--color-accent` | highlights | `#0b5fcc` | `#6aa8ff` |

### Lines and states

| Token | Use for | Light | Dark |
|---|---|---|---|
| `--color-border` | dividers, decorative lines | `#e0e0e0` | `#333333` |
| `--color-border-strong` | borders of form controls | `#767676` | `#8a8a8a` |
| `--color-focus` | focus ring | `#0b5fcc` | `#6aa8ff` |
| `--color-shadow` | color of the `$shadow-*` filters | `#9e9e9e` | `#595959` |

### Status

| Token | Use for | Light | Dark |
|---|---|---|---|
| `--color-error` | error messages, alerts | `#c62828` | `#ff8a80` |
| `--color-text-on-error` | text on `error` | `#ffffff` | `#3b0a06` |
| `--color-success` | success alerts | `#2e7d32` | `#81c784` |
| `--color-text-on-success` | text on `success` | `#ffffff` | `#0d3311` |
| `--color-warning` | warnings | `#8a5300` | `#ffb74d` |
| `--color-text-on-warning` | text on `warning` | `#ffffff` | `#3d2600` |
| `--color-info` | notes | `#0b5fa5` | `#64b5f6` |
| `--color-text-on-info` | text on `info` | `#ffffff` | `#0a2a45` |

## Sass variables

Fixed values; an app cannot override them.

### Font size and line height

Use them through the typography mixins, which pair both values.

| Size | `$fontsize-…` | `$lineheight-…` |
|---|---|---|
| `xxs` | 0.8rem | 1.3rem |
| `xs` | 1rem | 1.5rem |
| `s` | 1.3rem | 1.8rem |
| `m` | 1.5rem | 2rem |
| `l` | 2rem | 2.5rem |
| `xl` | 2.5rem | 3rem |
| `xxl` | 3rem | 4rem |

### Spacing and layout

| Variable | Value | Use for |
|---|---|---|
| `$spacing-01` … `$spacing-05` | 0.3 / 0.5 / 0.8 / 1 / 2rem | gaps and padding inside a component |
| `$layout-01` … `$layout-03` | 3 / 5 / 10rem | space between sections |

### Shadows

Filters, use with `filter:`, not `box-shadow`. The color comes from the color tokens.

| Variable | Shadow |
|---|---|
| `$shadow-subtle` | below, in `shadow` |
| `$shadow-default` | above and below, in `shadow` |
| `$shadow-primary`, `$shadow-secondary`, `$shadow-accent` | above and below, in that brand color |
| `$shadow-header` | three layers for the header, in `text-primary` and `background-accent` |

### Border radius

| Variable | Value |
|---|---|
| `$border-top` | 2rem 2rem 0.5rem 0.5rem (round at the top) |
| `$border-bottom` | 0.5rem 0.5rem 2rem 2rem (round at the bottom) |

## Typography mixins

Set `font-size` and `line-height`. All but `typography-xxs` grow from `small-desktop` (1281px).

| Mixin | Below 1281px | From 1281px |
|---|---|---|
| `typography-xxs` | 0.8 / 1.3rem | 0.8 / 1.3rem |
| `typography-xs` | 0.8 / 1.3rem | 1 / 1.5rem |
| `typography-s` | 1 / 1.5rem | 1.3 / 1.8rem |
| `typography-m` | 1.3 / 1.8rem | 1.5 / 2rem |
| `typography-l` | 1.5 / 2rem | 2 / 2.5rem |
| `typography-xl` | 2 / 2.5rem | 2.5 / 3rem |
| `typography-xxl` | 2.5 / 3rem | 3 / 4rem |

## Breakpoints

Mobile first: `@include tablet { … }` applies from 991px upwards. Each mixin has a variable with the same name, e.g. `$tablet`.

| Mixin | From |
|---|---|
| `mobile-small` | 561px |
| `mobile-medium` | 761px |
| `tablet` | 991px |
| `small-desktop` | 1281px |
| `medium-desktop` | 1501px |
| `large-desktop` | 1921px, also in print |
| `huge-desktop` | 2250px, also in print |

## Mixins

| Mixin | Parameters (default) | Result |
|---|---|---|
| `flex` | `$direction: row, $justify: center, $align: center, $wrap: wrap` | flex container |
| `grid` | `$columns: 1fr, $rows: auto, $gap: 0, $justify-items: stretch, $align-items: stretch` | grid container |
| `transition` | `$properties: all, $duration: 600ms, $timing-function: ease-in-out, $delay: 0s` | transition |
| `tile-width` | `$columns, $gap` | width for 1 to 3 columns in a flex row with this gap |
| `border-top` | `$color` | 0.3rem border, round at the top |
| `border-bottom` | `$color` | 0.3rem border, round at the bottom |
| `border-elipse` | `$color` | 0.3rem border, corners alternate round and flat |
| `border-elipse-flip` | `$color` | like `border-elipse`, mirrored |
| `border-open` | `$color` | 0.2rem border on top and right only |
| `border-open-drop` | `$color` | 0.3rem border on top and left, top-left corner flat |
| `border-open-drop-right` | `$color` | 0.3rem border on top and right, top-right corner flat |
| `dark-mode` | `@content` | wraps the content in the dark theme selectors; global stylesheet only |

## Animations

Not part of `@use 'shared'`. Load them in the component that uses them: `@use 'shared/animations';`, then e.g. `animation: slide-in 600ms ease-out;`.

| Keyframes | Effect |
|---|---|
| `Grow`, `GrowLeft` | slides in from the right / left with an overshoot |
| `slide-in` | drops in from above, blurred and stretched |
| `pop-up-top` | moves up 20px |
| `pop-up-down` | moves down 20px into place |
| `text-pop-up-top` | text moves down 50px with a layered shadow |
| `tracking-in` | letter spacing contracts while fading in |
| `flip-in` | flips in on the horizontal axis |
| `jello-horizontal` | wobbles |

## Base styles

Resets in `shared/_base.scss`. Not part of `@use 'shared'`. Load them once in the app's global stylesheet: `@use 'shared/base';`.

| Selector | Reset |
|---|---|
| `*`, `::before`, `::after` | `box-sizing: border-box`, no margin |
| `html` | no automatic font enlargement on mobile (`text-size-adjust`) |
| `body` | `line-height: 1.5`, long words wrap, automatic hyphenation (needs a correct `lang` on `<html>`) |
| `a` | text color of the parent, underline kept, focus ring in `--color-focus` |
| `input`, `button`, `textarea`, `select` | font and color of the parent |
| `button` | no background, border or padding, pointer cursor |
| `fieldset` | no border or padding |
| `ul`, `ol` | no bullets, no padding |
| `table` | collapsed borders |
| all, with `prefers-reduced-motion: reduce` | animations and transitions end at once, no smooth scrolling |
