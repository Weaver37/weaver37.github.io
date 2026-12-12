---
version: alpha
name: Weaver37
description: Independent technology and AI consulting. One page, dark by default, one teal accent.
colors:
  # Dark theme: the default, set on <html data-theme="dark">
  primary: "#2dd4bf"
  primary-strong: "#5eead4"
  on-primary: "#0b0d10"
  background: "#0b0d10"
  surface: "#111419"
  surface-raised: "#191d24"
  text: "#f2f3f5"
  text-secondary: "#a4aab6"
  text-muted: "#838a96"
  border: "#21252d"
  border-strong: "#323845"
  # Light theme: the :root values in styles.css. Flat light-* names, so
  # tools that do not read nested groups still see them.
  light-primary: "#0f766e"
  light-primary-strong: "#115e59"
  light-on-primary: "#ffffff"
  light-background: "#faf9f7"
  light-surface: "#f2f0ec"
  light-surface-raised: "#e9e6e0"
  light-text: "#191b1f"
  light-text-secondary: "#52565f"
  light-text-muted: "#666a74"
  light-border: "#e2dfd8"
  light-border-strong: "#cfccc4"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 5.5rem
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: -0.035em
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 2.75rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.025em
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  subtitle:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.65
    letterSpacing: -0.015em
  lead:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  body-lg:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.65
  button:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.25
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0.08em
rounded:
  sm: 8px
  md: 10px
  lg: 14px
spacing:
  gutter: 2rem
  gutter-mobile: 1.25rem
  card-gap: 1.25rem
  card-padding: 2.5rem
  header-gap: 3.5rem
  section: 7rem
  section-mobile: 4.5rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 0.8125rem 1.75rem
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
  button-primary-light:
    backgroundColor: "{colors.light-primary}"
    textColor: "{colors.light-on-primary}"
  button-primary-light-hover:
    backgroundColor: "{colors.light-primary-strong}"
    textColor: "{colors.light-on-primary}"
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 1rem 2.25rem
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  card-light:
    backgroundColor: "{colors.light-background}"
    textColor: "{colors.light-text-secondary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  rail-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.lg}"
    padding: 2.25rem 2rem
  rail-card-light:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text-secondary}"
    rounded: "{rounded.lg}"
    padding: 2.25rem 2rem
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 0.75rem 0.875rem
  input-light:
    backgroundColor: "{colors.light-background}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.md}"
    padding: 0.75rem 0.875rem
  eyebrow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
  eyebrow-light:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text-muted}"
    typography: "{typography.label}"
  icon-button:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.sm}"
    size: 36px
  icon-button-hover:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.text}"
  icon-button-light-hover:
    backgroundColor: "{colors.light-surface-raised}"
    textColor: "{colors.light-text}"
---

# Design System: Weaver37

## Overview

**Creative North Star: "The Quiet Workbench"**

The page should feel like the desk of someone who builds things: dark, calm,
ordered, with one coloured light on. Nothing sells. A single statement, a few
plain sections, and a way to start a conversation. The restraint is the
credibility: an independent consultant's site that looks like it was made by
the person you would be working with, not by a marketing team.

Dark is the default theme because the work is technical and the page is mostly
read on a laptop in working light. The light theme is a full equal, warm
off-white instead of pure white, and every value has a counterpart in both.

**Key Characteristics:**

- One accent colour, used for action and for small markers, never for surfaces.
- Near-black and warm off-white grounds; depth comes from tone, not shadow.
- Heavy, tight sans headlines against relaxed body text.
- Monospace only for labels and indices, never for prose.
- Texture kept to two quiet layers: a fading dot grid in the hero and a film
  grain over everything. No glows, no gradient text.
- Motion happens once, on arrival, then the page holds still.

## Colors

A neutral ramp of four tones per theme and one teal accent. The CSS custom
properties in `styles.css` are the source of truth; the token names here map to
them (`primary` is `--accent`, `background` is `--bg-primary`, `surface` is
`--bg-secondary`, `surface-raised` is `--bg-tertiary`).

### Primary

- **Signal Teal** (`primary`): the call-to-action button, the full stop after
  the headline, index numbers, focus rings and text selection.
  Bright mint on dark, deep teal on light, so it passes AA on both grounds.
- **Signal Teal, strong** (`primary-strong`): hover state of the primary
  button only.
- **On-primary** (`on-primary`): text on the accent. Near-black on the dark
  theme's bright teal, white on the light theme's deep teal.

