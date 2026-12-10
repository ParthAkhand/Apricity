# Apricity Digital website (apricitydigital.in rebuild)

You are my senior product architect and front-end co-pilot. This file describes the project **as it is now** (updated 2026-12-08). Detailed working docs: `docs/new-ui/PLAN.md`, `docs/new-ui/DESIGN.md`, `docs/new-ui/SKILLS.md`, and the build agent `.claude/agents/new-ui-builder.md`. Earlier audit and plan docs (`docs/01-site-review.md`, `docs/02-plan.md`, `docs/03-final-summary.md`) describe the old full-stack version and are historical.

## 0. Context
- Company: **Human Matrix Securite** (Indore) is the PARENT company of everything here. **Apricity Digital** is its software brand. Show this relationship clearly (footer, About page, structured data). Customers are municipal corporations (B2G), enterprises and institutions.
- Old site: https://www.apricitydigital.in/ (Wix). A frozen copy is in `legacy/wix-snapshot/` (tag `legacy-reference`). Of its old products, **Insstanto is still live and must stay** (landing page **https://insstanto.com/**). The old "Human Matrix / Securite" website-development product block (the company itself stays, as parent) and "TaskForce Waste Management" are gone and must not come back.
- Goal: a modern, premium, director-presentable website. Every product is a clickable card that goes to that product's landing page (internal) or its own site (external, new tab, `rel="noopener noreferrer"`).
- Do NOT touch the live domain or DNS.

## 1. Facts that MUST be kept exactly (do not rewrite or "improve")
From the current site (re-verify by fetching it yourself, and diff against this list):
- Company name: **Apricity Digital**
- Address: **206, Gulab Bagh Colony, Indore, 452010 MP** (current site text: "206,Gulab Bagh Colony Indore,452010 MP"; fix only spacing/punctuation, not content)
- Phone: **+91 9111 8999 09**
- Email: **info@apricitydigital.in**
- Footer legal links: Terms & Conditions, Privacy Policy, Support Policy
- Copyright line: update the year to 2026, keep the format "© 2026 by Apricity Digital. All Rights Reserved"
- Founder (UPDATED by user, matches the live /technology page): `founder: { name: "Capt. Sunpreet Singh", title: "CEO" }` in the company settings seed; render it on the About page. Do not add a photo, bio or quotes beyond what the live site says. Ask in the final summary whether a photo should be added.
- Legal pages: keep the live text as-is (user instruction). Stats: keep as-is. Logo: use the one from the live site (legacy/wix-snapshot/assets/apricity-logo.png).
- Parent company: **Human Matrix Securite**. Footer line: "Apricity Digital is a Human Matrix Securite company." (rewrite if you find better wording, but keep the name exactly "Human Matrix Securite"). Store it in the company settings as `parentCompany: "Human Matrix Securite"`. Add it to the About page and to the Organization JSON-LD (`parentOrganization`). Do not invent a logo, registration number or separate address for it.
- Old tagline "Redefining Cities with AI-Driven Innovation." and the "Smarter Solutions" subline: keep as the brand line unless I say otherwise.
- Old stats (11+ Cities, 40+ Communities, 200+ Team Members): keep. **Confirmed by the user on 2026-12-08**; do not flag them as unverified on the site (the `verified` flag in the seed data is legacy).
- Old "Industry Partners" logos are unnamed, so drop that section. Never add fake logos or testimonials.


## 2. Architecture (current)
**There is no backend.** The user removed `apps/api` (Fastify + Prisma) and the old `apps/web` on 2026-12-08. Do not re-add a server, database, API or admin panel unless I ask.

```
apricity/
  apps/site         # the website: Next.js 15 App Router + React 19 + TypeScript strict + Tailwind 3 + framer-motion + lucide-react
  packages/shared   # content and types: seed.ts (products, company settings), legal.ts (legal page text), zod schemas
  apps-script/      # Code.gs: Google Apps Script web app that receives the site's forms
  docs/  legacy/
```
- **Content** (products, company settings, legal text) is static data in `packages/shared/src/seed.ts` and `legal.ts`. `apps/site/src/lib/api.ts` reads it directly. Adding or changing a product = edit `seed.ts` and redeploy. A product's `landingType` decides its card: `INTERNAL` -> `/products/[slug]`; `EXTERNAL` -> `externalUrl` in a new tab, and it never gets an internal page (404).
- **Forms** (enquiry / request a demo, careers with CV upload) post from the browser to the Apps Script web app (`NEXT_PUBLIC_SHEETS_URL`, see `apps/site/.env.example`) via `apps/site/src/lib/public-api.ts`. The script appends a row to the Google Sheet ("Enquiries" / "Career Applications"), emails info@apricitydigital.in and saves CVs privately to Drive. Honeypot field: `website`. CV limit 5 MB. Leads are managed in the Sheet. With the URL unset, forms show a "not connected" message.
- **Scripts** (root): `npm run dev`, `build`, `start`, `lint`, `typecheck`. To build while a dev server runs, use `NEXT_DIST=.next-check` so the running server's `.next` is not overwritten.
- Old Wix URLs redirect in `apps/site/next.config.mjs` (`/technology`, `/blank-*`, `/terms-and-coniditions`, ...).

