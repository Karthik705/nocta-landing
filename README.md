# Nocta: a direct-response landing page for a sleep-gummy brand

> **Live demo:** _add your Vercel URL here_ (for example `https://nocta-landing.vercel.app`)
>
> Nocta is a fictional brand created as a design concept by Karthik J. Reviews, ratings and press names on the page are sample content.

![Nocta landing page, desktop](screenshots/desktop-1440.png)

## The goal

Show what I build for DTC and supplement clients: a long-form, single-product landing page that reads like real agency work. That means conversion structure, a working cart, fast load and solid mobile behaviour, with no template look.

The brief: a fictional brand, Nocta, selling magnesium + L-theanine sleep gummies at $34 a bottle, with 3- and 6-bottle bundles. Front-end only, no backend and no real payments.

## Design decisions

**One idea: the page feels like the hour the product is for.** A sleep product earns trust through restraint, so the page avoids the usual supplement look (white-and-pastel layouts, countdown timers, red urgency badges). The ground is a deep ink navy, and a single warm "moonlight" colour is reserved for the things that sell: the main button, prices and key numbers.

- **Type:** Gloock, a high-contrast display serif, for headlines; Hanken Grotesk for body and UI. Both are self-hosted through Fontsource, so there's no third-party font request.
- **Palette:** ink `#0A0F1E`, night `#111A33`, moonlight `#EFD6A2`, paper `#F1ECE2`, mist `#A3ABC2`. There's no purple anywhere, and text contrast passes WCAG AA.
- **Product imagery:** there's no photography of a fictional product, so the amber-glass bottle, label and half-moon gummies are drawn in SVG. They stay sharp at every size and weigh almost nothing.
- **The signature interaction:** picking 1, 3 or 6 bottles in the hero re-arranges the bottles under the moon. Each bottle springs to its new place, so a quick change of mind is never stuck waiting on an animation.
- **Honest copy:** benefit-led, short sentences. Supplement claims stay on the structure/function side and carry the FDA disclaimer. Reviews and press are clearly labelled as samples, and avatars use initials, never stock faces.
- **The offer is never far away:** it appears in the hero, in the repeated pricing block, in the final call to action, and in a sticky bar on phones once the hero's button scrolls away.

## Page structure

1. Sticky announcement bar ("Free shipping on orders over $50") and a minimal nav with a cart button
2. Hero: headline, rating, price, bundle selector with "Most popular" and savings badges, Add to cart, trust icons
3. "As seen in" strip of fictional publications
4. Problem and solution, with a drawn "racing mind into calm wave" line
5. Four benefits with custom SVG icons
6. How it works, drawn as an evening timeline (9:30 pm, 10:00 pm, 7:00 am)
7. Ingredient dose cards
8. Comparison table: Nocta, melatonin, or doing nothing
9. Six sample reviews with a rating summary
10. Bundle pricing, repeated for scrollers
11. Accessible FAQ accordion
12. Final call to action with a 30-night guarantee seal
13. Footer with email signup, links, disclaimers and the fictional-brand line

## Features

- **Cart drawer:** slides in on Add to cart, with working quantity +/-, subtotal, a free-shipping threshold, total, and an empty state. It traps focus, closes on Escape, and returns focus to the button that opened it. Checkout is switched off and says so.
- **Bundle selector:** native radio inputs, so arrow keys work out of the box, shared between the hero, the pricing block and the sticky bar.
- **Email signup:** client-side validation, an error message under the field, and a success state. Nothing is sent anywhere.
- **FAQ:** real `<button>` elements with `aria-expanded` and `aria-controls`, and a height animation.
- **Mobile sticky bar:** appears once the hero's Add to cart has scrolled off screen.
- **Motion:** one entrance on load, the bundle re-arrangement, the drawer and the accordion. There are no scroll-triggered fades. Under `prefers-reduced-motion`, movement turns into simple fades.
- **SEO:** title, meta description, Open Graph and Twitter tags with a 1200×630 share image, an SVG favicon, an Apple touch icon and `robots.txt`.

## Results

| Check | Result |
|---|---|
| Lighthouse, mobile | Performance 96–98 · Accessibility 100 · Best Practices 100 · SEO 100 |
| Lighthouse, desktop | 100 · 100 · 100 · 100 |
| Horizontal scroll at 375 / 768 / 1280 / 1440 px | None |
| Console errors | None |
| Build | `tsc` and `vite build` with no errors or warnings |

## Tech stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) with design tokens in `src/index.css`
- [Framer Motion](https://motion.dev), loaded with `LazyMotion` to keep the bundle small
- Fontsource for self-hosted fonts

```
src/
  App.tsx              page order and providers
  cart.tsx             cart and bundle state (React context)
  data.ts              bundles, prices, rating
  index.css            tokens, base styles, button and panel classes
  components/          Bottle (SVG), BottleStage, BundleSelector, CartDrawer,
                       Icons, Logo, Signup, StarField, StickyCartBar
  sections/            one component per section
```

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

## Deploy free on Vercel

1. Push this repository to GitHub (it's already at `github.com/Karthik705/nocta-landing`).
2. Sign in at [vercel.com](https://vercel.com) with your GitHub account. The Hobby plan is free.
3. Click **Add New… → Project**, find `nocta-landing` and click **Import**.
4. Vercel detects **Vite** on its own. Leave the defaults as they are:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Click **Deploy**. After about a minute you get a URL like `https://nocta-landing.vercel.app`.
6. Paste that URL into the **Live demo** line at the top of this README.
7. Optional: make the share image absolute, because some social sites need a full URL. In `index.html`, change `content="/og.png"` on the `og:image` and `twitter:image` tags to `https://<your-url>/og.png`, then push. Vercel redeploys on every push to `main`.

If you prefer the command line:

```bash
npm i -g vercel
```

```bash
vercel
```

```bash
vercel --prod
```

## Screenshots

All captures are in [`screenshots/`](screenshots) at 2x resolution:

| File | What it shows |
|---|---|
| `desktop-1440.png` | Full page, desktop |
| `desktop-1440-first-screen.png` | Desktop first screen |
| `desktop-1440-cart.png` | Cart drawer open, desktop |
| `mobile-390.png` | Full page, iPhone 13 |
| `mobile-390-first-screen.png` | Mobile first screen |
| `mobile-390-cart.png` | Cart drawer open, mobile |
