# AI Video Venture

> **Status:** Draft v0.1, 2026-12-16
> **Audience:** Private/internal
> **Owner:** DK Swami
> **Last reviewed:** 2026-12-16

## 1. Current state

| Item | Status |
|---|---|
| Business | **[ASPIRATION]**. Nothing launched. |
| Customers | **[ASPIRATION]**. None verified. |
| Revenue | **[ASPIRATION]**. None verified. |
| Proprietary model, platform, or product | **[ASPIRATION]**. None built. |
| Venture-specific entity | **[ASPIRATION]**. Not formed. Kagaku Technology Pvt Ltd incorporated 29 Nov 2024; its use for the venture is undecided. |
| Legal entity: under Kagaku Technology Pvt Ltd or a new entity | **UNKNOWN** | Decision in section 11 |
| Service studio or software product | **UNDECIDED** | Decision in section 11 |

This document is planning. Nothing in it is a fact about the business. Status labels follow [IDENTITY_VISION.md](IDENTITY_VISION.md).

## 2. Problem hypotheses

These are hypotheses to test, not findings.

- **H1 (SMEs and industrial companies).** Indian SMEs and industrial companies may need professional product and process video (explainers, capability films, tender material, training) but have limited in-house capability, and agency work may be too slow or costly for them. **[ASPIRATION]**
- **H2 (founders and creators).** Founders and creators may need a steady flow of short video but lack the production time to make it. **[ASPIRATION]**
- **H3 (faithful depiction).** Industrial buyers may need video that shows their real machines accurately, which fully generated video cannot do. The likely product is real footage with AI assisting rather than inventing. **[ASPIRATION]**; this is the central constraint to test.
- **H4 (regional languages).** Buyers may want the same video in Hindi and regional languages. **[ASPIRATION]**

No market statistics are cited. Any figure added later needs a fetched, dated source URL.

## 3. Intended production workflow

| # | Stage | Activities | Human role | AI role (candidate) | Output |
|---|---|---|---|---|---|
| 1 | Brief and script | Agree the goal, audience, length, and claims | Writes and approves the script | Drafting options, outline checks | Approved script |
| 2 | Storyboard | Shot list and visual plan | Decides shots; checks feasibility on site | Rough visual references | Storyboard |
| 3 | Capture or generate | Shoot real footage, or generate supporting shots | Directs shoots; owns consent and licensing | Generative fill for approved inserts; B-roll where faithful | Raw assets with a source log |
| 4 | Edit | Cut, pace, graphics, sound | Final cut decisions | Auto-rough-cut, caption drafts | Locked cut |
| 5 | Localisation and voice | Subtitles, translation, voiceover in chosen languages | Reviews translation for accuracy | Translation drafts, voice synthesis (consented voices only) | Language versions |
| 6 | Review and approval | Client review cycles, factual checks | Owns sign-off | Change summaries | Approved version |
| 7 | Delivery and disclosure | Export, upload or hand-over, AI disclosure | Confirms disclosure | Format conversions | Delivered files and disclosure record |

Each project keeps a source log: where each asset came from, who consented, and what was generated. This log is the basis for disclosure and for handling disputes.

## 4. Initial offering hypotheses

All **[ASPIRATION]**.

| Offer | Description | Length | Notes |
|---|---|---|---|
| Product explainer | How a machine or product works and what it does | 60 to 120 sec | Needs real footage (H3) |
| Capability film | Company or plant capability overview | 2 to 4 min | Client-sensitive; needs consent process |
| Training and SOP video | Step-by-step operating video from real processes | 3 to 8 min | Often needs localisation (H4) |
| Creator content package | Monthly batch of short-form videos | 10 to 20 short clips per month | Built on the repurposing workflow in CONTENT_STRATEGY.md |
| Localised version | Existing video re-made in another language | Varies | Depends on H4 |

## 5. Customer hypotheses and validation

| Segment | Hypothesis | Validation question | Status |
|---|---|---|---|
| Industrial SME sales and marketing managers | They have a recurring need for product video and spend slowly on it | "What video did you last commission, what did it cost, and how long did it take?" | **[ASPIRATION]** |
| Industrial OEMs and integrators (via existing network) | They want training and SOP video tied to real equipment | "Who makes training material today, and what goes wrong with it?" | **[ASPIRATION]** |
| Startup founders | They will pay for a monthly content package if quality is consistent | "What would make you pay for content you do not have to make?" | **[ASPIRATION]** |
| Creators and influencers | They need faster turnaround and will pay for it | "What part of your process costs you most time?" | **[ASPIRATION]** |
| Brands wanting regional-language versions | They need localised versions and pay a premium for accuracy | "How do you localise video today, and where does it break?" | **[ASPIRATION]** |

### 5.1 Validation experiments

Success and kill signals are written down before each experiment starts.

| Experiment | Method | Success signal | Kill signal | Timebox |
|---|---|---|---|---|
| Discovery interviews | 10 structured conversations | At least 3 describe a paid video need in the past 12 months | Fewer than 2 do | By 2027-03-15 |
| Sample work | Two sample videos, made from consented or owned material | At least 3 of 5 reviewers ask for a quote | No quote requests from 5 reviewers | By 2027-04-30 |
| Priced offer | Written quote to 3 qualified prospects | At least 1 signs a paid pilot | No signature after two pricing revisions | By 2027-06-30 |
| Waitlist | Sign-up on the website, once live | Target set at the Q1 review | Under 10 sign-ups after 60 days of promotion | From website launch |

A signed paid pilot moves the venture from **[ASPIRATION]** to **[VALIDATED]**. Repeat paid work moves it to **[ACHIEVED]** when it is independently verifiable.

## 6. Technical direction

