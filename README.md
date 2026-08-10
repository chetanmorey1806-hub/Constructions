# Ghar Kam — Construction Website

A React + Vite website for a construction contractor that takes **all types of construction work** —
from a single room to a multi-storey building.

Trilingual (English / हिन्दी / मराठी), photo-driven, with carousels and per-project case studies.

## Run it

```bash
npm install
cp .env.example .env.local   # optional — see "Contact form" below
npm run dev      # http://localhost:5180
npm run build    # production build → dist/
npm run preview  # serve the built site
```

## Pages

| Route | What's on it |
|---|---|
| `/` | 5-slide photo hero, scope bar, 6 featured services, **work-delivered numbers**, project carousel, full 75-item work list, why-us, 6-step process, testimonial carousel |
| `/services` | All 12 service groups with photos and every work item, 3 contract types, FAQ |
| `/projects` | Delivered-work stats + filterable grid (All / Building / Residential / Commercial / Industrial / Renovation) |
| `/projects/:slug` | **Per-project case study** — see below |
| `/about` | Story, milestones, team, process, testimonial carousel |
| `/contact` | Validated enquiry form, office details, coverage area, map slot |
| `*` | 404 |
| `/admin/*` | **Construction management console** — see below |

## Construction management console

An internal tool at `/admin`, behind its own layout (sidebar, no public header/footer).
Modules 1–9: projects, customers, land, drawings, estimate, materials, labour,
progress and billing.
English-only — it is a back-office screen, not customer-facing.

| Route | Module |
|---|---|
| `/admin` | Dashboard — counts, active projects with design progress, drawings needing attention, recent payments |
| `/admin/projects` | **Module 1** — project cards, status filter chips, create/edit |
| `/admin/projects/:id` | Workspace, 8 tabs: Overview · Land & Plot · Planning & Design · Estimate · Materials · Labour · Progress · Billing |
| `/admin/customers` | **Module 2** — owner register, search |
| `/admin/customers/:id` | Projects, payment history with running total, documents, masked Aadhaar/PAN |
| `/admin/drawings` | **Module 4** — every sheet across every project, filterable by project/type/status |
| `/admin/costs` | Costing & billing report — estimate vs spend vs billed vs received, all projects |
| `/admin/settings` | Storage usage, JSON export, reseed, wipe, pre-production warnings |

**Module 1 — Project creation.** Owner, project name, site address, plot area, plot
length × width (area auto-derives), built-up area, floors, construction type
(Residential / Commercial / Renovation), start and expected completion dates, status
(Enquiry → Planning → Approved → In Progress → On Hold → Completed).

**Module 3 — Land & Plot.** Survey/Gat number, area, front/back/left/right dimensions,
road width, facing direction, location text and lat/long with a Maps link, plus land
documents (7/12, sale deed, property card, NA order…) and site photos. A live plot
diagram draws the four dimensions and the road.

**Module 4 — Planning & Design.** A coverage grid of the twelve drawing types, and a
register where each sheet carries sheet number, title, revision, scale, drawn-by,
checked-by, date, approval status, notes and an attached PDF/image — the same fields as
the title block on an issued drawing. "Next rev" bumps R0 → R1 and moves the sheet back
to For Review.

**Module 5 — Estimate (BOQ).** Item-rate estimate grouped under 15 trade headings, each
line carrying unit, quantity and rate. Category subtotals, a collapsible tree, a live
amount readout while you type, and a grand total that becomes the project's estimated
value everywhere else.

**Module 6 — Materials.** Purchase log — date, material, supplier, quantity, unit, rate,
supplier bill number. Spend breaks down by material so you can see where the money went.

**Module 7 — Labour.** Entries by trade (mason/kadiya, bar bender, plumber…) with
contractor, number of workers, days and day rate. Amount is workers × days × rate, and
man-days are totalled alongside cost by trade.

**Module 8 — Work progress.** Stage programme with planned vs actual dates and a
percentage per stage. One click sets 0/25/50/75/100 — hitting 100 marks the stage Done
and stamps today as the actual end. Any stage past its planned end while still open is
flagged **Behind**, and those surface on the dashboard. A standard 14-stage plan
(site clearing → handover) seeds an empty project.

**Module 9 — Billing.** Running-account bills with number, date, due date, amount and
status (Draft / Sent / Partly paid / Paid / Cancelled). Drafts and cancelled bills are
excluded from the billed figure. Overdue bills raise a notice on the panel and the
dashboard. Payments received sit in the same tab, so billed − received = outstanding
is visible in one place.

### The cost rollup

[useCosts](src/admin/db/useCosts.js) is the single source for the money maths, used by
the project overview, the `/admin/costs` report and the dashboard:

```
spent       = material + labour
margin      = estimate − spent
burn %      = spent ÷ estimate
billed      = bills excluding Draft and Cancelled
outstanding = billed − received
unbilled    = estimate − billed
```

### Where the data lives

Records are in `localStorage`; uploaded files are Blobs in **IndexedDB** (a scanned
drawing alone can exceed the 5 MB localStorage quota). Open tabs stay in sync via the
`storage` event. Demo data seeds on first visit and can be restored or wiped in Settings.

There is **no backend and no login**. Before real use: move the data to a server, add
authentication, and do not put real Aadhaar numbers in browser storage — the field
exists because it was specified and is masked in the UI, but unencrypted local storage
is the wrong home for it. Settings repeats these warnings in the app.

## Language switching

Three languages, toggled from the header (and the mobile menu and footer):

