---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: Nocta product landing page

Scope: the single long-form product page (index.html → src/App.tsx and src/sections/*).
Mode: Persuade.
Audience and job: an adult who lies awake with a busy mind, mostly on a phone late in the evening, deciding whether to try a non-hormonal sleep gummy. Secondary judge: freelance clients reviewing the build as agency work.
Action: choose a bundle (1, 3 or 6 bottles) and Add to cart; secondary, join the email list.
Proof and content: mechanism, per-gummy doses, comparison with melatonin and doing nothing, six SAMPLE reviews (labelled as sample in the footer), 30-day guarantee. No invented clinical results or real outlets.
Constraints: section order fixed by the brief; front-end only; Lighthouse 90+; reduced motion respected.

## Direction contract

THESIS: The page feels like the hour the product is for: lights low, one warm source, nothing shouting. It refuses the category default of a white-and-pastel supplement page with countdown timers, red urgency badges and lifestyle stock.

OWN-WORLD: Ink ground #0A0F1E with deep-navy panels #111A33, moonlight accent #EFD6A2 reserved for the primary button, prices and key numerals; paper text #F1ECE2, mist #A3ABC2 secondary; hairline rules in moonlight at 14% alpha. Gloock display serif, Hanken Grotesk body. Amber-glass bottle with a cream label, drawn in SVG; a still, sparse star field only in the hero and final band. Radius 12/20, no glows, no gradients on text.

STORY: Visitors learn it is a magnesium + L-theanine gummy that helps them wind down without melatonin's morning fog. They believe it through doses, the comparison and the guarantee, then pick a bundle and add it to the cart.

FIRST VIEWPORT: Announcement bar (36px), then a minimal nav with a cart button. Desktop: a 6/6 split. On the left: the h1 "Fall asleep, not apart.", a subhead, the rating line, the price, a three-option bundle selector and a full-width Add to cart, with the trust row under it. On the right: the bottle composition on a low moon disc, about 75% of the viewport height. Mobile: h1 and subhead, then a compact bottle, then the selector and the action.

FORM: brief-pinned long-form DTC supplement page; signature interaction: choosing a bundle re-deals the hero picture (1, 3 or 6 bottles) in one choreographed, interruptible transition. seed: none (pinned) "calm, premium, night-time: deep navy/ink background, warm moonlight accent, elegant serif headings + clean sans body".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
