# STARTUP APPLICATION READINESS — Google for Startups Cloud Program (dkswami.in / DK Swami venture)

**Status:** Draft v0.1, 2026-12-16
**Owner:** DK Swami. Drafted by Subagent D.
**Bottom line:** **Not ready to apply.** Nothing has been submitted. No program terms have been accepted. No account was created. The main blockers are: no live website, no product yet, no funding (so the funded Scale tiers are closed), the entity and domain question is open, and no billing account has been identified.

**URGENT:** renew dkswami.in and confirm auto-renew before **2026-12-21 08:24 UTC**. If it lapses, the MX that serves SciTech Mail (`mail.scitechindustries.com`) stops working. See DEPLOYMENT.md Gate 0.

**Domain verdict:** dkswami.in supports founder credibility but is unlikely to serve as the application website on its own. Google's exclusions include "personal blogs or content", and the site must describe the business entity, team and product. A business-facing site on the applicant's domain is needed: either scitechindustries.com for a Kagaku application (operated by Kagaku, verified on the live site; domain registrant not checked), or a dedicated venture domain/site once a software product or MVP exists.

**Critical risks**
1. **Personal-content exclusion.** dkswami.in is a personal identity site (vlogs, acting). It should not be the applicant's company website (FAQ exclusion: "personal blogs or content").
2. **Domain, email and billing must match the applicant.** A Kagaku application on dkswami.in is a mismatch (Option C, §6).
3. **Domain expiry.** See URGENT above; a lapse also breaks SciTech Mail.

**Sources consulted (official unless marked secondary)**
- Google for Startups Cloud Program home: https://cloud.google.com/startup (fetched 2026-12-16 11:36Z)
- Program FAQ: https://cloud.google.com/startup/faq (fetched 2026-12-16 11:36Z)
- Eligibility and benefits: https://cloud.google.com/startup/benefits (fetched 2026-12-16 11:36Z)
- AI startup program: https://cloud.google.com/startup/ai (fetched 2026-12-16 11:36Z) †
- Startup Terms (program agreement): https://cloud.google.com/terms/startup-program-tos (fetched 2026-12-16 11:37Z; the page states "Last modified November 16, 2023") †
- Program one-pager (PDF): https://services.google.com/fh/files/misc/googleforstartupscloudprogram_base_onepager_v2.pdf (fetched 2026-12-16 11:36Z) †
- "5 steps for applying" best-practices guide (PDF; undated, appears older): https://services.google.com/fh/files/misc/gfscloudprogram_bestpractices.pdf (fetched 2026-12-16 11:36Z) †. **Treat as dated;** it conflicts with current pages on company age and funding recency (see §2.3).
- Apply URL: https://cloud.google.com/startup/apply redirects to Google account sign-in; the form itself is not publicly visible.
- Secondary (not relied on for any requirement, only for cross-checking): a search-result summary of the benefits page showing "31 days" for the Workspace rule (see §2.3).
- Repo and local: `git status`, `gcloud config list`, `gcloud auth list`, `docs/DEPLOYMENT.md` DNS snapshot, 2026-12-16.
- **† Marker:** fetched by subagent, not re-verified by coordinator (AI page, Startup Terms incl. governing-law clause §10.2, PDFs).

---

## 1. What is and is not in place today

- **Site:** `dkswami.in` does not resolve. No live website. (DEPLOYMENT.md §1.)
- **Domain:** registered at GoDaddy, expiring 2026-12-21. DNS on AWS Route 53.
- **Email:** `dkswami.in` MX → `mail.scitechindustries.com`. Mailbox existence not verified.
- **Google identity:** active gcloud account is on the scitechindustries.com domain (Kagaku/SciTech). A [personal Gmail account] is also registered. Personal Gmail cannot be used as the business email (best-practices guide: "Personal email addresses will not be accepted").
- **Billing account ID:** not identified.
- **Product:** AI video venture not launched. No customers, revenue, or funding. Legal home (Kagaku vs new entity) and model (service studio vs software product) are undecided.

---

## 2. Official requirements (with sources)

### 2.1 Tiers and credits

