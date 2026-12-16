# DEPLOYMENT — dkswami.in domain, DNS, email guardrails, hosting plan

**Status:** Draft v0.1, 2026-12-16
**Owner:** DK Swami (approver for every change below). Drafted by Subagent D (read-only investigation).
**Scope:** Investigation and plan only. No DNS, registrar, hosting, cloud, git, or npm changes were made. No accounts created, no logins.

**Sources consulted**
- Live DNS / WHOIS / HTTP / TLS checks, 2026-12-16 ~11:35–11:40 UTC (outputs quoted in §1).
- Public WHOIS for scitechindustries.com (context only).
- Firebase pricing: https://firebase.google.com/pricing (fetched 2026-12-16)
- Firebase Hosting custom domains: https://firebase.google.com/docs/hosting/custom-domain (fetched 2026-12-16)
- Firebase Hosting quotas: https://firebase.google.com/docs/hosting/usage-quotas-pricing (fetched 2026-12-16)
- Firebase App Hosting: https://firebase.google.com/docs/app-hosting/ (fetched 2026-12-16)
- Cloud Run pricing: https://cloud.google.com/run/pricing (fetched 2026-12-16)
- Cloud Storage pricing: https://cloud.google.com/storage/pricing (fetched 2026-12-16)
- Cloud networking pricing (load balancer): https://cloud.google.com/vpc/network-pricing (fetched 2026-12-16)
- Vercel Terms of Service §4 (Hobby): https://vercel.com/legal/terms (fetched 2026-12-16)
- Vercel pricing: https://vercel.com/pricing (fetched 2026-12-16)
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/ (fetched 2026-12-16)
- Cloudflare Workers static assets: https://developers.cloudflare.com/workers/static-assets/ (fetched 2026-12-16)
- Netlify pricing: https://www.netlify.com/pricing/ (fetched 2026-12-16); Netlify website terms: https://www.netlify.com/legal/terms-of-use/ (fetched 2026-12-16)
- GitHub Pages limits and policy: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits (fetched 2026-12-16)
- Next.js static exports (local copy, v16.5.2): `node_modules/next/dist/docs/app/guides/static-exports.md`; also https://nextjs.org/docs/app/guides/static-exports (fetched 2026-12-16)
- Local repo read-only: `git status`, file listing, `next.config.ts`, `package.json`; `which vercel netlify firebase wrangler gh gcloud`; `gcloud config list`; `gcloud auth list`.

---

## 0. Decision-critical summary

1. **Domain expiry is five days away.** Registry and registrar expiry: **2026-12-21 ~08:24 UTC**. Renewal and auto-renew status cannot be checked from here. DK Swami must confirm this in GoDaddy before anything else. If it lapses, the MX (email) also stops working.
2. **dkswami.in serves nothing today.** The zone has no A, AAAA, or CNAME for the apex or `www`. `curl` returns "Could not resolve host". No parking page, no redirect.
3. **DNS host is AWS Route 53; registrar is GoDaddy; registry is NIXI (.in).** Keep Route 53 as the authoritative DNS. Do not change nameservers.
4. **Email is configured, and it is not Google Workspace.** dkswami.in MX → `mail.scitechindustries.com` (AWS EC2, ap-south-1). The dkswami.in zone has no SPF, DKIM, or DMARC. Do not touch the MX.
5. **The repo is now configured as a static export.** `next.config.ts` sets `output: 'export'` and `images.unoptimized: true`, with no `cacheComponents` or `partialPrefetching` (Next.js 16.5.2 docs: both are unsupported with `output: 'export'`). The Gate 2 config change is done; `npm run build` emits `./out`.
6. **Recommended host: Firebase Hosting on the Spark (free) plan**, or Cloudflare Pages free as the alternative. **Do not use Vercel Hobby** for a company site: its terms limit Hobby to personal or non-commercial use.

---

## 1. DNS and domain snapshot (2026-12-16, raw values)

### 1.1 Registration (WHOIS, dkswami.in)

