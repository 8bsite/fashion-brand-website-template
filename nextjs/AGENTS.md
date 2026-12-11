# AGENTS.md: fashion brand website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a fashion label or clothing brand that sells a seasonal collection and runs a few stores. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts (client components in `components/ui/`): `NavBar` (`.nav__menu` `.nav__sheet` `.nav__close` `.nav__count`), `AddToBag` (`.col__add`, `data-done`), `ThanksForm` (`.ct__form` and `.ft__news`, `.ct__status` and `.ft__status`, `data-sent`), `bag.ts` (the counter shared by the nav and the buttons).
- Selectors the scene scripts use: `.hero__panel` `.hero__ghost` `.about__lens` `.about__stack` `.about__card--front` (opening), `.col__looks` `.col__look` (collections), `.idx__rows` `.idx__row` `.idx__preview` `.idx__shot` (index), `.arr__photo` (arrivals), `.ct__stores` `.ct__store` (contact).
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Fearless` is 8, `Layers` is 6, `# Outre # Outre` is 15, `Colour` is 6, `Just landed` is 11, `Street` is 6, `Notebook` is 8, `Outre` is 5. Update each when you change the words, or the type overflows or leaves gaps.
- The first screen's title and the brand row each exist twice: the visible one and an aria-hidden copy that the lens clips to the portrait panel's moving shape. Edit both copies together and keep the classes `hero__ghost` and `about__lens`.
- The season colours are the variables `--color-8` to `--color-12` (Signal red, Marigold, Cobalt, Peony, Glacier), used by the palette bands; Cobalt also fills the ground behind the arrivals photo. The shell, knit, padding, fur and shirt wording in the palette section must match whatever you pick.
- The deal of looks, the index preview and the stores bar measure their items from the page, so looks, index rows and stores can be added or removed. The palette has exactly five bands and the notebook six photos: their CSS addresses each by position, and each notebook photo carries its depth, scale and tilt as inline custom properties.
- Colours and fonts are variables in `styles/tokens.css`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Shop the edit button in the first screen, Shop new arrivals arrow and See every new piece link in the arrivals section: now `#collections`; the owner's shop, collection or new arrivals page.
- Add to bag buttons on the four looks (`components/ui/AddToBag.tsx`): now they add one to the bag counter in the nav and show "Added to bag"; nothing is stored. Owner's target: a cart or checkout (a Shopify, Snipcart or Stripe button per product).
- Bag icon in the nav: now `#collections`; the owner's cart page.
- Browse the index icon and the four index rows (Outerwear, Knitwear, Accessories, Archive sale): now `#index` and `#collections`; the owner's category pages.
- Delivery and returns link in the footer and Ask the cutting room link in the FAQ: now `#faq` and `#contact`; the owner's shipping and returns page, or keep.
- The contact form (fields `name`, `email`, `message`) and the newsletter form in the footer (field `email`) send nothing: `components/ui/ThanksForm.tsx` checks them and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, a mailing list provider) in `submit()` first, or delete the forms.
- Instagram, TikTok and Pinterest links in the footer: now the networks' home pages; the owner's profiles.
- The name OUTRE (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (21, Unsplash: opening 4, collections 4, index 4, voice 1, arrivals 1, studio 1, notebook 6): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Brand: "OUTRE", Antwerp, "since 2019", the season "Autumn Winter 2026", the 2019 cutting table story (opening, menu, studio).
- Products and prices: Marigold sheer layer € 145, Glacier overshirt € 180, Peony faux fur € 340, Signal dot blouse € 120 (collections); "48 pieces in stock" (index); "Twelve new pieces" (arrivals).
- Colours and what they are used for: five season colours, each tied to a garment type, "a hundred washes" (palette).
- Customer quote and name: "Mara V., Lisbon", three winters (voice).
- Studio: eleven people, surplus fabric from Belgian and Italian mills, taped and double stitched seams, repairs with current-season panels (studio, faq).
- Delivery: the EU, the UK, Korea and the US, leaving within two working days, two to six more days, tracking (faq).
- Returns: thirty days, unworn with tags, free inside the EU, refund to the original payment method (faq).
- Repairs: book in your account, only return postage paid, panel replaced from the current season (faq, studio).
- Sizing and care: roomy shells, one size down if worn alone, wash at thirty degrees, dry flat (faq).
- Stores: three cities with addresses, opening hours and phones (contact).
- Social: the hashtag #wearoutre and the Friday pinning promise (notebook).
- Newsletter and contact promises: "the next drop lands in your inbox first", a reply within two working days (footer, contact, faq).

## Known limits
- The Add to bag button only counts clicks in the nav badge; there is no cart. Connect a real shop before publishing.
- The forms send nothing yet.
- The lens recomputes the clip paths of the outline copies in CSS on every frame of scroll, the heaviest effect on the page; it is off with reduced motion and in browsers without scroll-driven animations.
- The shutter strips in the arrivals section are copies of the photo, so the image loads once but is drawn five times (three on phones) while the effect is live.
- The index preview photos have empty alt text, so the category photos are not announced; the rows carry the meaning.
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished layout: the portrait panel over the title with no lens, the looks in their row, the first index row lit with its photo, the arrivals photo whole, the colour bands in plain flow, the statements in ink. The nav still hides on scroll down and the hover fills stay.
- A sixth colour band would cover the fifth without the shrink, and a seventh notebook photo would land on the first one's spot, until the CSS gets rules for them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and OUTRE left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #111111, `mid-grey` #767676, `secondary` #555555, `hairline` #e6e6e6, `neutral` #f2f2f2, `light-grey` #a6a6a6, `tertiary` or `band-red` #d92b1a, `band-yellow` #f2b705, `band-blue` #1f4fd6, `band-pink` #f4a3c4, `band-ice` #a9d8ec. Fonts: `font-schibsted-grotesk`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