| Tier | Requirement (as published) | Credit amount (as published) | Source |
|---|---|---|---|
| **Start** | Technology startup planning to seek venture funding soon; founded within the last 24 months; not yet received Google Cloud credits beyond the trial; demonstrate a well-defined product roadmap and a clear vision for market disruption. Digital-native startup with a working MVP and a clear business model. | Up to $2,000, valid 1 year | https://cloud.google.com/startup/benefits ; https://cloud.google.com/startup/faq |
| **Scale** | VC-funded. Pre-Seed/Seed raised within the last 5 years, or Series A within the last 12 months; founded within the last five years; not more than $5,000 in prior Google Cloud credits; stealth supported upon verification of funding. | Year 1: 100% of usage up to $100,000; Year 2: 20% up to a further $100,000 | https://cloud.google.com/startup/benefits |
| **Scale AI** | Scale requirements, plus "startups that use or plan to use Gemini to deploy AI services as a foundation of their primary product or solution offering." Eligibility at Google's discretion. | Year 1: 100% up to $250,000; Year 2: 20% up to $100,000 (total up to $350,000) | https://cloud.google.com/startup/ai |

- Credits apply only to first-party Google products billed pay-as-you-go. Subscription/pre-pay/annual products, third-party products, Marketplace, and Model Garden are excluded. Third-party models are billed directly. (benefits footnote 1–3; FAQ.)
- Non-venture funding (private equity, bank loans, government innovation programs, grants, crowdfunding, friends and family) does **not** qualify for Scale. The startup "may be evaluated for other program tiers." (FAQ.)
- Google says it assesses "funding stage, funding type, business model, founder experience, and product usage" plus vertical, age, and growth. (FAQ.)

### 2.2 Exclusions, geography, and conditions

- Not accepted: companies that have IPO'd or been acquired; educational institutions; government entities; nonprofits; personal blogs or content; **dev shops, consultancies, or agencies**; cryptocurrency mining companies; companies distributing tokens contrary to regulatory guidance. (FAQ; benefits footnote 4.)
- Customers must be in a region where Google Cloud is generally available and can buy through self-service (no special contracts). (FAQ.) **India:** not confirmed in any fetched page; UNVERIFIED.
- Not eligible if the business operates outside Google's Acceptable Use Policy or in a regulated industry or sector. (FAQ.)
- Acceptance is at Google's sole discretion. (FAQ; benefits footnote 4; Startup Terms §2(a).)
- Credits may be used only by the original applicant and cannot be shared, split, or resold. (FAQ; benefits footnote 4.)
- Prior credits: Scale requires not more than $5,000 previously. Start requires none beyond the trial. (benefits.)
- Stealth: unfunded stealth founders should wait until the product launches, because "a working website describing your business, team, and product(s) will be required." (FAQ.)
- Timing: most decisions in 5–7 days; 10+ days if information is missing. (FAQ.)

### 2.3 Application-level rules (domain, email, billing)

| Rule | Source | Note |
|---|---|---|
| Business email must match the public website domain (e.g., `@coolstartup.com` for `coolstartup.com`). | FAQ "What do I need before I apply?" | If not matching, Google may ask for more information. |
| The Google Cloud account and billing ID must be owned and administered by a user on that same domain. | FAQ "Which billing account ID do I apply with?" | Affects which domain the applicant can use. |
| Active business website, reachable, describing company, team/founder, and product(s). AI-generated or placeholder content may be rejected. | FAQ; https://cloud.google.com/startup | |
| 18-character billing account ID needed. Credits deposit into that billing account. | FAQ | Not identified yet. |
| Business email does not need to be Google Workspace; Workspace or Cloud Identity can create a matching account. | FAQ "multiple emails" | |
| Workspace benefit: company domain must not have been subscribed to paid Google Workspace within 90 days of applying. | benefits footnote 2 (fetched version) | A search-result summary of the same page said 31 days. Treat as UNVERIFIED until the signed-in form shows the current text. |
| Funding proof: publicly available sources (news, press releases, investor aggregators such as Pitchbook/Dealroom/Crunchbase, investor portfolio pages). Not the company's own posts; not confidential documents. | FAQ ("publicly available, online sources"); best-practices guide | Best-practices guide is dated. |

### 2.4 Terms (program agreement) — what submitting means

