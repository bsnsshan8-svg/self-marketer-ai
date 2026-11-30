# Self Marketer AI

A mobile-first marketing website for local business owners in Pakistan. Built with React, TypeScript, Vite, Tailwind CSS v4 and TanStack Start routing to preserve the existing Lovable-connected project setup.

## Run locally

Requires Node.js 20+ and npm.

    npm install
    npm run dev
    npm run build
    npm run preview

## Files to edit before launch

- src/config.ts — Stripe Payment Link, WhatsApp number, optional booking link, handbook access URL, email, analytics IDs, domain, refund wording and order-bump description.
- src/content.ts — navigation, section copy, handbook modules, checklist and FAQ copy.
- src/assets/logo.png.asset.json — CDN pointer for the Self Marketer AI logo. It is used in the header, thank-you page and structured data. public/favicon.png is the browser-tab icon.
- public/azan.jpg — optional founder photo reserved for a future About section addition.

## Launch checklist

1. Keep the approved logo at src/assets/logo.png.asset.json (CDN) and public/favicon.png.
2. Set stripeLink to the Stripe Payment Link for the Rs 1,000 handbook and Rs 700 order bump.
3. Set whatsappNumber in international format without a plus sign, e.g. 923001234567.
4. Add the handbook access URL to handbookAccessLink.
5. Set the Stripe after-payment redirect to https://YOUR-DOMAIN/thank-you.
6. Replace YOUR-DOMAIN in src/config.ts and public/sitemap.xml with your production domain.
7. Add Meta Pixel and Google Tag IDs if you want tracking.
8. Review the privacy, terms and refunds templates with a qualified professional before relying on them.
9. Test both main buttons on a real phone, including the WhatsApp message and Stripe checkout.
10. Test the thank-you page and purchase event, then submit the sitemap to Google Search Console.

## Notes

- Payment and WhatsApp values are placeholders until you add your live links.
- The site has no backend and does not store payment details.
- This repository uses TanStack Start file-based routing because that is already configured in the Lovable-connected project. Routes are in src/routes/.
- The requested React Router migration was intentionally avoided to preserve the existing Lovable project setup.
- Replace the campaign results with verified figures if the claims change. Results vary by business.