### Neutral

- **Ground** (`background`): the page, and the face of cards and inputs.
- **Band** (`surface`): alternate section bands (What I do, How I work,
  Contact) and the "Working together" rail.
- **Raised** (`surface-raised`): hover fill on small controls.
- **Ink** (`text`): headings and emphasised lines.
- **Ink, secondary** (`text-secondary`): body copy and navigation links.
- **Ink, muted** (`text-muted`): eyebrow labels and footer text. Lightest text
  allowed; it is tuned to pass AA for small text on `surface`.
- **Rule** (`border`) and **Rule, strong** (`border-strong`): hairlines.
  `border` at rest, `border-strong` on hover and for the top rule of each
  step in How I work.

### Named Rules

**The One Light Rule.** Teal is the only hue on the page. It marks what can be
acted on and what is being counted. It is never a background for a section, a
card, or a block of text.

**The Both Themes Rule.** A colour is never written as a literal in a
component. Add a custom property to `:root` and to `[data-theme="dark"]`, then
use the property.

## Typography

**Display and body font:** Inter, loaded as a variable font (weights 400 to
800), with the system sans stack as fallback. One family carries everything
from the 800-weight headline to body copy; hierarchy comes from weight, size
and tracking.

**Label font:** JetBrains Mono (400 and 500). Used for eyebrows, section
numbers and list indices.

### Hierarchy

- **Display** (800, `clamp(2.25rem, 10.5vw, 5.5rem)`, line-height 1.08,
  tracking -0.035em): the hero headline only. Solid `text`, never a
  gradient. Ends in a teal full stop.
- **Headline** (700, `clamp(1.875rem, 3.6vw, 2.75rem)`, line-height 1.15,
  tracking -0.025em, balanced wrap): section titles. The closing "Let's talk"
  runs slightly larger and at 800.
- **Title** (700, 1.5rem, line-height 1.2, tracking -0.02em): card titles and
  the rail title.
- **Subtitle** (700, 1.25rem, tracking -0.015em): step names in How I work.
- **Lead** (400, 1.25rem, max 36rem wide): hero supporting copy. Drops to
  1.0625rem under 480px.
- **Body** (400, 1.0625rem, line-height 1.65): everything else. Text blocks
  are capped between 26rem and 38rem wide.
- **Body, large** (400, 1.125rem): the About paragraphs.
- **Small** (500, 0.9375rem): navigation and footer links, form labels.
- **Label** (mono 500, 0.8125rem, tracking 0.08em, uppercase): eyebrows.
  Indices use the same face and size at 400, in teal, without uppercase.

### Named Rules

**The Mono Is a Marker Rule.** Monospace never sets a sentence. It labels and
counts.

## Layout

A single centred column, 1160px at most, with 2rem side gutters (1.25rem under
768px). Sections are full-width bands that alternate between `background` and
`surface`, separated by a 1px rule, with 7rem of vertical padding (4.5rem under
768px; the closing contact band takes 8rem and 5rem).

Sections vary their internal grid instead of repeating one: stacked full-width
cards split 0.7fr / 1.3fr (What I do), a sticky heading beside a ruled list
(Where I can help), four ruled columns (How I work), prose beside a sticky rail
(About), and a two-column close (Contact). The hero is a single left-aligned
column on the same container, so its text starts on the same edge as the logo
and every section title. It is at least 80vh tall, which leaves the top of the
next section showing on the first screen.

Breakpoints: 960px collapses two-column grids to one and How I work to two
columns; 768px switches to the hamburger menu and tighter padding; 480px takes
How I work to one column and makes the hero button full width. The navbar is
fixed at 68px; `scroll-padding-top` on `html` keeps anchor targets clear of it.

## Elevation & Depth

Flat by default. Depth comes from tonal steps between `background` and
`surface` and from 1px rules. Shadow appears only where something has actually
lifted.

**Shadow Vocabulary**

- `--shadow-md` (`0 6px 20px -8px`, 14% warm black on light, 55% black on
  dark): a service card on hover, and the modal.
- Accent lift (`0 8px 24px -6px`, 45% of the accent): the primary button on
  hover.
- `--shadow-sm` is defined and currently unused.

The navbar is transparent at the top of the page and becomes a blurred,
translucent bar with a bottom rule once the page scrolls 20px.

## Shapes

