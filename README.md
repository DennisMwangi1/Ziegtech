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

## Editing the site in Andishi

Andishi Studio → **Content → Edit content** opens the live site. Click any text to
rewrite it, or any photo to pick a replacement from the media library. Until a
field is edited, the site shows the text in `src/content` and the photos in `public/img`.

| Where | What is editable |
| --- | --- |
| Every page | Top banner: photo, label, title, intro |
| Shared (edit once, changes everywhere) | Closing banner (`cta`), "Where we work" heading (`areas`), each quoting step (`step_1`–`4`) |
| Home | Big title, hero card text, estimator note, section headings, benefit cards (`benefit_1`–`3`) |
| Quote | "How quoting works" heading and note, form heading |
| Contact | The short note on each contact card |

Kept in code, on purpose: contact numbers, email, address and counties
(`src/config/site.ts`) and button labels.

## Services, projects, packages and FAQs (Andishi collections)

Services, projects, packages and FAQs are lists the team adds to, reorders and removes in
Andishi Studio → **Content → Collections**. Create four collections with these
slugs and fields (only published entries show on the site):

**`services`** — the Services page, the home page tabs and the quote form's service list

| Field | Type | Notes |
| --- | --- | --- |
| `name` | Text | Required. Also what quote requests are labelled with |
| `description` | Long text | |
| `photo` | Image | From the media library. Empty shows the wiring diagram |
| `photo_alt` | Text | What the photo shows |
| `points` | Long text | One tick per line |
| `order` | Number | 1, 2, 3… Lowest first |
| `slug` | Text | Optional, e.g. `solar-installation`. Made from the name if empty |

**`projects`** — the Projects page strip and gallery

| Field | Type | Notes |
| --- | --- | --- |
| `name` | Text | Required |
| `photo` | Image | Required |
| `details` | Text | e.g. "Steel mounting frame · Mounting structures" |
| `photo_alt` | Text | |
| `order` | Number | |

**`packages`** — the Catalogue page cards

| Field | Type | Notes |
| --- | --- | --- |
| `name` | Text | Required. Shown in the quote basket and sent with quote requests |
| `description` | Text | Who it is for |
| `photo` | Image | |
| `includes` | Long text | One tick per line |
| `featured` | Yes/No | Raised card with a shadow |
| `badge` | Text | Small label, e.g. "Most flexible". Featured cards default to that |
| `service` | Text | A service `name`; preselected on the quote form when this package is in the basket |
| `order` | Number | |

**`faqs`** — the FAQ page

| Field | Type | Notes |
| --- | --- | --- |
| `question` | Text | Required |
| `answer` | Long text | Required |
| `order` | Number | |

Until a collection has a published entry (or if Andishi can't be reached), the
site shows the starter list in `src/content/index.ts`. Collection slugs can be
changed in `src/config/site.ts` → `andishi.collections`.

## Deploy to Vercel

Import the repository, set **Root Directory** to `web`. Vercel detects Vite (build `npm run build`, output `dist`).
`vercel.json` sends every page address to the app so links like `/services` work when opened directly.
