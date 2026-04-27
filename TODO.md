# Fix Vercel 404 Serverless Config - TODO

## Steps
- [x] 1. Replace `vercel.json` to point to `api/index.ts`
- [x] 2. Update `api/index.ts` to add CORS import and middleware
- [x] 3. Fix `server/db.ts` import path (`../src/lib/seedData` → `../lib/seedData`)
- [x] 4. Update `tsconfig.json` with `esModuleInterop`, `strict: false`, `target: ES2020`
- [x] 5. Install `cors` and `@types/cors`
- [ ] 6. Stage, commit, and push to GitHub

## Backend-Only Vercel Deployment Fix (Completed)
1. **Fix `vercel.json`** — Replaced deprecated `builds`/`routes` with modern `rewrites` syntax
2. **Fix `api/index.ts`** — Removed `/api` prefix from all Express routes so they map correctly after rewrite
3. **Fix `server/db.ts`** — Changed import from `../src/lib/seedData` to `../lib/seedData`
4. **Create `.vercelignore`** — Excludes frontend files (`src/`, `index.html`, `vite.config.ts`, `dist/`) from Vercel deployment
5. **Git config fixed** — Commit author updated to Mahnoor / mahsafinoor@gmail.com

## Remaining Step
- [ ] Redeploy on Vercel with Framework Preset = "Other"