```
Registry (NIXI, whois.nixiregistry.in): status ACTIVE; created 1989-05-08 (IN TLD record); DNSSEC: unsigned
Registrar: GoDaddy.com, LLC (IANA ID 146); registrar WHOIS whois.godaddy.com
Creation Date: 2023-12-21T08:24:08Z
Updated Date: 2026-11-29T20:22:22Z  (registry record "changed 2026-11-25")
Registrar Registration Expiration Date: 2026-12-21T08:24:08Z
Registry Expiry Date: 2026-12-21T08:24:08.898Z
Domain Status: clientTransferProhibited, clientUpdateProhibited, clientRenewProhibited, clientDeleteProhibited
Registrant: REDACTED FOR PRIVACY; Registrant State/Province: [redacted]; Country: IN; Registrant Organization: (blank)
Name Servers: ns-1714.awsdns-22.co.uk, ns-735.awsdns-27.net, ns-149.awsdns-18.com, ns-1385.awsdns-45.org
```

Not visible from here: auto-renew setting, payment method, which GoDaddy account owns the domain.

### 1.2 DNS records (public resolvers 1.1.1.1 and 8.8.8.8, and authoritative NS ns-1714.awsdns-22.co.uk)

| Query | Result | Note |
|---|---|---|
| NS dkswami.in | ns-1714/ns-735/ns-149/ns-1385 (awsdns) | AWS Route 53 |
| SOA dkswami.in | `ns-1714.awsdns-22.co.uk. awsdns-hostmaster.amazon.com. 1 7200 900 1209600 86400` | SOA TTL 900, minimum 86400. Resolvers negative-cache for about 900 s (RFC 2308). |
| A dkswami.in | NODATA (empty answer, SOA only) | Authoritative. No apex web record. |
| AAAA dkswami.in | NODATA | |
| CNAME / A / AAAA www.dkswami.in | NODATA | No `www` record. |
| MX dkswami.in | `10 mail.scitechindustries.com.` TTL 300 | **Email. Do not touch.** |
| TXT dkswami.in | NODATA | No SPF, no `google-site-verification`, no hosting-site TXT. |
| TXT _dmarc.dkswami.in | NODATA | No DMARC. |
| TXT (DKIM, common selectors) at _domainkey.dkswami.in | common selectors tested, none found | Not conclusive. Real selector may be unknown. |
| CAA dkswami.in | NODATA | Any CA may issue. |
| Random name zz-probe-12345.dkswami.in | NXDOMAIN | No wildcard record. |

### 1.3 Web and TLS

```
curl -sIL https://dkswami.in   -> curl: (6) Could not resolve host: dkswami.in
curl -sIL https://www.dkswami.in -> curl: (6) Could not resolve host: www.dkswami.in
curl -sI  http://dkswami.in / http://www.dkswami.in -> same DNS failure
```

- Active hosting: **none**. No parking, no Google Sites, no Vercel, no Netlify, no GitHub Pages, no Cloudflare.
- TLS certificate issuer: **not applicable**. There is no endpoint. The `openssl s_client` step was not run because there is no IP to connect to. (macOS `openssl x509` also lacks `-ext`; irrelevant here.)

### 1.4 Mail host context (public DNS only)

```
dig MX scitechindustries.com      -> 10 mail.scitechindustries.com.
dig A  mail.scitechindustries.com -> [mail host IP redacted]
PTR [reverse-DNS name redacted]      -> [mail host on AWS EC2, ap-south-1]
scitechindustries.com TXT         -> "v=spf1 include:amazonses.com ~all"; "google-site-verification=..."
_dmarc.scitechindustries.com TXT  -> "v=DMARC1; p=none; rua=mailto:[redacted]; adkim=r; aspf=r"
scitechindustries.com NS          -> AWS Route 53 (awsdns)
scitechindustries.com WHOIS       -> NameCheap; expiry 2027-10-15 (public WHOIS, registrant privacy-redacted)
```

- The mail host is not Google. There is no `aspmx.l.google.com` MX. The sending path (SPF) is Amazon SES for the scitech domain.
- `*._domainkey.scitechindustries.com` returns the same CloudFront CNAME for any label I tried (including a random one), so DKIM selectors cannot be identified by guessing. Treat DKIM as **UNVERIFIED**.
- SMTP to the MX host was **not** probed (outside the allowed command list).