Source: https://cloud.google.com/terms/startup-program-tos (last modified 2023-11-16 per page footer).

- **Effective Date = the date the company submits an application.** Submitting binds the company, not just the individual.
- The submitter represents that they have full legal authority to bind the company and have read and agree to the terms. (Preamble.)
- Company must satisfy the eligibility requirements at cloud.google.com/startup. (§2(b).)
- Google may revoke or terminate participation at any time and may modify terms. (§4.)
- Google may contact the company and **disclose the company's Google Cloud usage to its investors**; Google may also disclose participation to investors. (§5.)
- Participation terms are **confidential**; the company may not disclose non-public aspects to third parties except professional advisers. (§7.)
- Credits are void for false information or abuse, including creating multiple accounts. (§3(a).)
- Company indemnifies Google for claims arising from participation. (§9.)
- **Governing law depends on billing address.** If the billing address is in APAC (India is in APAC), Singapore law applies and disputes go to SIAC arbitration in Singapore. (§10.2.) † This is a term the company would accept by submitting.
- Credits cannot be transferred, redeemed for cash, or sold. (§3(a).)

### 2.5 What the application form asks (publicly documented only)

- Billing account ID (18-character); business email; public website; funding (equity investment links; investor/VC/accelerator affiliations for stealth founders). (FAQ; best-practices guide.)
- Full form questions: **UNKNOWN.** The apply link goes to sign-in. Not verified. Check the form after sign-in before filling it, and do not submit.

### 2.6 Discrepancies in Google's own pages (to resolve on the signed-in form)

| Topic | Page A | Page B | Treatment |
|---|---|---|---|
| Company age (funded) | Home page: "founded within the last 3-5 years" | Benefits/FAQ: "founded within the last five years" | Use the benefits page (most specific). Confirm on form. |
| Funding recency (funded) | Benefits: Pre-Seed/Seed within 5 years, Series A within 12 months | Best-practices guide: "pre-seed to Series A within the past year"; "founded within 10 years" | Best-practices guide is dated; benefits page controls. |
| Workspace domain rule | Benefits (fetched): 90 days | Search summary: 31 days | UNVERIFIED; confirm on form. |

---

## 3. Checklist (truthful status as of 2026-12-16)

Status key: **MET** (evidence exists and was checked) · **NOT MET** (missing or false today) · **UNKNOWN** (cannot be checked from here or undecided).

