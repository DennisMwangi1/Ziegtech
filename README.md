# Ziegtech Automations — website

React + Vite + TypeScript, styled with Tailwind CSS v4 and shadcn/ui. Quote requests go from the visitor's browser straight to Andishi.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + production build into dist/
npm run preview    # serve the built site on http://localhost:3000
```

Port 3000 is fixed on purpose: `http://localhost:3000` is the test address in Andishi's allowed domains.

## Where things live

```
src/
  config/site.ts          ← contact details, areas, navbar links, Andishi key, credits (edit this)
  content/index.ts        ← services, packages, projects, FAQs, quote steps, benefits
  lib/andishi.ts          quote requests to Andishi (POST /store/quotes)
  lib/basket.ts           quote basket shared between /catalogue and /quote
  lib/images.ts           photo paths (public/img/name-800.webp, name-1600.webp)
  components/ui/          shadcn/ui components (Button has extra brand "pill" variants)
  components/layout/      sticky navbar + mobile menu (Sheet), footer, WhatsApp button
  components/sections/    shared blocks: page hero, headings, CTA band, areas, ticks
  pages/                  Home, Services, Catalogue, Projects, Quote, FAQ, Contact, 404
  index.css               brand colours and fonts (Tailwind theme + shadcn tokens)
public/img/               optimised photos, favicon, social preview image
```

Add more shadcn components with `npx shadcn@latest add <name>`.

## Andishi connection

The quote form calls `POST https://api.andishi.site/site/v1/store/quotes` with the workspace's **publishable key**
(`src/config/site.ts` → `andishi`). The key is designed to be public: Andishi only accepts it from the addresses in
**Andishi Studio → Developers → Allowed domains**. Requests arrive in **Store → Quotes**, where the team prices and issues them.

| Andishi field | From the form |
| --- | --- |
| `contact_name`, `phone`, `email` | Name, phone, email (optional) |
| `requirements` | Service, property, location, packages and "What do you need?" as one note |
| `answers.*` | `service`, `property_type`, `location`, `packages`, `preferred_contact`, `source` as separate fields |

If Andishi can't be reached or refuses the request, the visitor is offered WhatsApp with their details pre-filled.

Allowed domains must list every address the site runs on, exactly: `https://ziegtech.vercel.app` (no `www.`),
your custom domain with and without `www.`, and `http://localhost:3000` for testing.

## Deploy to Vercel

Import the repository, set **Root Directory** to `web`. Vercel detects Vite (build `npm run build`, output `dist`).
`vercel.json` sends every page address to the app so links like `/services` work when opened directly.
