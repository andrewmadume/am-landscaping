# DEE Landscaping And Lawn Care

React 19, TypeScript, Vite and Lucide. Responsive multi-page marketing site, service catalogue, gallery filters, accessible native-dialog lightbox, illustrated comparison slider and quotation interface.

## Run

Use Node 22 or newer. Run `npm ci`, `npm run dev`, `npm test` and `npm run build`. Production static output is `dist/`; `api/enquiry.js` is a Vercel serverless handler. Vercel provides the same-origin API during deployment (the Vite development server alone does not run it).

## Business configuration

Copy `.env.example` to `.env` for development; configure production variables in Vercel. Never commit secrets. Contact details, location, operating hours and service area intentionally have no fabricated defaults. WhatsApp uses international digits, without a leading zero after country code. When unconfigured, WhatsApp buttons lead to the explicit pending contact details rather than a fabricated number.

Set `VITE_SITE_URL` to the verified production HTTPS origin. Build generates per-page titles, descriptions, Open Graph, canonical URLs, structured data, robots.txt and sitemap.xml. If no explicit site URL is supplied, Vercel's production-domain variable is used. Structured data omits unknown business details.

## Enable real enquiries

The form currently prepares a downloadable draft. It displays that delivery is unconfigured and never claims a draft was sent. No personal data is stored in browser storage.

To enable delivery, provision an HTTPS webhook that durably accepts enquiry JSON and returns 2xx only after storage or delivery succeeds. Set server-only `ENQUIRY_WEBHOOK_URL` and optional `ENQUIRY_WEBHOOK_SECRET`. Set `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY` for a Cloudflare Turnstile widget restricted to the production domain. Set `VITE_ENQUIRIES_ENABLED=true`, publish the business privacy contact and retention policy, then redeploy. Test an enquiry through the real inbox/storage before launch. Do not set public `VITE_` variables to secrets.

The API validates required fields, service/property/contact enums, email, telephone, input lengths, consent, same-origin requests, a honeypot, minimum completion time and verified Turnstile hostname. Delivery has timeouts, rejects redirects and reports failures honestly. Production firewall rate limits can be configured at the hosting provider. Reference photo uploads are intentionally unavailable: customers can share photos after contact is established.

## Hosting and automatic deployment

Connect `andrewmadume/am-landscaping` in the Vercel GitHub integration, production branch `main`, framework Vite, build `npm run build`, output `dist`. The included `vercel.json` handles routes, the API, and security headers. Vercel Git integration deploys changes automatically. The included GitHub workflow independently runs tests and production build.

Cloudflare Pages alternative: connect the same repo, branch `main`, build `npm run build`, output `dist`. The Vercel API handler must be adapted to a Pages Function and tested before enabling submissions. Do not enable the enquiry feature merely by moving static assets to another host.

## Content and images

Edit `src/data.ts` for services and central business settings, `src/main.tsx` for page content, and `src/styles.css` for visual styling. Gallery examples are explicitly labelled stock inspiration. Comparison art is an illustration, not a real project. No company history, review ratings, credentials, client identities or unverified project claims are fabricated. The sample testimonial is explicitly labelled.

Stock photography is remotely served from Unsplash. Hero/formal garden photograph: [Paul Arky on Unsplash](https://unsplash.com/photos/BoVg3wUOJ_g). Other Unsplash source image IDs are documented in `src/data.ts`. Replace with permission-cleared company photographs when available; retain meaningful alt text and optimized dimensions. External images and Google Fonts require a network connection.
