# Apricity Digital website

A Next.js site with no backend. Monorepo (npm workspaces):

- `apps/site`: the website (Next.js App Router, Tailwind, Framer Motion).
- `packages/shared`: products, company settings and legal text (`src/seed.ts`, `src/legal.ts`). To add or edit a product, change `seed.ts` and redeploy.
- `apps-script/Code.gs`: Google Apps Script that saves contact enquiries and career applications to a Google Sheet (resumes go to a private Drive folder). Setup steps are at the top of the file.

## Quick start (Node 20+)

```
npm install
cp apps/site/.env.example apps/site/.env.local   # then paste the Apps Script /exec URL
npm run dev                                       # http://localhost:3000
```

Without `NEXT_PUBLIC_SHEETS_URL`, the site still runs, but the forms tell people to email or call instead.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | site with reload |
| `npm run build` / `npm start` | production build / serve it |
| `npm run lint` / `npm run typecheck` | ESLint, TypeScript (strict) |

## Deploy (Vercel)

Import the repo, set **Root Directory** to `apps/site`, and add the environment variable `NEXT_PUBLIC_SHEETS_URL`. It is baked into the build, so redeploy after changing it. No other services or secrets are needed.