No proprietary generative model is assumed in this plan. Building one is not a near-term option.

Candidate components, all to be evaluated:

- **Third-party generative video and voice services** for assisted generation, subject to commercial-use terms, data retention, and output licensing.
- **Standard editing and captioning tools** for the production pipeline.
- **Cloud storage and compute** for asset management, rendering, and review portals.
- **Internal workflow tooling** that is the actual differentiator: job tracking, asset and consent logs, a review portal, a localisation pipeline, and automated disclosure records.

Each third-party service needs a review of its terms before any client work relies on it. Output quality, cost, and availability vary and must be tested, not assumed.

## 7. Business-model options

| Dimension | Option 1: AI-assisted production service studio | Option 2: Tech-enabled service with proprietary workflow tooling on cloud | Option 3: Software product or platform (SaaS or API) |
|---|---|---|---|
| What is sold | Finished videos | Finished videos, produced faster and more consistently by in-house tooling | Access to software, used by others to make videos |
| Revenue model | Project fees; retainers | Project fees; tooling-backed retainers | Subscriptions; usage-based API fees |
| Main asset | Craft; client relationships | Workflow know-how; data pipelines; cloud-hosted tools | The product; users; integrations |
| Capital and time to first revenue | Low; fast | Moderate | Higher |
| Scaling | Roughly linear with people | Better than linear as tooling matures | Potentially non-linear; higher risk |
| Margin profile | Lower; labour-bound | Improves as tooling takes over steps | Highest if product-market fit is reached |
| Defensibility | Low to moderate | Moderate; depends on process depth | High if built; low if commoditised |
| Fit with cloud-credit programmes | Weak. A service using third-party AI tools may not be seen as a technology company building on cloud | Reasonable, if the tooling is real, documented, and central to delivery | Strongest, if the product is actually built and runs on cloud |
| Main risks | Client concentration; labour; third-party AI cost and terms | Build cost; distraction from service delivery; scope creep | Product unproven; distribution is hard |
| Status | **[ASPIRATION]** | **[ASPIRATION]** | **[ASPIRATION]** |

## 8. Why the distinction matters for cloud-credit programmes

- Programmes of this kind generally favour technology companies that build software and run it on cloud infrastructure. A studio that only uses third-party AI tools may not match that description.
- Option 2 qualifies only if cloud-hosted workflow software actually exists, is documented, and is central to delivery.
- Presenting a service as a product to qualify is misrepresentation (see [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md) section 7).
- Check the programme's current published criteria before applying, including whether the applicant must own the technology. The entity decision in section 11 affects the answer.

## 9. Productization path: 1 to 2 to 3

The path is staged. Each step requires the gate for the stage to be met first. If a gate is not met, the venture stays where it is. Option 3 may never be reached.

| Gate | Stage | Criteria |
|---|---|---|
| **A** | Option 1 (service) | At least 3 paying projects; delivery process written down; margin per project known |
| **B** | Option 2 (tech-enabled) | Internal tooling used on most projects; cost and turnaround per video measurably lower than in gate A; tooling running on cloud and documented |
| **C** | Option 3 (product) | At least 5 external users, outside DK's own projects, using the tool regularly; willingness to pay tested; a defined ideal customer profile |

Moving from A to B means building tooling only where the service repeatedly needs it. Moving from B to C requires a separate product decision, because it changes the business.

## 10. Risks

| Risk | Mitigation |
|---|---|
| Third-party AI terms, pricing, or availability change | Keep alternatives; avoid single-vendor dependence |
| Output quality varies | Human review on every deliverable |
| Consent and likeness issues | No real face or voice without written consent; source log per asset |
| Time competes with hardware delivery | Fixed weekly block (section 11) |
| Entity conflict | Check shareholder and board approvals, customer contracts, and IP ownership with professional advice |
| AI-content backlash; crowded market | Disclosure; real-footage-first (H3); differentiate on industrial workflow, not generation |

## 11. Decisions required from DK Swami

Each item has a recommended default and a deadline. Defaults can be overruled.

| # | Decision | Recommended default | Needed by |
|---|---|---|---|
| 1 | Legal entity: under Kagaku Technology Pvt Ltd, or a new entity | Defer until professional advice is taken; do not commit contracts or cloud applications until decided; if a new entity is chosen, form it by 2027-03-31 | 2027-01-31 |
| 2 | Business model to pursue first: Option 1, 2, or 3 | Start with Option 1 as the validation vehicle; build toward Option 2; do not commit to Option 3 until Gate C is plausible. Option 1 (service) is weak for the Google cloud-credit program (agency exclusion; see STARTUP_APPLICATION_READINESS). Choose it as a business decision, not to qualify. | 2027-02-28 |
| 3 | Weekly time allocation across hardware delivery, venture, content, and acting | Fixed blocks, set before the next quarter; hardware delivery takes precedence in conflicts | 2027-01-15 |
| 4 | Which entity applies to the cloud-credit programme, and with what technology description | Apply only with a description that is accurate today; no reframing | 2027-01-31 |
| 5 | Budget ceiling for tools, sample production, and paid pilots | Not set; needs a figure | 2027-01-15 |
| 6 | Whether to offer free sample work to prospects | Offer only with written scope and no obligation; limit to 2 samples | 2027-02-28 |
| 7 | First localisation languages | Not set; test demand first (experiment in section 5.1) | 2027-03-15 |
| 8 | When the venture becomes public | After the first paid pilot, or when the Venture Log series starts, whichever is first | 2027-03-15 |

Related: [IDENTITY_VISION.md](IDENTITY_VISION.md), [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md), [ROADMAP.md](ROADMAP.md), [CONTENT_STRATEGY.md](CONTENT_STRATEGY.md).