### 1.5 Local environment (read-only)

- Git: no commits, no remote. `git status` shows everything untracked. `main` has no commits.
- CLIs: `vercel`, `netlify`, `firebase`, `wrangler`, `gh` are **not installed**. `gcloud` is at `/opt/homebrew/bin/gcloud`.
- `gcloud config list`: account on the scitechindustries.com domain; project `[GCP project]`; usage reporting disabled.
- `gcloud auth list`: active account on the scitechindustries.com domain; also [personal Gmail account] (not a business identity).
- No billing account ID was retrieved. `gcloud billing` commands were not run (out of the allowed list).
- `next.config.ts` (current, after the change): `output: 'export'`, `images.unoptimized: true`; no `cacheComponents` or `partialPrefetching`. Local Next docs (16.5.2): *"Cache Components and Partial Prefetching are not yet supported with static exports. Disable cacheComponents and partialPrefetching when using output: 'export'."* **VERIFIED** (docs). The config is now a static export (see §0 item 5).

### 1.6 Attribution

| Finding | Status |
|---|---|
| Registrar GoDaddy, NS on Route 53, expiry 2026-12-21 | VERIFIED (WHOIS output above) |
| No A/AAAA/CNAME/TXT at dkswami.in | VERIFIED (authoritative NODATA) |
| MX → mail.scitechindustries.com | VERIFIED |
| Mailbox founder@dkswami.in exists | **UNVERIFIED.** MX exists; no SMTP test allowed. Ask DK Swami. |
| Domain auto-renew enabled | **UNVERIFIED** (no GoDaddy access) |
| DKIM for dkswami.in | **UNVERIFIED** (common selectors tested, none found) |

---

## 2. Email records that must not change

**Do not add, edit, or delete any of these without a separate mail review.**

| Record | Current value | Rule |
|---|---|---|
| `dkswami.in MX` | `10 mail.scitechindustries.com.` (TTL 300) | **Keep exactly.** This is the email path. |
| `dkswami.in` TXT (SPF) | none today | If SPF is ever added, it must be the only `v=spf1` TXT at the apex. Never add a second one. |
| `_dmarc.dkswami.in` TXT | none today | Do not add `p=reject` without testing. |
| `*._domainkey.dkswami.in` | none found | Do not create, guess, or delete selectors. |
| `mail.scitechindustries.com` A ([IP redacted]) | in the scitech zone | Different zone; do not touch. |
| `scitechindustries.com` SPF / DMARC / google-site-verification | present | Different domain; the mail host serves it too; do not touch. |
| Route 53 NS for dkswami.in | awsdns ×4 | Do not change nameservers. That would move the whole zone, including MX. |

Website changes are limited to **the apex and `www` only**: the provider's required A/AAAA (apex), CNAME (www), and at most one ownership TXT (see §4). Any TXT the provider asks for at the apex must not start with `v=spf1`.

---

## 3. Hosting options (fully static Next.js)

Prices and limits as of 2026-12-16 from the sources above.

