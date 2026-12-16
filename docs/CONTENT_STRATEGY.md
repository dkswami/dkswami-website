# Content Strategy

> **Status:** Draft v0.1, 2026-12-16
> **Audience:** Private/internal
> **Owner:** DK Swami
> **Last reviewed:** 2026-12-16

## 1. Purpose and current state

This document covers how the roughly one-year vlog backlog is triaged, reviewed, edited, and published, and how YouTube and Instagram are run after that. It supports the pillars in [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md) and the targets in [ROADMAP.md](ROADMAP.md).

- Vlogs recorded over about a year: **[IN PROGRESS]** (recorded; publication pending; keep a dated log).
- Vlogs published: none. Publishing: **[ASPIRATION]**.
- YouTube and Instagram presence: **[ASPIRATION]**.

## 2. Backlog triage pipeline

| Stage | Input | Output | Notes |
|---|---|---|---|
| 1. Inventory | Raw footage | Log entry per clip: date, length, people visible, locations, screens visible, consent status | Log is private, stored outside the repository |
| 2. Triage | Log | One of: **Publish**, **Repurpose** (clips only), **Hold**, **Cut** | Use the criteria below |
| 3. Privacy review | Clip marked Publish or Repurpose | Pass, fix, or Hold | Checklist in section 3 |
| 4. Edit | Passed clip | Cut, graded, captioned draft | Edit in batches |
| 5. Disclose | Edited draft | Disclosure note if AI was used | Section 9 |
| 6. Publish | Final file, metadata, description | Live post | Metadata stripped of location before upload |
| 7. Measure | Live post | Entry in the metrics log | Section 8 |
| 8. Archive | Cut, Hold, and published raw files | Archived with the log | Hold items get a re-review date |

### 2.1 Triage criteria

- **Story value:** does the clip show a real lesson, decision, feeling, or place worth sharing?
- **Privacy risk:** how much identifiable third-party or customer material is present? High risk goes to Hold or Cut.
- **Freshness:** is the content still accurate? Old work may be framed as "a look back" with a date.
- **Quality:** is the audio usable and the picture steady enough?

### 2.2 Pace

- Inventory and triage in batches of about 20 clips.
- Target: full inventory and first-pass triage by 2027-01-31 (see [ROADMAP.md](ROADMAP.md)).

## 3. Privacy review checklist

A clip is not published until every box is checked. Record the sign-off date in the log.

- [ ] **Customers:** no customer name, logo, site name, or signage that identifies a customer.
- [ ] **Premises:** no interior layouts, access points, camera positions, or security arrangements.
- [ ] **Screens:** no dashboards, MES or ERP screens, code editors, or configuration panels showing data beyond what is intended for public view.
- [ ] **Secrets:** no credentials, API keys, IP addresses, serial numbers, license keys, or network names visible on any screen, label, or whiteboard.
- [ ] **Location:** no identifiable addresses, plant gates, street signs, or timestamps tied to a customer visit. GPS and EXIF metadata are stripped.
- [ ] **Faces:** every identifiable person who has not consented is blurred, cropped out, or removed.
- [ ] **Factory workers:** consent obtained, or workers are not identifiable.
- [ ] **Minors:** no minor is identifiable without documented guardian consent. Default is to remove.
- [ ] **Voices:** audio of non-consenting people is reviewed and muted or removed where identifiable.
- [ ] **Personal details:** phone numbers, home addresses, and family details removed.
- [ ] **Remarks:** comments about customers, employees, or suppliers reviewed for confidentiality and fairness.
- [ ] **Licences:** music, stock footage, and fonts are licensed for the intended use.
- [ ] **AI use:** section 9 has been checked and any disclosure added.
- [ ] **Cooling-off:** the final cut is watched in full after at least 24 hours before publishing.
- [ ] **Sign-off:** date and initials logged.

If in doubt, the clip is held. Removing a clip is always cheaper than a takedown.

## 4. Series formats

| Series | Format | Length | Purpose | Status |
|---|---|---|---|---|
| Build Log | Engineering process on a real hardware or software task | 8 to 15 min | Engineering pillar; technical credibility | **[ASPIRATION]** |
| Founder Notes | Decisions, trade-offs, and mistakes from running the company | 8 to 12 min | Built honestly pillar | **[ASPIRATION]** |
| Day in the Life | Vlog covering a working day or trip | 10 to 20 min | Told well pillar; audience | **[ASPIRATION]** |
| Craft | Acting training, self-tapes, and feedback, labelled as training | 5 to 10 min | Performed with discipline pillar | **[ASPIRATION]** |
| Venture Log | Experiments and results for the video business, with AI disclosure | 5 to 10 min | Connects to [AI_VIDEO_VENTURE.md](AI_VIDEO_VENTURE.md) | **[ASPIRATION]** |

