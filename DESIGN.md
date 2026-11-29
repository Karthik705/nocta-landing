---
name: Nocta
description: Sleep gummies sold in the light of one low moon. A night-ink landing system with a single warm accent.
colors:
  ink: "#0a0f1e"
  night: "#111a33"
  night-2: "#18234a"
  moon: "#efd6a2"
  paper: "#f1ece2"
  mist: "#a3abc2"
  line: "rgb(239 214 162 / 0.14)"
  amber-glass: "#b9742c"
typography:
  display:
    fontFamily: "Gloock, 'Iowan Old Style', Georgia, serif"
    fontSize: "clamp(2.9rem, 2rem + 3.4vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Gloock, 'Iowan Old Style', Georgia, serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  numeral:
    fontFamily: "Gloock, 'Iowan Old Style', Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Hanken Grotesk Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  ctl: "12px"
  card: "20px"
  pill: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-md: "2.5rem"
  container: "76rem"
  panel-pad: "1.5rem"
  card-pad: "1.75rem"
  section: "5.5rem"
  section-lg: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.moon}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.ctl}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "#f6e3b8"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    padding: "0 1.6rem"
    height: "3.25rem"
  button-quiet-hover:
    textColor: "{colors.moon}"
  panel:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.panel-pad}"
  bundle-option:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    padding: "0.75rem 1rem"
  bundle-option-selected:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.paper}"
  badge:
    backgroundColor: "rgb(239 214 162 / 0.15)"
    textColor: "{colors.moon}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.5rem"
  input:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    padding: "0 1rem"
    height: "3.25rem"
  announcement-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.mist}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
---

# Design System: Nocta

## Overview

**Creative North Star: "One Lamp Left On"**

The whole system behaves like a bedroom at the hour the product is for: the room is ink-dark, everything in it is a slightly lighter shade of the same night, and there is exactly one warm source. That source is moonlight, and it lands only where a decision is made or a number matters: the primary button, the price, a dose, a selected bundle, a small icon stroke. Everything else is paper-white type, mist-grey support text and hairlines drawn in moonlight at very low strength.

Density is calm and long-form. Sections breathe on generous vertical padding, headings are set large in a high-contrast serif, and body copy stays in a plain grotesk at comfortable reading size. Depth comes from stepping between three tones of navy rather than from shadows; the only real shadows belong to drawn objects (bottles, gummies) and to the cart drawer that slides over the page.

The world is drawn, not photographed: an amber-glass bottle with a paper label, matte translucent gummies dusted with sugar, a low moon disc, a hairline shelf and a still, sparse star field. Motion is reserved for moments of choice and arrival, never for scroll decoration.

**Key Characteristics:**
- Ink ground, three-step navy tonal layering, one warm accent.
- Gloock serif for headlines and key numerals; Hanken Grotesk for everything a reader acts on.
- Hairline borders in moonlight at 14% alpha instead of shadows.
- Two radii only: 12px for controls, 20px for cards.
- Drawn SVG product world: bottle, gummy, moon disc, star field.
- Motion only on entrance, choice, drawer and disclosure; all of it honours reduced motion.

## Colors

A night palette of ink and navy, lit by a single warm moonlight accent.

### Primary
- **Moonlight** (moon): the one warm source. Reserved for the primary button fill, prices and key numerals (doses, rating score, timeline times), selection states (chosen bundle border and radio dot, featured pricing card border), focus rings, text selection, the cart count badge, and small icon strokes (trust icons, checks, chevrons, logo crescent). Never body text, never a large background area other than the drawn moon disc.

### Neutral
- **Bedroom Ink** (ink): the page ground, the nav backdrop (85% with blur), the cart drawer and the sticky cart bar (95% with blur).
- **Midnight Panel** (night): panels, cards, inputs, bundle options, the announcement bar and the final CTA band. Also used at 40–50% over ink to tint alternating sections and the press strip.
- **Deep Navy** (night-2): the raised step: selected bundle option, featured pricing card, the Nocta column of the comparison table, avatar discs, icon-button hover fill.
- **Paper** (paper): primary text, headings including the single-colour h1, star-field dots, the bottle label.
- **Mist** (mist): secondary text: ledes, card bodies, meta lines, struck-through compare-at prices, nav links at rest, the announcement-bar copy.
- **Hairline** (line): every border and divider: section rules, panel strokes, table rows, drawer separators, the timeline track.
- **Amber Glass** (amber-glass): the mid-tone of the drawn bottle's glass gradient; the gummy shares its warm family. Illustration only, never UI.

### Named Rules
**The One Lamp Rule.** Moonlight marks a decision or a number and nothing else. If an element is neither something to press, something chosen, a price, a dose or a small icon stroke, it is paper or mist.