| Option | Fit for static `out/` | Cost at this site's scale | Commercial-use terms | Custom domain | Verdict |
|---|---|---|---|---|---|
| **Firebase Hosting (Spark)** | Yes. Serves a static `out` directory on a global CDN. | Free: 10 GB storage, 360 MB/day data transfer. Custom domain and SSL included (pricing table). | No restriction found on Spark pricing page. | Apex needs A records shown by the Firebase console; `www` needs the CNAME/A the console shows. A TXT `hosting-site=` record for ownership, kept permanently. Propagation up to 24 h. Remove any A/CNAME pointing elsewhere. | **Recommended.** Free, low-risk, no Blaze needed. |
| Firebase App Hosting | Overkill: built for server-rendered apps. | Requires the Blaze (pay-as-you-go) plan. | — | — | Not for this site. |
| Cloud Run (container) | Would need a container and server. | Free tier is 2M requests, 180k vCPU-s, 360k GiB-s per month. | Standard GCP terms. | Needs a load balancer for custom domain HTTPS. | Not for this site. |
| Cloud Storage + external HTTPS load balancer | Works (static files), but more moving parts. | Load balancer forwarding rule $0.025/h for the first 5 (≈ $18/month), plus $0.008/GB processed. Cloud Storage Always Free: 5 GB-months, 100 GB NA egress. | Standard GCP terms. | Load balancer + certificate. | Only if you want pure GCP infra; costs more and more to operate. |
| **Vercel** | Yes (Next.js native). | Hobby is $0. Pro is $20/month. | **Hobby is "personal or non-commercial use" only** (Vercel Terms §4). A company site on Hobby breaches the terms. | Pro includes custom domains. | **Not on Hobby.** Pro only if you want Vercel specifically. |
| **Cloudflare Pages (free)** | Yes. | Free: 500 builds/month, 100 custom domains per project, 1 concurrent build. | No restriction found in the Cloudflare terms page read (not fully reviewed). | Custom domain via CNAME for `www`; apex requires the provider's specific setup. | **Good alternative.** Note Cloudflare's own docs now show a "Migrate from Pages to Workers" path, so Workers static assets may be the longer-term choice. |
| Netlify | Yes. | Free plan is "free forever" with hard monthly limits. Personal $9/month (described as "for your personal projects"). Pro $20/month. | Not confirmed. The pricing page does not state a commercial restriction; the Self-Serve Subscription Agreement was not fetched. **UNVERIFIED.** | Apex and `www` supported (details not checked). | Workable. Pick Pro for a company site. |
| GitHub Pages | Yes. | Free, with a soft limit of 100 GB/month and 10 builds/hour. | **Not allowed** for sites "primarily directed at facilitating commercial transactions or providing commercial SaaS." A brochure site is probably fine, but the wording is a risk for a business site. | Yes. | Not recommended. No GitHub repo exists and `gh` is not installed. |

**Recommendation: Firebase Hosting (Spark)**, on cost and fit: $0 at this traffic, serves the static `out/` directly, custom domain and SSL included, no server or Blaze plan. Cloudflare Pages (free) is the alternative.

Open decision before creating any Firebase project: **which Google account owns it.** The current gcloud identity is on `scitechindustries.com`. The hosting project's owner should match the entity decision in `STARTUP_APPLICATION_READINESS.md` §6.

---

## 4. Recommended cutover plan (with approval gates)

Every gate below requires **explicit approval from DK Swami** before the step runs. Steps marked "(DK)" must be done by DK Swami personally, because they need his accounts.

### Gate 0 — Before 2026-12-21 (urgent)
- **(DK)** Log in to GoDaddy and confirm dkswami.in renewal. Enable auto-renew and confirm the payment method. Renew at least 1 year.
- **(DK)** Confirm the registrant contact on the record is correct.

### Gate 1 — Decisions
- **(DK)** Decide the entity (Kagaku vs new venture), which determines the business domain and which Google account owns the hosting project and billing. See `STARTUP_APPLICATION_READINESS.md` §6.
- **(DK)** Approve Firebase Hosting (Spark) or choose Cloudflare Pages.

### Gate 2 — Repo prep (next.config done; host config and git pending)
- **Done:** `next.config.ts` sets `output: 'export'` and `images.unoptimized: true`, with no `cacheComponents` or `partialPrefetching`.
- Add the host config (e.g., `firebase.json` with `"public": "out"`).
- Initialise git and add a remote only if DK Swami wants one. Nothing here changes git state.
- **Approval required:** first commit, host config, and any `npm` install.

### Gate 3 — Build locally
- `npm run build` emits `./out` (not re-run for this document). Check that no server features remain. **Approval required** (runs npm).

### Gate 4 — Preview on the provider's default URL (no DNS change)
- Create the hosting project/site and deploy `out/`. Firebase: `firebase deploy --only hosting` or a preview channel (`*.web.app`).
- Verify: `curl -sI <preview-url>` returns 200; check each route; check the page renders without JS errors.
- **(DK)** Creating the provider account/project and accepting its terms is DK Swami's step. Do not accept terms on his behalf.

