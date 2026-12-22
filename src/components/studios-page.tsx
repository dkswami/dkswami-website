import Image from "next/image";
import { person } from "@/content/site";
import { studios } from "@/content/studios";

function Frame({ tone }: { tone: "dusk" | "desk" | "window" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 90" className={`sd-frame sd-frame--${tone}`}>
      <rect width="160" height="90" fill="var(--frame-base)" />
      {tone === "dusk" ? <>
        <circle cx="112" cy="31" r="13" fill="var(--frame-light)" />
        <path d="M0 64 30 42 59 62 88 46 118 63 160 51V90H0Z" fill="var(--frame-mid)" />
        <path d="M0 75 37 65 79 75 124 62 160 71V90H0Z" fill="#211912" />
      </> : tone === "desk" ? <>
        <path d="M88 17h31l11 18H77z" fill="var(--frame-light)" />
        <path d="M103 33v37m-18 0h38" fill="none" stroke="var(--frame-mid)" strokeWidth="3" />
        <path d="M0 67h160v23H0z" fill="var(--frame-mid)" />
        <path d="m30 69 34-7 20 8-40 10z" fill="#b38c61" />
      </> : <>
        <rect x="50" y="13" width="60" height="59" fill="var(--frame-mid)" />
        <path d="M55 18h50v49H55Z" fill="var(--frame-light)" />
        <path d="M80 18v49m-25-24h50" stroke="var(--frame-base)" strokeWidth="3" />
        <path d="M0 75h160v15H0z" fill="#241b15" />
      </>}
    </svg>
  );
}

function SectionIntro({ number, label, title, children }: { number: string; label: string; title: string; children?: React.ReactNode }) {
  return <div className="sd-intro">
    <p className="sd-eyebrow"><span>{number}</span> / {label}</p>
    <h2>{title}</h2>
    {children && <p className="sd-text">{children}</p>}
  </div>;
}

function StoryBoard() {
  return <figure className="sd-board" aria-labelledby="board-label">
    <figcaption className="sd-panel-head" id="board-label">
      <span><span className="sd-dot" /> Story workspace</span><span className="sd-tag">Interface concept</span>
    </figcaption>
    <div className="sd-board-body">
      <div>
        <p className="sd-small">01 / Footage library</p>
        <ul className="sd-clips" aria-label="Example footage library">
          {studios.clips.map((clip) => <li key={clip.id}>
            <Frame tone={clip.tone} /><div><span className="sd-id">{clip.id}</span><strong>{clip.name}</strong><span className="sd-clip-meta">{clip.duration} · {clip.kind}</span></div>
          </li>)}
        </ul>
      </div>
      <div>
        <p className="sd-small">02 / Master excerpt</p>
        <ol className="sd-sequence" aria-label="Example story sections">
          {studios.sections.map((section) => <li key={section.id}>
            <span className="sd-num">{section.id}</span>
            <div><strong>{section.name}</strong><span className="sd-clip-meta">From {section.clip}</span></div>
            {section.id === "02" && <span className="sd-marker">In review</span>}
          </li>)}
        </ol>
      </div>
    </div>
    <p className="sd-board-foot">{studios.concept} · Fictional clips and timecodes</p>
  </figure>;
}

function Revision() {
  return <div className="sd-revision">
    <div className="sd-panel-head"><span>Section 02 / The turning point</span><span className="sd-tag">Proposed edit</span></div>
    <div className="sd-revision-body">
      <ol className="sd-rev-rail" aria-label="Example approval state">
        <li><span>01</span> Approved · r1</li><li className="sd-selected"><span>02</span> Review · r2</li><li><span>03</span> Approved · r1</li>
      </ol>
      <div className="sd-compare">
        <div><p className="sd-small">Before / Approved r1</p><p>A02 · The first full edit</p><p className="sd-time">Source time 01:18–02:05</p></div>
        <div><p className="sd-small">After / Proposed r2</p><p>A02 · Tighter opening</p><p className="sd-time">Source time 01:25–02:12</p></div>
      </div>
      <p className="sd-preserve">Sections 01 and 03 stay approved.</p>
    </div>
    <p className="sd-board-foot">{studios.concept} · No output was produced</p>
  </div>;
}