**The Same Night Rule.** Surfaces are ink, night or night-2 (or night laid over ink at partial alpha). No other background hue enters the page.

## Typography

**Display Font:** Gloock (with Iowan Old Style, Georgia, serif)
**Body Font:** Hanken Grotesk Variable (with ui-sans-serif, system-ui, sans-serif)

**Character:** A sharp, high-contrast serif speaks in a low, unhurried voice at large sizes; a plain, warm grotesk does every practical job. The serif never appears small, and the sans never appears as a headline.

### Hierarchy
- **Display** (Gloock 400, fluid up to 4.6rem, 1.05): the hero h1 only, set in a single paper colour across two lines.
- **Headline** (Gloock 400, fluid 2.25–3.75rem, 1.05): section h2s; balanced wrapping, tight tracking. A smaller serif step (fluid 1.75–2.5rem) carries panel and footer sub-headlines, and review titles take Gloock at 1.25rem.
- **Numeral** (Gloock 400, 3rem and up, tabular): prices, dose figures (3.25rem), the rating score (4.5rem), timeline times (1.875rem). Always moonlight, units dropped to the sans in mist.
- **Title** (Hanken 600, 1.125rem): card and list-item titles, FAQ questions, bundle labels, button text (1rem, 600, 0.005em tracking).
- **Body** (Hanken 400, 1.0625rem, 1.6): running copy, pretty-wrapped. Card bodies in mist.
- **Lede** (Hanken 400, 1.125rem, mist, max 36rem): the sentence under a section heading.
- **Label** (Hanken 600 or 400, 0.875rem): meta lines, "Save" lines, trust captions, the announcement bar, footer column titles. Sentence case.

### Named Rules
**The Serif Holds the Night Rule.** Gloock is for headlines and for numbers that sell (prices, doses, the rating, the times of night). Every other heading level, including h3s inside cards, is Hanken semibold.

**The Tabular Price Rule.** Every price, quantity and percentage uses tabular figures so values do not jitter when a bundle changes.

## Layout

A single centred container (max 76rem) with 1.25rem side gutters on phones and 2.5rem from 768px. Sections stack vertically with 5.5rem of block padding, rising to 8rem from 1024px; alternating sections take a 40% night tint over ink so the page reads as a slow sequence of rooms without hard edges.

Desktop compositions are asymmetric two-column grids (ratios such as 1fr/1.1fr, 0.9fr/1.1fr, 1fr/1.6fr) with wide gaps (5rem). The hero is an even split: copy, rating, price, bundle selector and full-width Add to cart on the left; the bottle stage on the right at a 4:5 aspect. On phones the hero collapses to h1 and subhead, then a compact 5:4 bottle stage capped at 15–22rem wide, then the selector and action. Card collections run one column on phones, two at md, three or four at lg, with 1rem gaps.

The header (announcement bar plus a 4rem nav) is sticky; anchor targets carry a 5rem scroll margin. On phones a sticky Add to cart bar rises from the bottom once the hero button has scrolled past; the footer reserves 7rem of bottom padding for it. Every touch target is at least 44px.

## Elevation & Depth

Depth is tonal, not cast. Surfaces climb from ink to night to night-2 and are outlined by moonlight hairlines; UI cards and controls carry no box-shadow at rest or on hover. Shadows exist only where a physical object or an overlay needs one.

### Shadow Vocabulary
- **Bottle drop** (`drop-shadow(0 24px 30px rgb(0 0 0 / 0.45))`): under drawn bottles on the hero stage.
- **Gummy drop** (`drop-shadow(0 18px 22px rgb(0 0 0 / 0.5))`): under drawn gummies.
- **Contact shadow** (`radial-gradient(closest-side, rgb(2 4 10 / 0.9), transparent)` in a flat ellipse): where bottles meet the hairline shelf.
- **Drawer edge** (`box-shadow: -24px 0 60px rgb(0 0 0 / 0.45)`): the cart drawer's leading edge, over a 70% near-black scrim.

### Named Rules
**The Flat Paper Rule.** Interface surfaces never cast shadows; a card is raised by moving one step lighter in the navy ramp and by its hairline, nothing else.

## Shapes

Two corner radii carry the whole system: gently rounded controls (12px) for buttons, inputs, bundle options and small image wells, and softer cards (20px) for panels, pricing cards and the comparison table frame. Pills (fully round) are for badges, the quantity stepper, icon buttons, the radio indicator, avatars and rating bars. Borders are always 1px hairlines. The recurring silhouettes are circles and crescents: the moon disc, the crescent in the logo and on the bottle label, the half-moon gummy, the guarantee seal, the timeline nodes.

## Components

