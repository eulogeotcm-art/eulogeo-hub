# Eulogeo Hub Site

Static hub for Eulogeo Telecommunications LLC Records. Plain HTML/CSS/JS, no build step. Built Dec 5, 2026 for a FREE Cloudflare Pages address. Domain eulogeorecords.com attaches later; $0 spend until Danielle approves the purchase.

## Files
- `index.html` — the whole hub (hero, D'Nyah Kahze artist section, store placeholder, pre-save/notify placeholder, demo form preview, AI Solutions, contact)
- `style.css` — styling (dark + gold, mobile friendly)
- `script.js` — demo form helper (opens the visitor's email app addressed to eulogeotcm@gmail.com; no backend)
- `assets/` — web-sized approved cover art (800px)

## Rules baked in
- No prices anywhere. Store is a labeled placeholder until quotes, fulfillment, and prices are approved.
- No checkout. Nothing can be bought on this site yet.
- Pre-save section only links verified URLs (LANDR Omnifortic + YouTube). Anything unverified is labeled Notify Me.
- Demo form fields match the approved set: song link, email, genre, bio. The form is a preview; submissions go through email until a real backend is approved.

## Deploy free on Cloudflare Pages via GitHub
1. Create a GitHub repository (for example `eulogeo-hub`) under the Eulogeo GitHub account.
2. Push the contents of this `hub-site/` folder to the repo root (index.html must sit at the repo root, or set the Pages root directory to the folder that contains index.html).
3. In Cloudflare dashboard: Workers & Pages > Create > Pages > Connect to Git. Pick the repo.
4. Build settings: Framework preset "None", Build command empty, Build output directory `/` (repo root) or the folder holding index.html.
5. Deploy. Cloudflare gives a free address like `eulogeo-hub.pages.dev`. Every push to the main branch redeploys automatically.
6. Test on a phone: every link opens, LANDR and YouTube links land correctly, demo form opens the email app with fields filled, nothing overflows the screen.

## Attach eulogeorecords.com later (when purchased)
1. Buy the domain (Cloudflare Registrar, .com about $11.17/yr at cost; confirm availability + price in the account first; Owner approval required before purchase).
2. In the Pages project: Custom domains > Set up a custom domain > enter `eulogeorecords.com`. Cloudflare adds the DNS records automatically if the domain is on the same account.
3. Add `www.eulogeorecords.com` too and let Cloudflare redirect www to the root (or root to www, pick one canonical).
4. Company email: Cloudflare Email Routing (free) can forward info@eulogeorecords.com to eulogeotcm@gmail.com on day one; a full mailbox provider can come later.
5. Nothing in the site files changes when the domain attaches. The free pages.dev address keeps working as a backup.

## Before anything goes live
- Danielle reviews the exact site and approves.
- Verify every outbound link on a real phone (Nov 9 build/testing rule).
- Store, checkout, real pre-save wiring, and a real demo backend are separate approved steps, in that order, per HUB-JANUARY-BUILD-SEQUENCE-AND-PAID-DRAFT-2026-12-03.md.
