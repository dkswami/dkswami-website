# dkswami-website

Personal identity platform for **DK Swami**: the public website for `dkswami.in` and the private strategy documents behind it.

This repository is independent of the SciTech Industries repositories. Do not copy company credentials, customer information, proprietary source or confidential project data into it.

## What is here

| Path | Purpose | Audience |
|---|---|---|
| `src/` | Next.js website (single landing page, fully static) | Public |
| `src/content/site.ts` | **All website copy, links and facts.** Edit facts here only | Public |
| `docs/IDENTITY_VISION.md` | Long-term vision, guiding principles, status vocabulary | Private |
| `docs/IDENTITY_STRATEGY.md` | Positioning, audiences, narrative pillars, claims policy | Private |
| `docs/ROADMAP.md` | Staged milestones, measurable targets, review ritual | Private |
| `docs/CONTENT_STRATEGY.md` | Vlog backlog, YouTube and Instagram plan, privacy review | Private |
| `docs/AI_VIDEO_VENTURE.md` | Venture hypotheses, business-model options, decisions needed | Private |
| `docs/WEBSITE_STRATEGY.md` | Site positioning, information architecture, design system | Internal |
| `docs/DEPLOYMENT.md` | Domain and DNS snapshot, hosting options, go-live and rollback plan | Internal |
| `docs/STARTUP_APPLICATION_READINESS.md` | Google for Startups Cloud Program checklist and open questions | Internal |

The `docs/` folder holds private material, including long-term personal aspirations. **Keep the GitHub repository private**, or move `docs/` out before making it public.

## Stack

- Next.js 16.5.2 (App Router), React 19, TypeScript, Tailwind CSS 4
- `output: "export"`: `npm run build` writes a static site to `out/`, which any static host can serve
- No backend, database, CMS, analytics or third-party scripts
- Fonts are self-hosted (Instrument Serif, IBM Plex Sans and IBM Plex Mono; OFL licences in `src/assets/fonts/`)

Read `AGENTS.md` before changing code. This Next.js version differs from older docs; the bundled guides are in `node_modules/next/dist/docs/`.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # type check
npm run lint         # ESLint
npm run build        # static export to ./out
python3 -m http.server 4317 --bind 127.0.0.1 --directory out   # preview the export
```

## Accuracy rules (website)

- Every claim on the site must be a verified fact or a clearly labelled intention. Statuses: Now, In progress, Planned, Long-term.
- Unverified values in `src/content/site.ts` stay `null`, and null values are not rendered.
- Never publish customers, device counts, revenue, grants, GSTIN, internal hostnames, mail or DNS details, or political aspirations.
- The AI video venture is in development: not launched, with no customers, platform, or separate company.

## Status (2026-12-16)

- Website v0.1 is built and validated locally. It is **not deployed**.
- `dkswami.in` has no website records today. Its MX record serves SciTech Mail and **must not be changed**. See `docs/DEPLOYMENT.md`.
- **The domain registration expires on 2026-12-21.** Confirm renewal in GoDaddy.
- No startup application has been submitted. See `docs/STARTUP_APPLICATION_READINESS.md`.
