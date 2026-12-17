# House Removals & Storage Website Template

A fast, mobile-first website template for UK house removals and storage businesses, built by **WINJO Digital**.

- **Live preview:** https://template-removals.vercel.app
- **Stack:** plain HTML5, modern CSS and vanilla JavaScript. No build step, no frameworks, no dependencies.
- **Demo brand:** "Vanguard House Removals" (Lancashire & UK-Wide). All names, phone numbers, reviews and details are **example data**, and the preview banner says so.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you normally edit.** Brand, colours, contact details, services, areas, reviews, FAQs, trust badges and feature switches. |
| `index.html` | Page structure. Contains fallback copy and the static structured data. |
| `styles.css` | All styling, driven by CSS variables that `site-config.js` can override. |
| `app.js` | Renders content from the config, applies the theme and runs the quote wizard. Leave untouched when rebranding. |
| `assets/` | SVG favicon. |
| `assets/images/` | Local royalty-free photos (hero + gallery), paths set in `site-config.js`. |
| `og-image.png` | 1200 × 630 social share image used by `og:image` and `twitter:image`. |
| `api/enquiry.js` | Vercel serverless function that emails quote requests via Resend. |
| `vercel.json` | Clean URLs and security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI search files. Update the domain when a client uses their own. |

## Rebranding for a new client (about 10 minutes)

1. Click **Use this template** on GitHub to create a new repository, or copy this folder.
2. Open `site-config.js` and update:
   - `brand`: name, short name, tagline, region, optional logo path.
   - `theme`: colours and fonts.
   - `contact`: phone, WhatsApp (international format, digits only, e.g. `447700900102`), email, hours.
   - `site`: live URL, page title and meta description.
   - `hero`, `trust`, `services`, `process`, `pricing`, `reviews`, `areas`, `faqs`, `quote`.
   - `quote.storageKey`: give each client a unique key so saved quotes don't clash.
3. Set `preview.enabled: false` to hide the "Template Preview" banner.
4. Replace the demo domain in `index.html` (canonical, Open Graph), `robots.txt`, `sitemap.xml` and `llms.txt`.
5. Swap `og-image.png` (1200 × 630) for a client share image if you like.
6. Deploy to Vercel. It's a static site, so there is no build command and the output directory is the root.

## Feature switches (`features`)

| Switch | Effect when `false` |
| --- | --- |
| `showWhatsApp` | Hides all WhatsApp buttons and links, including in the sticky bar and quote wizard. |
| `showStorage` | Removes the Storage service card and the Storage extra from the quote wizard. |
| `showReviews` | Hides the reviews section. |
| `showAreas` | Hides the areas section and its nav/footer links. |
| `showPricingGuide` | Hides "What affects your price". |
| `showProcess` | Hides "How moving day works". |
| `showFaq` | Hides the FAQ. |
| `showStickyBar` | Hides the sticky mobile Call / WhatsApp / Free Quote bar. |
| `showTemplateBanner` | Hides the preview banner. |

## Conversion features

- **Hero postcode starter** ("Moving from → Moving to") visible on mobile and desktop. It opens the quote wizard with the postcodes already filled in.
- **Move-first 5-step quote wizard**: move size (with a crew and van suggestion) → postcodes, floors, lifts and access → date and flexibility → extras → contact details last, with an instant summary.
- **Send options**: one-tap "Send Quote via WhatsApp" with the full summary pre-written, "Send by Email", or "Copy Summary". Nothing is sent until the visitor chooses.
- **Progress saved** in the browser (`localStorage`), so visitors can come back and carry on.
- Trust bar, 4-step moving day timeline, transparent pricing guide (no invented prices), 6-card services grid, reviews, areas, FAQ accordion.
- **Sticky mobile bar** (Call / WhatsApp / Free Quote) with body padding so it never covers content.

## SEO / AI search

- JSON-LD `MovingCompany` and `FAQPage` structured data, kept in sync with the config.
- `sitemap.xml`, `robots.txt` and `llms.txt`.
- Semantic headings, descriptive labels and British English copy.

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Before going live for a client

- Replace all example reviews with genuine, permissioned customer reviews.
- Replace demo phone numbers (Ofcom drama range) and `hello@example.com`.
- Add real photos of the crew and vans if the client has them (the template uses SVG illustrations, so there are no broken images).
- Add a privacy notice if the client collects personal data.

## Email enquiries (Resend)

The quote wizard's **Send My Quote Request** button posts the enquiry to `/api/enquiry`, which emails it using [Resend](https://resend.com). The WhatsApp, email-app and copy buttons stay available as alternatives.

Add these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for live email | Your Resend API key. |
| `ENQUIRY_TO_EMAIL` | Yes, for live email | Inbox that receives enquiries. Separate multiple addresses with commas. |
| `ENQUIRY_FROM_EMAIL` | No | Sender, e.g. `Website <quotes@your-verified-domain.co.uk>`. Defaults to `Website Enquiries <onboarding@resend.dev>` (Resend's test sender only delivers to your own Resend account email). |

**Demo mode:** if `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is missing, the endpoint returns HTTP 200 `{ "ok": true, "mode": "demo", ... }` and sends nothing. The page then tells the visitor it is a demo preview and offers WhatsApp, email or phone instead.

Spam protection: a hidden honeypot field (`_hp`) makes the endpoint silently ignore bot submissions. Names, phone numbers and emails are validated on the page and again on the server. All visitor input is HTML-escaped in the email.

To hide the email button, set `features.showEmailForm: false` in `site-config.js`.

## Photos

The hero photo and gallery photos are royalty-free images from Pexels, stored locally in `assets/images/`. Replace them with the client's own photos (ideally 1400px wide, under 300KB) and update the paths and alt text in `site-config.js` (`hero.image`, `gallery.photos`). Set `features.showGallery: false` to hide the gallery. Leave `hero.image.src` empty to fall back to the built-in SVG illustration.