| # | Requirement | Evidence needed | Current status | Notes |
|---|---|---|---|---|
| 1 | Technology startup (Start) | Product spec, architecture, what is built | **NOT MET** | Service vs software undecided. A service studio using third-party tools is likely not a technology startup (see §5). |
| 2 | Working MVP (Start) | Working product URL or demo | **NOT MET** | Nothing launched. |
| 3 | Clear business model (Start) | Written model: who pays, for what | **NOT MET** | Undecided. |
| 4 | Well-defined product roadmap (Start) | Roadmap doc | **UNKNOWN** | Not provided. |
| 5 | Planning to seek venture funding soon (Start) | Fundraising plan, target investor list | **UNKNOWN** | Not provided. |
| 6 | Founded within 24 months (Start) | Certificate of incorporation (CIN) with date | **UNKNOWN; likely NOT MET** if "founded" = incorporation date | Kagaku Technology Pvt Ltd incorporated 29 Nov 2024 (per MCA certificate recorded in SciTech's internal claims register; certificate not re-opened). On 2026-12-16 that is 24 months + 17 days, so the Start test is likely not met on that basis. "Founded" is not defined in the sources; confirm on the form. A new entity is not yet formed. |
| 7 | Founded within 5 years (Scale / Scale AI) | Same | **MET** for Kagaku (incorporated 2024; certificate not re-opened) | Age test is met, but Scale funding (#8-10) is NOT MET, so Scale stays closed. Scale AI also needs #21. |
| 8 | Pre-Seed/Seed within 5 years, or Series A within 12 months (Scale) | Investor-verified round | **NOT MET** | No funding. |
| 9 | Institutional/VC equity (not angel-only, grant, crowdfunding, F&F, PE, loans) (Scale) | Equity documents and public proof | **NOT MET** | None. SAFEs count only if from institutional/VC investors. |
| 10 | Public proof of funding links | Public news or aggregator links | **NOT MET** | None. |
| 11 | Not more than $5,000 prior Google Cloud credits (Scale) / none beyond trial (Start) | Console credit history for each billing account | **UNKNOWN** | Not checked. `gcloud billing` not run (not on the allowed list). Check Kagaku's account history too. |
| 12 | Live, reachable website describing company, team, product | Live URL | **NOT MET** | `dkswami.in` does not resolve. |
| 13 | Website is not empty, placeholder, or high-volume AI-generated | Human-written content, checked | **NOT MET** (no site) | Must be genuinely written before applying. |
| 14 | Business email matches website domain | Mailbox on the same domain that can receive mail | **UNKNOWN** | `dkswami.in` has an MX, so a mail path exists. Mailbox not verified. Note: `dkswami.in` has no SPF/DMARC, so mail sent from it may fail authentication. |
| 15 | Billing account ID (18-char) owned/administered by a user on the same domain | Billing ID plus admin list | **UNKNOWN** | Not identified. If the applicant domain is `dkswami.in`, the admin must be a `@dkswami.in` user (not the current gcloud account, which is `@scitechindustries.com`). |
| 16 | Not an excluded type: dev shop, consultancy, agency, personal blog/content | Entity description | **UNKNOWN (at risk)** | A service studio may look like an agency. Not yet decided. |
| 17 | Not IPO'd or acquired; not nonprofit/government/educational | Entity status | **UNKNOWN** | Kagaku status not in my sources. |
| 18 | Operates within Google AUP; not regulated industry | Use-case review | **UNKNOWN** | AI video can raise impersonation/deepfake and consent concerns. Needs policy review. |
| 19 | Location: India is a Google Cloud GA region with self-service purchase | Google billing confirmation for an Indian billing address | **UNKNOWN** | Not confirmed in any fetched page. |
| 20 | Applicant has legal authority to bind the company | Board resolution or authority letter (if needed) | **UNKNOWN** | Depends on entity. |
| 21 | Gemini as a foundation of the primary product (Scale AI only) | Architecture evidence | **NOT MET** | No product. |
| 22 | Credits used only by the original applicant; no resale | Policy acknowledgement | **UNKNOWN** | Relevant if credits go to a shared or client account. |
| 23 | Terms accepted | — | **NOT DONE** | Not accepted. Intentional. |

---

## 4. What the website must and must not claim

Applies to any page published on `dkswami.in` (or on the applicant's domain) before the application. Google screens sites, so claims must be verifiable.

### Must (only if true when published)
- The exact legal entity name that offers the service or product, and its registration details.
- What the offering actually is today, using the honest status ("in development," "pilot," "launching on X date," etc.).
- A real founder description: name, role, and relevant experience, accurately described.
- A working contact method and a physical or registered address for the entity.
- Privacy policy and terms of use, reviewed by counsel.
- Pages that a visitor can read without JS problems (the site must be reachable).

### Must not
- Claim funding, investors, accelerator or VC backing, or revenue, customers, partners, or testimonials that do not exist.
- Claim Google affiliation (for example "Google for Startups partner", "Google Cloud partner", "powered by Google for Startups") or imply endorsement.
- Describe a service as software, or software as shipped, unless it is.
- Claim "AI-first" or "powered by Gemini" unless the product is built on that stack.
- Show placeholder pages, lorem ipsum, or bulk AI-generated filler (Google may reject).
- Present SciTech Industries' products or customers as dkswami.in's, or vice versa.
- Use stale or invented dates, years of experience, or incorporation details.
- Link to the company's own social posts or press releases as proof of funding.

---

## 5. Service vs software: what the distinction changes

| Dimension | AI video production **service** (studio using third-party tools) | AI video **software** (proprietary platform, workflow, or model pipeline) |
|---|---|---|
| Google "technology startup" test (Start) | Weak. Reads as a production business. | Stronger, if the product is real and the tech is the core. |
| Dev shop / consultancy / agency exclusion | **At risk.** A production studio can be read as an agency. | Lower risk. |
| Scale AI (Gemini as foundation) | Hard to meet. Third-party models are billed directly and are excluded from credits. | Possible if the primary product is built on Gemini/Vertex AI. Must be true. |
| Credits usefulness | Low. Credits cover first-party Google Cloud PAYG only. Third-party video tools are not covered. | Higher. Compute, storage, and Gemini usage are covered. |
| Funding need | Services often self-fund; does not match the funded tiers. | Software is the model investors fund; the Start tier wants "plans to seek venture funding soon." |
| Website claim risk | Must describe services honestly. | Must not overstate what is shipped. |

**Implications**
1. Decide the model first. The application, the website, and the GCP usage must all describe the same business.
2. A service studio is unlikely to qualify as a "technology startup" and is at risk of the agency exclusion. Do not describe it as a software platform to qualify.
3. A software product qualifies only once it exists in a working MVP form. Start tier requires a working MVP.
4. Do not generate fake GCP usage to look like a tech company. Credit use must reflect real workloads.

---

## 6. Entity and domain question (the one to settle first)

The program matches the **business email**, the **website domain**, and the **billing admin domain**. Those three must line up with the applicant.

| Option | Applicant | Website domain | Business email | Billing admin | Issues |
|---|---|---|---|---|---|
| A | Kagaku Technology Pvt Ltd (SciTech) | scitechindustries.com: operated by Kagaku (verified on live site); domain registrant not checked | `@scitechindustries.com` | `@scitechindustries.com` user (current gcloud account is on this domain) | The venture's website (dkswami.in) would not match the applicant. Kagaku's age is within 5 years (Scale test), but it is not within 24 months if "founded" = incorporation date (Start test). Kagaku has no funding, so Scale is closed. Past credits unchecked. Kagaku's business may fall outside "technology startup" for this venture. |
| B | New entity for the venture | `dkswami.in` (or a new brand domain) | `@dkswami.in` | `@dkswami.in` user | Entity not yet incorporated. No live site. Start tier only (no funding). Google's exclusions apply if it is a consultancy. |
| C | Kagaku applying for the venture, with `dkswami.in` as the site | **Mismatch** | — | — | **Google may request more information; manual path not guaranteed** under the domain-match rule. Do not do this without Google's written guidance. |

Google's best-practices guide says that if the email domain differs from the billing ID's domain, applicants should contact `cloudstartupsupport@google.com` with screenshots linking the business email, domain, and billing ID. That is a **manual path** and not a guarantee. (Best-practices guide; dated.)

---

## 7. Outstanding questions for DK Swami

1. Which entity will be the applicant: Kagaku Technology Pvt Ltd, or a new company? Date of incorporation for each.
2. Which model: a service studio, or a software product? If software, what does the MVP do and by when?
3. Which domain will be the public website: `dkswami.in`, `scitechindustries.com`, or another? Who owns that domain?
4. Does `founder@dkswami.in` (or any `@dkswami.in` mailbox) actually exist and receive mail? Who administers it?
5. Which billing account exists today, and which Google account administers it? Has any Google Cloud credit been received before, by Kagaku or anyone else?
6. Is the domain registration renewed? (Expires 2026-12-21.)
7. Has Kagaku or the venture raised any equity? Investor names and dates, with public proof links. Are any SAFEs institutional?
8. Is the venture planning to raise venture capital in the next 12 months?
9. Will the product use Gemini or Vertex AI as its foundation, or other vendors?
10. Are there any AUP or regulatory concerns for AI video (for example, realistic likenesses or voice cloning)?
11. Is anyone at Google (accelerator, investor, or partner) who can refer the venture? Referrals help the stealth/funded path (FAQ).
12. Which legal signatory will accept the program terms, if the application is pursued? (Terms bind the company on submission.)

---

## 8. Status statement

- **Nothing has been submitted.** No Google for Startups application was made.
- **No program terms have been accepted.** The Startup Terms are binding only on submission; they were read, not accepted.
- **No account was created, and no login was made** to any Google, GoDaddy, AWS, Vercel, Firebase, Netlify, Cloudflare, or GitHub account.
- **No DNS, registrar, hosting, or cloud resource was changed.** `gcloud` was only read (`config list`, `auth list`).
- **No npm, git, or other repo state change was made.** Only these two docs were written.