### Gate 5 — Register the custom domain in the provider console (still no DNS change)
- Add `dkswami.in` and `www.dkswami.in`. The console shows the exact A/AAAA/CNAME/TXT values. Append them as a dated addendum to this file before anything changes.
- The domain stays in "needs setup" until DNS is changed.

### Gate 6 — DNS change (Route 53)
- **Pre-step, read-only (DK or whoever has AWS access):** export the current zone:
  `aws route53 list-resource-record-sets --hosted-zone-id <ZONE_ID> > dkswami-zone-baseline-2026-12-16.json`
- Add **only** the records the provider asked for:
  - apex A (and AAAA if the provider lists IPv6)
  - `www` CNAME (or A, per the provider)
  - the ownership TXT, if required, at the apex. It must not be SPF.
- Set TTL 300 on each new record. Current TTLs are not applicable because no web record exists yet. The SOA caps negative caching at about 900 s.
- **Do not touch** the MX or any mail-related TXT (§2).

### Gate 7 — Verify
- `dig @8.8.8.8 +noall +answer A dkswami.in` (and AAAA, www) match the provider's values.
- `dig +noall +answer MX dkswami.in` still returns `10 mail.scitechindustries.com.`
- `curl -sI https://dkswami.in` and `https://www.dkswami.in` return the expected status and certificate.
- `openssl s_client -servername dkswami.in -connect dkswami.in:443 </dev/null | openssl x509 -noout -issuer -dates` (note: macOS openssl needs `-text` for SANs; `-ext` is not supported).
- Provider console shows the domain as connected and the certificate as active.

### Gate 8 — Hold
- Keep the setup for at least 7 days before deciding on `www` redirects or additional subdomains.

---

## 5. Rollback

**Rollback target: the baseline in §1.2.** Before Gate 6, there are no apex or `www` web records, and the MX is unchanged.

1. Delete the A/AAAA/CNAME/TXT records added in Gate 6 (only those; the baseline export in Gate 6 lists everything).
2. Remove the custom domain in the provider console.
3. Verify with `dig` that the apex and `www` return NODATA again and MX is still `10 mail.scitechindustries.com.`
4. Expected propagation: records have TTL 300, so resolvers refresh in about 5 minutes. Some resolvers may have cached "no record" for up to 900 s (SOA-driven). Allow about 15 minutes.
5. If the rollback is itself wrong, restore from the Route 53 JSON baseline export in Gate 6.

**Do not roll back by changing NS, MX, or any mail record.**

---

## 6. Missing access and items I could not verify

| Item | Needed for | Status |
|---|---|---|
| GoDaddy account (renewal, auto-renew, payment) | Gate 0 | **MISSING** (DK Swami) |
| AWS account / Route 53 hosted zone ID | Gate 6, baseline export | **MISSING** |
| Firebase / Google account decision and project | Gate 4 | **MISSING** (decision pending) |
| GitHub remote | Optional CI | **MISSING** (none exists; `gh` not installed) |
| Billing account ID (18-char) | Startup application, not hosting | **MISSING** (gcloud shows a project only) |
| Mailbox list for dkswami.in | Email, startup application | **MISSING.** Cannot prove founder@dkswami.in exists. |
| DKIM selectors for dkswami.in or scitechindustries.com | Email authentication | **UNVERIFIED** |
| SMTP behaviour of mail.scitechindustries.com for dkswami.in | Email | **UNVERIFIED** (not probed; out of scope) |
| Netlify commercial-use terms (full agreement) | Netlify option | **UNVERIFIED** |

---

## 7. Explicit approvals needed from DK Swami (summary)

1. Confirm GoDaddy renewal before 2026-12-21.
2. Decide entity and hosting account owner.
3. Approve first commit and host config (Gate 2; the `next.config.ts` change is already in place).
4. Approve `npm run build` (Gate 3).
5. Create the hosting account and accept provider terms yourself (Gate 4).
6. Approve the custom-domain registration (Gate 5).
7. Approve and execute the Route 53 change, with baseline export first (Gate 6).
8. Approve rollback steps if verification fails (Gate 7).

**Nothing in this document has been executed.** No DNS, registrar, hosting, cloud, git, or npm change was made.