- UI labels live in [src/i18n/strings.js](src/i18n/strings.js) as `{ key: { en, hi, mr } }`, read with `t('nav.home')`. Placeholders: `t('home.work.text', { n: 75 })`.
- Page content lives in [src/data/site.js](src/data/site.js) as `L('English', 'हिन्दी', 'मराठी')` objects, read with `tr(value)`.
- The choice is saved to `localStorage`, sets `<html lang>`, and a browser set to Hindi or Marathi lands on that language automatically.

Everything is translated — nav, hero, service names and item lists, project case studies, form labels, validation errors, FAQ and footer.

`npm run check:i18n` walks both files and fails if any value is missing a language
or if a `{placeholder}` token was dropped in translation. Run it after editing content.

## Project case studies

Each project in `projects[]` carries a full delivery record, rendered at `/projects/:slug`:

- **8 fact tiles** — client, location, built-up area, duration, project value, handover year, team size, contract type
- **Work completed** — the itemised list of what was actually executed on that site
- **Stage-wise progress bars** — 100% on completed sites, real partial figures on ongoing ones (e.g. Sunrise Row Houses sits at 100/100/67/33/0)
- **Challenge and outcome** write-ups
- **Photo gallery** with a slider and click-to-zoom lightbox (Esc or backdrop closes)
- Client quote pulled from `testimonials[]` by slug, plus related projects

## Sliders

One reusable [Slider](src/components/Slider.jsx) drives the hero, project carousel, testimonials and gallery:

- responsive `perView={{ base, sm, md, lg }}`
- autoplay that pauses on hover, focus and when the tab is hidden, and never runs under `prefers-reduced-motion`
- arrows, dot pagination, pointer/touch dragging and ← → keyboard support

## Images

34 photos in [public/images/](public/images/) (~6 MB), sourced from Unsplash under its free licence and named for what they show (`rcc-columns.jpg`, `welding.jpg`, `renovation-strip.jpg`…). They're referenced by path from `site.js`, so swapping in the client's own site photos means replacing files or editing those paths — no component changes.

## Contact form

Set `VITE_CONTACT_ENDPOINT` in `.env.local` and the form POSTs the enquiry as JSON
(Formspree, your own API, anything that accepts a POST). It shows a sending state,
a success alert, and on failure an error alert offering WhatsApp instead.

With no endpoint set — the default — the form still validates and confirms, and
logs the enquiry to the console. Either way there is a **Send on WhatsApp** button
that opens `wa.me` with the whole enquiry pre-filled from the form fields, which
works with no backend at all.

## Map

`/contact` shows a poster image with a **Load map** button. Google is not contacted
until the visitor taps it — then a keyless `output=embed` iframe loads in place.
An "Open in Google Maps" link is always available.

## SEO

- [usePageMeta](src/hooks/usePageMeta.js) sets `<title>`, meta description, `og:` tags
  and the canonical URL per route — and re-runs on language change, so the tab title
  switches to Hindi or Marathi too.
- [BusinessSchema](src/components/BusinessSchema.jsx) injects `GeneralContractor`
  JSON-LD with the phone numbers, address, opening hours, 10 cities served, all 12
  services and all 8 projects.

## Quick actions

On screens under 760px a sticky bottom bar offers **Call / WhatsApp / Free estimate**,
since the header's call button is hidden behind the burger there. Hidden on desktop.

## Structure

```
src/
  main.jsx              React root → LanguageProvider → BrowserRouter
  App.jsx               Routes
  data/site.js          ALL content, trilingual via L(en, hi, mr) + waLink() helper
  i18n/
    strings.js          UI labels (en/hi/mr)
    LanguageContext.jsx Provider + useLang() → { lang, setLang, t, tr }
  hooks/usePageMeta.js  Per-route title / description / canonical
  styles/global.css     Design tokens + every component style
  components/
    Header · Footer · LangSwitch · Slider · HeroSlider · ProjectCard
    MapEmbed · QuickActions · BusinessSchema
    Icon (inline SVG set) · Reveal · SectionHead · PageBanner · CtaBand · ScrollToTop
  pages/                Home, Services, Projects, ProjectDetail, About, Contact, NotFound

  admin/                Internal console (English only)
    AdminLayout.jsx     Sidebar shell, seeds demo data on first visit
    admin.css           All admin styling, scoped under .admin
    db/
      schema.js         Entities, enums, validators, formatters
      storage.js        localStorage collections + change notification
      files.js          IndexedDB blob store for uploads
      hooks.js          useCollection / useRecord / useFileUrl / useForm
      seed.js           Demo customers, projects, plots, drawings, payments
    components/         ui.jsx (Field/Card/Modal/Table bits) · FileField · OpenFile
    db/useCosts.js      Estimate vs spend vs billed vs received rollup
    pages/              Dashboard · ProjectList · ProjectWorkspace · PlotPanel
                        DrawingPanel · EstimatePanel · SiteCostPanel (materials
                        + labour) · ProgressPanel · BillingPanel · CustomerList
                        CustomerDetail · DrawingRegister · CostReport · Settings
```

## Editing content

Nearly everything a client would want changed lives in **`src/data/site.js`**. Adding a work type is one line in a service's `items` array — it appears on the Services page, the home work list, the contact form's dropdown and all the counters automatically.

## Notes

- Hindi and Marathi share the Devanagari script; the stack lists `Noto Sans Devanagari` with a sans-serif fallback.
- Everything except the Google Maps iframe is served from the same origin — no CDN, no icon library, no web fonts.
- Placeholder details to replace before going live: phone numbers, email, address, GST number and the team names in `site.js`.