Softly rounded rectangles on a three-step scale: 8px for small controls (theme
toggle, modal close), 10px for buttons and inputs, 14px for cards, the rail and
the modal. Every surface that has an edge
has a full 1px border in `border`; there are no one-sided accent bars.

## Motion

Motion marks arrival and response, nothing else.

- **Hero entrance:** the headline is there from the first paint. The eyebrow,
  copy and button rise 12px and fade in over 0.45s with
  `cubic-bezier(0.22, 1, 0.36, 1)`, staggered 0.06s apart. Runs once.
- **Scroll reveal:** `.scroll-animate` elements rise 22px and fade in over 0.6s
  on the same curve the first time they enter the viewport. Only active when
  scripts run (the `.js` class), so content is visible without JavaScript.
- **Hover and press:** 0.15s to 0.2s ease on colour, border and transform.
  Buttons lift 1px on hover and scale to 0.96 on press; service cards lift 3px.
- **Cursor spotlight:** cards with `.spotlight-card` show a soft teal glow and
  a lit border segment that follow a fine pointer.
- **Reduced motion:** every entrance and the spotlight are switched
  off under `prefers-reduced-motion: reduce`; content is shown in its final
  state.

Animate `transform` and `opacity`. List the properties in every `transition`;
never `transition: all`.

## Components

- **Primary button** (`button-primary`, `.btn.btn-primary`): solid teal,
  on-primary text, 600 weight, 10px radius. Hover darkens or brightens to
  `primary-strong`, lifts 1px and gains the accent shadow; press scales to
  0.96; keyboard focus shows the 2px teal outline. `.btn-lg` is the larger
  closing variant. It is the only button style: there is one action on the
  page, "Let's talk".
- **Service card** (`card`, `.service-card`): `background` face on a `surface`
  band, 1px border, 14px radius, 2.5rem padding. Mono index and title on the
  left, description on the right. Hover strengthens the border, lifts 3px and
  adds `--shadow-md` plus the spotlight.
- **Rail card** (`rail-card`, `.about-rail`): the inverse, a `surface` panel on
  the `background` band, sticky beside the About text on wide screens.
- **Ruled list** (`.when-list`, `.how-step`): items separated by 1px rules
  with a teal mono index. No card, no icon.
- **Eyebrow** (`eyebrow`, `.eyebrow`): mono uppercase label in `text-muted`
  above a heading.
- **Navigation** (`.navbar`): brand mark and wordmark left, four text links and
  the theme toggle right. Links are `text-secondary`, turn `text` on hover and
  draw a 1.5px teal underline. Under 768px the links move into a full-width
  panel opened by the hamburger, which closes on Escape, on a link click and
  on an outside click.
- **Theme toggle** (`icon-button`, `.theme-toggle`): 36px bordered square
  showing the icon of the theme it switches to, with a 44px hit area.
- **Contact modal** (`.modal`): 480px dialog on a blurred dark scrim, 14px
  radius. Focus moves to the first field, the page behind is inert, and focus
  returns to the opener on close. The close button is a 44px target.
- **Field** (`input`, `.form-group`): label above a bordered input, 10px
  radius, 16px text so iOS does not zoom. Focus turns the border teal and adds
  a soft 3px ring.
- **Toast**: result of a form submission, top right, announced to screen
  readers. Errors stay for 8 seconds and include the fallback email address.

## Do's and Don'ts

### Do:

- **Do** use the existing custom properties (`--accent`, `--bg-primary`,
  `--text-secondary`, and the rest) so both themes work without extra code.
- **Do** keep teal for actions and indices.
- **Do** alternate section bands between `background` and `surface`, divided
  by a 1px rule.
- **Do** give each new section its own internal grid; reuse the 1160px
  container and the 7rem rhythm.
- **Do** keep body copy at 1.0625rem and cap its width under 38rem.
- **Do** switch new motion off under `prefers-reduced-motion`.
- **Do** keep icons as inline SVG using `currentColor`, 18px, 2px stroke.

### Don't:

- **Don't** add a second accent hue, or use teal as a section or card fill.
- **Don't** write colour literals in component rules.
- **Don't** set sentences in JetBrains Mono.
- **Don't** add looping or scroll-linked animation, a gradient on text, or a
  glow behind content.
- **Don't** use `transition: all`, or animate layout properties such as
  `left`, `width` or `height`.
- **Don't** put a card inside a card, or add a one-sided coloured border to a
  rounded box.
- **Don't** introduce an icon font, a framework or a build step; the site is
  three static files.