Each series has a short template: opening hook, one lesson, one closing action. Shorts and Reels are drawn from these (section 6).

## 5. Cadence

| Platform | Long-form | Short-form | Minimum viable cadence | Target cadence |
|---|---|---|---|---|
| YouTube | 2 per month | 2 Shorts per month | 1 long-form per month | 2 long-form and 2 Shorts per month |
| Instagram | None (except carousels) | 2 to 3 Reels per week | 1 Reel per week | 2 to 3 Reels per week, plus 1 carousel per month |

- **Batching:** record in one weekly block; edit in a second block. Publish on a fixed schedule.
- **Fallback:** when hardware delivery peaks, drop to the minimum viable cadence. Do not publish unreviewed content to keep the schedule.
- **Targets** are reviewed quarterly against actual output. The cadence in the roadmap is a target, not a promise.

## 6. Repurposing: long-form to Shorts and Reels

- One long-form video yields 4 to 8 short clips: a hook, one lesson, one behind-the-scenes moment, and one result or failure.
- Each clip is captioned (auto-captions checked by hand) and cut to its platform's format.
- Every clip passes the same privacy checklist. Repurposing does not bypass review.
- Long-form descriptions link to the website and the related series post.
- Do not reuse a watermark or another platform's logo.

## 7. Storytelling pillars

Content maps to the four pillars in [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md) section 4.

| Pillar | Example topics |
|---|---|
| Built for real | How a device is designed, tested, and installed (generic, no site details); a debugging session |
| Built honestly | A decision that went wrong and what changed; how a price or scope was set |
| Told well | Behind the scenes of the edit; a day of shooting; how a story was chosen |
| Performed with discipline | A week of acting practice; a self-tape reviewed; a goal missed and reset |

## 8. Metrics tracked honestly

| Metric | Why it matters | Frequency | Use |
|---|---|---|---|
| Cadence adherence (published vs target) | Sustainability; the primary measure | Weekly | Internal only |
| Average view duration and retention curve | Whether the content holds attention | Per video | Internal; guides editing |
| Share of returning viewers | Whether an audience is forming | Monthly | Internal |
| Clicks from content to dkswami.in | Funnel to the website | Monthly | Internal |
| Inbound enquiries by type (video client, casting, engineering) | Whether content creates real opportunities | Monthly | Internal |
| Comments that cite a specific lesson | Quality of engagement | Monthly | Internal |
| Privacy incidents and takedown requests | Zero tolerance | As they occur | Internal; reviewed quarterly |
| Follower and subscriber counts | Tracked, but not a success measure | Monthly | Quoted publicly only with a date and source |
| Content-related revenue | Tracked when it exists | Monthly | Internal until verified |

**Rule:** no vanity metric appears in any public claim. Any figure quoted publicly carries a date and source, per [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md) section 7.

## 9. AI disclosure

- YouTube requires creators to disclose realistic altered or synthetic content. Instagram has its own AI labelling. **Check the current wording of both policies before the first AI-assisted upload**; the rules change.
- Disclose whenever AI generates or substantially alters a realistic person, scene, or voice, and whenever AI is used to produce footage a viewer could mistake for real.
- Do not clone a real person's voice or likeness without written consent.
- Routine AI-assisted tasks (captions, colour correction, noise removal) are logged internally. Disclose them where a platform asks, or where a viewer would reasonably expect to know.

## 10. Tools

Options are listed without pricing, which must be checked at purchase.

| Stage | Options | Note |
|---|---|---|
| Recording | Existing phone or camera; external microphone | Keep audio quality as the first priority |
| Editing | DaVinci Resolve, Adobe Premiere Pro, CapCut | Choose one main editor and stick to it |
| Captions | Platform auto-captions; a transcription tool | Check every caption manually |
| Scheduling | Native platform schedulers | Avoid third-party tools that need broad account access |
| Storage | Encrypted local or private cloud storage | Raw footage never goes into the repository or a public folder |
| Logging | A private spreadsheet or document | Backlog log, privacy sign-offs, and metrics |

## 11. First 30 days

1. Set up the backlog log with the fields in section 2.
2. Inventory the first 20 clips and run the first triage batch.
3. Choose one editor and one captioning method.
4. Draft the disclosure note and the privacy checklist as a one-page reference.
5. Select the first Build Log or Day in the Life candidate and take it through every stage.

## 12. Related documents

- [IDENTITY_STRATEGY.md](IDENTITY_STRATEGY.md)
- [ROADMAP.md](ROADMAP.md)
- [AI_VIDEO_VENTURE.md](AI_VIDEO_VENTURE.md)
- [IDENTITY_VISION.md](IDENTITY_VISION.md)
