# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS, with Framer Motion for animation. Front-end only: no backend, no database, no real payments. Deployed as a static site (Vercel free tier).

## Users

Two audiences, in this order of importance:

1. **Prospective freelance clients** reviewing Karthik J.'s portfolio. They are hiring for direct-response DTC and e-commerce landing pages (Shopify, GemPages/Replo, Webflow, Framer, long-form supplement pages, CRO work). They judge whether the page looks and behaves like real agency work: conversion structure, polish, speed, mobile behaviour, clean code.
2. **The fictional shopper** the page is written for: an adult who lies awake with a busy mind, has tried melatonin or nothing at all, and wants a gentle, non-groggy way to fall asleep. Mostly on a phone, often late in the evening, often arriving from an ad.

## Product Purpose

A one-product landing page for Nocta, a fictional DTC brand selling magnesium + L-theanine sleep gummies. Inside the fiction, success is the shopper choosing a bundle and adding it to the cart. In reality, success is a client looking at the page and deciding to hire the designer.

## Positioning

Nocta is positioned against melatonin: a non-hormonal blend (magnesium glycinate + L-theanine) for winding down, without next-morning grogginess. Tagline: "Fall asleep, not apart."

## Operating Context

- Long-form direct-response supplement page, the format clients commission: offer up top, proof, problem → solution, benefits, mechanism, ingredients, comparison, reviews, repeated offer, FAQ, final CTA.
- Shoppers scroll on mobile; a sticky bottom Add to Cart bar appears after the hero leaves the screen.
- Cart is a slide-out drawer with client-side state only.

## Capabilities and Constraints

- Pricing: 1 bottle $34; bundles of 3 and 6 bottles at a discount. The 3-bottle bundle is "Most popular". Free shipping over $50. 30-day money-back guarantee.
- Working client-side features: bundle selector, cart drawer with quantity +/- and total, email signup with validation and a success message, accessible keyboard-friendly FAQ accordion.
- Supplement copy must stay on the structure/function side: no claims to treat, cure or prevent any condition, plus the standard "not evaluated by the FDA" disclaimer.
- Quality bar: mobile-first at 375 / 768 / 1280 / 1440 px with no horizontal scroll; Lighthouse 90+ on all four categories; respects prefers-reduced-motion; semantic HTML, alt text, visible focus, good contrast; title, meta description, Open Graph tags, favicon; one component per section, no unused code, no console errors.

## Brand Commitments

- Name: Nocta. Fictional; nothing may resemble a real company, publication or person.
- Voice: direct response. Benefit-led, short sentences, plain words.
- Brief-pinned direction (binding): calm, premium, night-time. Deep navy/ink ground, warm moonlight accent, elegant serif headings with a clean sans body. Banned: purple gradients, the default shadcn look, emoji icons.
- Required footer line: "Nocta is a fictional brand created as a design concept by Karthik J."

## Evidence on Hand

None. No logo, photography, reviews, press or figures exist.
- Product imagery is built as CSS/SVG compositions (or clearly licensed Unsplash placeholders).
- "As seen in" uses invented publication names.
- Reviews are sample content, marked as such in the footer. Avatars use initials, never photos of real faces.
- No invented clinical results, sales numbers or real-brand endorsements.

## Product Principles

1. **Reads as real agency work.** Every section is built to the standard a paying DTC client would ship.
2. **The offer is never far away.** Price, bundle choice and Add to Cart are reachable from the hero, the repeated pricing block, the final CTA and the mobile sticky bar.
3. **Honest fiction.** Clearly fictional brand, sample reviews, invented outlets, compliant supplement claims.
4. **Calm sells this product.** A sleep product earns trust through restraint; motion and urgency stay quiet.

## Accessibility & Inclusion

WCAG 2.2 AA: visible focus, keyboard-operable drawer and accordion, contrast on the dark ground, reduced-motion support, and touch targets at least 44 px.