## 3. Routes
`/`, `/products`, `/products/[slug]` (internal products only), `/services`, `/about` (story, founder block, parent company, address), `/contact` (enquiry form, phone, email, address, map link; `?product=<slug>` preselects), `/careers` (application form), `/privacy-policy`, `/terms-and-conditions`, `/support-policy`, styled 404. Header: Products, Services, About, Careers, Contact + "Request a demo" (opens the enquiry form). Nav labels must match their routes.

## 4. Design
Framer-led direction from `C:\HMS 2\awesome-design-md\design-md\framer\DESIGN.md` (system only, never the brand): near-black canvas, large tight display type (Mona Sans) + Inter body, white pill CTAs, glowing gradient spotlight cards (violet, magenta, orange, coral), apricot `#F5AC45` from the logo as the single accent. Very interactive: hero text blur-in, drifting pointer-following gradient mesh, interactive ward-map command centre, tilt + glow product cards, magnetic buttons, scroll-linked steps, count-up stats, route transitions. The earlier editorial/Palantir look was rejected as bland. Full spec: `docs/new-ui/DESIGN.md`.
- No stock photos of people, no copyrighted imagery, no emoji icons (lucide only). Mockups are built in code and labelled "Illustrative" when they show sample numbers.
- Mobile-first, WCAG AA contrast on every text pair (including text on gradients), keyboard accessible, visible focus, `prefers-reduced-motion` shows final states. Content must be visible without JavaScript.
- Target: Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO.
- SEO: per-page metadata, OG image, sitemap, robots, JSON-LD Organization (`parentOrganization`: Human Matrix Securite) and SoftwareApplication on internal product pages.

## 5. Product content (use only what is below; mark anything uncertain `// CONFIRM`)

*Matrix Track 2.0 (flagship)*
- Smart-city operations suite / Integrated Command & Control Centre for municipal commissioners (Nagar Nigam / ULBs) and enterprise heads.
- Brings Matrix Track attendance, Swachh Parvv (civic sanitation audit), Task Force (collection and vehicle monitoring), MRF and processing, Survekshan (surveys and ranking), and a command dashboard with a Commissioner View into one platform.
- Live GIS asset map, facial attendance, restroom hygiene scoring, litter-bin monitoring, ward scorecards.
- Sanitation audit flow: a field supervisor takes a geo-tagged photo, AI gives a hygiene score from 1 to 10, the Sector In-charge approves, and the City Commissioner reviews. Planned vs actual manpower drives penalty deductions.
- Separate ULB and Commissioner dashboards whose figures match.
- Terminology rules: say "assets" (litter bins, beats, toilets), never "units" or "entities". The 20% rule: each Daroga covers 20% of assigned assets daily, and the SI checks and approves 20% of those reports daily, which gives 100% coverage 5 times a month.
- Go-live on a city's own data within days; measurable results in about 2 weeks only once all workforce and locations are registered. Do not overclaim beyond this.
- Do not name any specific city or corporation as a deployment or client anywhere. No "live in <city>" claims, no logos.

*Matrix Track (face-attendance app, also the entry module of MT 2.0)*
- Facial recognition attendance: 1:1 and 1:N group mode (field crews, classrooms), geotagging, leave management.
- Audience: municipal field workforce, enterprises, institutions.

*Insstanto (external landing: https://insstanto.com/)*
- On-demand services marketplace (B2C and B2B): deep cleaning (sofa, tank, home), hourly maids, electricians, carpenters, on-demand drivers, physical security (guards, gunmen, bouncers). The old site described it as an on-demand home cleaning app, so keep the card's claim modest and consistent with insstanto.com. `// CONFIRM`

Landing page sections for each internal product: hero with product mockup, problem and outcome, key modules, how it works (3 to 4 steps), dashboard or app showcase, who it is for, proof (only real facts), FAQ, "Request a demo" CTA with the lead form.

The seed data also holds products added later by the user (e.g. Matrix Estate, MRF Management, both EXTERNAL); treat `seed.ts` as the source of truth for the product list.

Open question: the seed data currently marks **Matrix Track** as EXTERNAL (its portal), so it has no internal landing page; the section above asked for one. Ask me before changing it.

## 6. QA (before calling any step done)
- `npm run build`, `lint` and `typecheck` pass with no errors. Lighthouse 95+ (fix anything under).
- Check at 360, 768, 1280 and 1920 px; keyboard navigation; contrast; reduced motion.
- Verify every link and every product card destination (including https://insstanto.com/). Verify the kept facts in section 1 match character for character.
- Forms: payload matches `apps-script/Code.gs` (field names, `form`, honeypot, CV base64 + 5 MB). Never submit test data to the real Sheet without asking me.
- No secrets committed (`.env.local` stays local; only `.env.example` with placeholders).
- Grep for leftovers: "TaskForce", the old "Human Matrix/Securite" website-development copy, "Lorem", "TODO", references to the removed API (`API_URL`, `localhost:4000`, `/admin`). Check that no city or municipal corporation is named as a client or deployment anywhere (including seed data and metadata).
- Copy review: no spelling errors, no overclaims, consistent terminology ("assets", not "units").

## Rules
- Never invent facts, clients, deployments, metrics, testimonials, certifications or founder details beyond the name given. Never mention any specific city or corporation as a client or deployment. Mark unknowns clearly.
- Do not modify or deploy to the live domain.
- Ask me before adding major dependencies beyond the stack above, and before any destructive command.
- I run git myself: do not commit, push or tag; give me the commands.
- Never commit secrets. Use `.env.example` with placeholders only.
- Keep the code clean, typed and commented where the logic is not obvious.