### Buttons
Calm and decisive: one filled voice, one outlined voice.
- **Shape:** gently rounded (12px), minimum height 3.25rem, 1.6rem side padding, 600 weight.
- **Primary:** moonlight fill with ink text. The only filled button; used for every Add to cart, Check out and the signup submit. In the hero and drawer it spans full width and repeats the price.
- **Quiet:** transparent with a moonlight border at 35% and paper text; secondary paths such as "Compare bundles", "Keep browsing" and the non-featured pricing cards.
- **Hover / Focus / Active:** hover only on fine pointers: primary lightens toward cream, quiet turns border and text to moonlight. Press scales to 0.97 on a 160ms ease-out. Focus is a 2px moonlight outline at 3px offset.
- **Icon buttons:** 44px round targets, transparent, night-2 fill on hover, 0.95 press scale.

### Chips
- **Style:** small pill badges ("Most popular", "Best value") in moonlight text on moonlight at 15%, 0.75rem semibold. On the featured pricing card the badge inverts to moonlight fill with ink text.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** night, or night-2 for the featured or selected state.
- **Shadow Strategy:** none (see Flat Paper Rule).
- **Border:** hairline; moonlight at 40% on hover where the card is a browsing surface, full moonlight when featured.
- **Internal Padding:** 1.5rem for panels, 1.75rem for pricing cards, up to 2.5rem for feature panels.

### Inputs / Fields
- **Style:** night fill, hairline border, 12px radius, 3.25rem tall, paper text, mist placeholder, moonlight caret. Visible sans label above.
- **Focus:** border turns moonlight.
- **Error:** border and message switch to the soft coral `--color-error` (#f4b4a2); the success state is a night panel with a moonlight-tinted border and a moonlight check.

### Navigation
- **Announcement bar:** night band with mist text and one paper-weighted figure, hairline below.
- **Nav:** ink at 85% with backdrop blur, 4rem tall. Serif wordmark with a moonlight crescent on the left, mist links on the right with an underline that draws in from the left on hover (260ms) while the text lifts to paper. Cart is a round icon button with a moonlight count badge. Links hide below 768px.

### Bundle Selector (signature)
A native radio group styled as three stacked 12px cards: label and badge, a mist meta line ("90 nights · $29 a bottle"), and a tabular price with a moonlight "Save" line. The selected card takes a moonlight border, night-2 fill and a moonlight dot that scales in. Choosing a bundle re-deals the hero bottle stage: six bottle slots always exist and spring (0.7s, bounce 0.12, 40ms stagger) to the new 1, 3 or 6 arrangement, interruptible on rapid reselection.

### Bottle Stage (signature)
The drawn product scene: a low moon disc, a hairline moonlight shelf with a contact shadow beneath, and amber-glass bottles with paper labels and navy caps. 4:5 on desktop, 5:4 on phones.

### Cart Drawer and Sticky Bar
The drawer slides from the right (0.42s, iOS-like ease) over a scrim, is ink with hairline separators, traps focus and closes on Escape; under reduced motion it fades. The phone-only sticky bar rises from the bottom (0.32s ease-out) with the chosen bundle, its moonlight price and a primary button.

### FAQ Accordion
Hairline-separated rows; questions in Hanken 600 at 1.125rem turning moonlight on hover, a moonlight chevron that rotates 180°, and answers that open with a 0.28s height-and-fade.

## Do's and Don'ts

### Do:
- **Do** keep moonlight to the primary button, prices, key numerals, selection states, focus and small icon strokes.
- **Do** build depth by stepping ink → night → night-2 and outlining with the 14% moonlight hairline.
- **Do** set headlines and selling numerals in Gloock 400 and every other heading in Hanken 600.
- **Do** use tabular figures on every price, quantity and percentage.
- **Do** draw product imagery in SVG within the established family: amber glass, paper label, navy cap, matte sugared gummies, a low moon.
- **Do** confine motion to the hero entrance (0.6s fade-up, small stagger), choice (bundle re-deal springs), overlays (drawer, sticky bar) and disclosure (FAQ), and degrade each to an opacity change or nothing under reduced motion.
- **Do** keep every touch target at least 44px.

### Don't:
- **Don't** fill large areas or body text with moonlight, and don't split the h1 into two colours.
- **Don't** add box-shadows or glows to cards, buttons or panels.
- **Don't** add scroll-triggered reveal animations.
- **Don't** introduce a second accent hue, or any background outside the navy ramp.
- **Don't** use gradients on text; gradients belong only inside drawn objects (moon disc, glass, label, gummy) and the shelf hairline.
- **Don't** use radii other than 12px, 20px and full pills.
- **Don't** put a small label or eyebrow above a section heading; the heading stands alone.