export function StudiosPage() {
  return <main id="main" tabIndex={-1} className="sd-site flex-1">
    <section id="top" className="sd-hero sd-wrap" aria-labelledby="hero-title">
      <div className="sd-hero-copy">
        <p className="sd-eyebrow"><span className="sd-dot" /> {studios.label}</p>
        <h1 id="hero-title"><span>Turn raw footage</span> into a <em>compelling story.</em></h1>
        <p className="sd-lead">{studios.description}</p>
        <div className="sd-actions">
          <a className="sd-button sd-button--fill" href="#venture">Explore the workflow <span aria-hidden="true">↓</span></a>
          <a className="sd-button sd-button--outline" href="#approach">See a revision example</a>
        </div>
      </div>
      <figure className="sd-hero-scene">
        <picture>
          <source media="(max-width: 767px)" srcSet="/studio/studio-wide-800.webp" />
          <Image src="/studio/studio-wide-1600.webp" alt="" width={1600} height={900} loading="eager" fetchPriority="high" />
        </picture>
        <figcaption>01 / The edit bay <span>Original 3D artwork</span></figcaption>
      </figure>
    </section>

    <section id="venture" className="sd-section" aria-labelledby="workflow-title">
      <div className="sd-wrap">
        <div className="sd-workflow-intro">
          <div><p className="sd-eyebrow"><span>01</span> / The workflow</p><h2 id="workflow-title">Before the cut, find the story.</h2></div>
          <p className="sd-text">Raw footage leaves a creator with scattered takes, hard-to-find moments, and editorial decisions spread across tools. We’re designing a workspace that connects source clips and transcripts to an editable story. The creator decides what stays, what changes, and when the master is ready.</p>
        </div>
        <p className="sd-intended sd-small">Intended workflow</p>
        <ol className="sd-stages" aria-label="Intended workflow">
          {studios.stages.map(([name, copy], index) => <li key={name}><span className="sd-id" aria-hidden="true">0{index + 1}</span><h3>{name}</h3><p>{copy}</p></li>)}
        </ol>
        <div className="sd-workbench">
          <StoryBoard />
          <figure className="sd-cutaway">
            <Image src="/studio/studio-detail.webp" width={960} height={640} alt="" />
            <figcaption>02 / From capture to cut <span>Original 3D artwork</span></figcaption>
          </figure>
        </div>
        <div className="sd-timeline" aria-label="Illustrative source-to-cut map" role="group">
          <div className="sd-panel-head"><span>Source-to-cut map · master excerpt</span><span className="sd-tag">Illustrative</span></div>
          <ol>{studios.sections.map((s) => <li key={s.id}><span className="sd-id">{s.id}</span><strong>{s.name}</strong><span><b>Source time</b> {s.clip} / {s.source}</span><span><b>Cut time</b> {s.cut}</span></li>)}</ol>
        </div>
      </div>
    </section>

    <section id="approach" className="sd-section sd-revision-section" aria-label="Section-level revision">
      <div className="sd-wrap sd-two">
        <SectionIntro number="02" label="Section-level control" title="Change the take, not the approvals.">A better take shouldn’t reopen the whole edit. The proposal is a section-level revision history: compare two source ranges, approve the change, and leave unrelated approvals intact.</SectionIntro>
        <Revision />
      </div>
    </section>

    <section id="work" className="sd-section" aria-label="Product roadmap">
      <div className="sd-wrap">
        <SectionIntro number="03" label="The roadmap" title="One master. More ways to tell it.">Start with a coherent long-form edit. Short-form derivatives come next, tied to the approved story rather than selected as isolated clips.</SectionIntro>
        <div className="sd-roadmap">
          <div><p className="sd-small">First milestone · Planned</p><h3>The story master</h3><p>Ingest a footage batch, organize an editable story, review a section change, and test a cut with captions and a source record.</p></div>
          <div><p className="sd-small">Next milestone · Planned</p><h3>Source-linked derivatives</h3><p>Derive a short, teaser, or alternate edit from a specific approved master. Give it its own review so the original stays intact.</p></div>
        </div>
        <figure className="sd-derivative-art">
          <Image src="/studio/studio-contact.webp" width={960} height={640} alt="" />
          <figcaption><p className="sd-eyebrow">03 / From master to alternate cuts</p><p>One approved story would anchor a short, a teaser or another edit. Each version would keep its source links and go through its own review.</p><span>Original 3D artwork</span></figcaption>
        </figure>
        <p className="sd-disclosure"><span className="sd-dot" /> <span><strong>Under development.</strong> The editor is not publicly available. These concepts illustrate the intended workflow; they do not show working editing or export features.</span></p>
      </div>
    </section>

    <section id="founder" className="sd-section" aria-label="Founder">
      <div className="sd-wrap sd-two sd-founder">
        <SectionIntro number="04" label="The founder" title="Built around a creator’s problem." />
        <div><p className="sd-text">I’m DK Swami, an engineer and founder. Recording my own vlogs made the bottleneck clear: finding the useful moments and shaping them into a coherent edit takes more work than capturing them. That is the problem behind DK Swami Studios.</p>
          <ul className="sd-profiles" aria-label="Founder profiles">{Object.entries(person.profiles).map(([name, url]) => url && <li key={name}><a href={url}>{name === "linkedin" ? "LinkedIn" : name === "youtube" ? "YouTube" : name === "instagram" ? "Instagram" : name} <span aria-hidden="true">↗</span></a></li>)}</ul>
        </div>
      </div>
    </section>
    <section id="contact" className="sd-section sd-contact" aria-label="Contact">
      <div className="sd-wrap sd-two">
        <SectionIntro number="05" label="Contact" title="What slows down your edit?">If you make vlogs or documentary-style videos, I’d like to hear how you turn your footage into a story.</SectionIntro>
        {studios.contact && <a href={studios.contact} className="sd-button sd-button--fill">Contact DK on LinkedIn <span aria-hidden="true">↗</span></a>}
      </div>
    </section>
  </main>;
}
