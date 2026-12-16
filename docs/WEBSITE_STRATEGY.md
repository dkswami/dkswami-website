# dkswami.in: Website Strategy

Status: first release, a single landing page. Owner: DK Swami. Last content review: 2026-12-16.

## 1. Positioning

One line: *Engineer and founder building industrial systems and an AI video-production venture, with a developing practice in acting.*

The site earns credibility through real work and claims nothing unverified. The venture is described as in development and not launched. Acting is a developing direction, not a body of work.

## 2. Audiences

- **Industrial and manufacturing contacts.** Primary. The SciTech Industries engineering work is the proof of competence.
- **Creators, filmmakers and collaborators.** Secondary. They need to understand the venture's problem and intended workflow.
- **Casting and acting collaborators.** Tertiary. Served once there is a showreel to show.
- **Search and link previews.** Served by metadata, Open Graph, the Person JSON-LD and the sitemap.

## 3. Information architecture

One route, `/`, with anchor sections in reading order:

| # | Section | Anchor | Job |
|---|---|---|---|
| Hero | Headline, intro, status line, CTAs | `#top` | State who this is and what is in progress |
| 01 | Venture | `#venture` | Problem, intended workflow, offering under evaluation, status split |
| 02 | Founder | `#founder` | Engineering background, facts, acting as a developing direction |
| 03 | Approach | `#approach` | Four disciplines: technology, filmmaking, storytelling, execution |
| 04 | Work | `#work` | Items with honest status labels |
| 05 | Contact | `#contact` | Verified channels only |

## 4. Design system

**Direction.** Dark, cinematic and editorial. Film language is used sparingly: viewfinder corners in the hero, scene/take labels (decorative, hidden from screen readers), numbered sections and a faint grain layer. No stock photos, no icon grids, no glass effects, no gradients.

**Colour tokens** (contrast measured against the page background):

| Token | Hex | Use | Contrast on `ink` |
|---|---|---|---|
| `ink` | `#0C0B09` | Page background | — |
| `surface` | `#161411` | Raised panels | 1.07:1 (decorative only) |
| `paper` | `#F3EEE5` | Primary text | 17.0:1 |
| `muted` | `#B3AB9C` | Secondary text | 8.6:1 |
| `amber` | `#F2A93B` | Single accent, primary CTA fill, "Now" status | 9.9:1 |
| `line` | `#3A342C` | Rules and hairlines (decorative only) | 1.6:1 |

Ink text on amber is 9.9:1. Every text pairing meets WCAG AA; the body and labels clear AAA. Status is conveyed by text and border style, never colour alone.

**Type.** Three self-hosted, OFL-licensed families, Latin subset:
- Instrument Serif (400 and italic): display headings.
- IBM Plex Sans (400, 500): body, 17px at 1.65 line height.
- IBM Plex Mono (400, 500): labels, 12px uppercase, 0.18em tracking.

Headline scale: H1 `clamp(3rem, 13vw, 9.5rem)`; H2 `clamp(2.5rem, 6vw, 4.75rem)`.

**Spacing and layout.** Tailwind's 4px scale. Gutters 20px mobile, 40px from 768px. Container 1152px. Section padding 96px mobile, 144px from 768px. Breakpoints at 768px and 1024px. Hit targets at least 44px; primary CTAs 48px.

**Motion.** CSS only. Scroll-driven reveal uses `animation-timeline: view()` inside `@supports`, with a 900ms hero entrance. Everything is disabled under `prefers-reduced-motion`, and content stays visible when the feature is unsupported. No JavaScript observers, video backgrounds or 3D.

## 5. Rationale

- Warm near-black with one amber accent reads as tungsten light and set lighting. It avoids the indigo-violet tech palette and the SaaS template look.
- A serif display face gives the editorial, credit-roll feel. The sans and mono give the engineering precision. The two registers carry the founder's dual identity without extra decoration.
- Asymmetric grids and numbered sections keep it from looking like a generic landing page.

## 6. Accuracy rules

- **Single source of truth:** `src/content/site.ts`. Components render only what is set there.
- **Null means hidden.** Currently null, pending verification: contact email, portrait, city, GitHub and X. Set: LinkedIn, YouTube, Instagram, company URL (`https://www.scitechindustries.com`).
- **Never add:** customers, clients, testimonials, logos, metrics, follower counts, awards, partners, device counts, GSTIN, political material, acting credits, or videos described as published.
- **Venture language:** use "in development", "intended" and "exists today" only for things true today. Avoid "platform", "launched" and "company".
- **Update procedure:** edit `site.ts`, bump `lastReviewed`, then run `npx tsc --noEmit`, `npm run lint` and `npm run build`. Check that `out/` contains the expected files.
- **Open copy decisions for DK:** the first offering (service or software); the "plant floor" analogy in Founder; the acting description. **Settled:** the legal name "Kagaku Technology Pvt Ltd" is public (on scitechindustries.com; founder copy names it).

## 7. Hosting

`output: "export"` writes plain HTML, CSS and JS to `out/`. The site has no API routes, server actions, middleware, runtime environment variables, analytics or third-party scripts. It can be served from Firebase Hosting, Cloud Storage, Netlify or nginx.

Trade-offs:
- Cache Components and Partial Prefetching are disabled, since they are incompatible with static export and unnecessary for one page.
- The Open Graph image and Apple icon are static PNGs with real extensions, so hosts serve the correct MIME type. Re-export `src/app/opengraph-image.png` (1200×630) if the headline changes.

## 8. Future expansion

- **`/vlogs`:** an index of published episodes, each with date and duration. Build it only after publishing begins, from a content folder via `generateStaticParams`.
- **`/projects`:** SciTech Industries case notes, only where the work can be disclosed. No customer names unless permitted.
- **`/acting`:** showreel and training log. No credits until they exist.
- **`/venture`:** a dedicated page once the first offering is decided.
- **`/writing`:** notes on engineering and production.

Each new route gets a `sitemap.ts` entry, and nav items come from `site.ts`. Forms and analytics are deferred; any future form needs a static-compatible endpoint and a decision on third-party scripts.
