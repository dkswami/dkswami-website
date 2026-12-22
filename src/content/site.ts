/**
 * Single source of truth for every piece of copy, link and fact on dkswami.in.
 * Correct facts here; components only render what is set.
 *
 * ACCURACY RULES
 * - Strings in this file must be verified facts or clearly framed intentions.
 * - Anything unverified is `null`. A null value is NOT rendered: no dead links,
 *   no '#', no placeholder text.
 * - Status meanings:
 *     'Now'         happening today
 *     'In progress' active, but not finished or published
 *     'Planned'     decided, not started
 *     'Long-term'   a direction with no deliverable yet
 * - Never add customers, clients, metrics, logos, testimonials, awards,
 *   follower counts, partners, device counts, GSTIN or political material.
 * - The venture is described as in development, not launched. Do not describe
 *   it as a platform, a company, or a product that exists.
 */

export type Status = 'Now' | 'In progress' | 'Planned' | 'Long-term';

export const site = {
  name: 'DK Swami Studios',
  url: 'https://dkswami.in',
  locale: 'en_IN',
  /** ISO date of the last content review. Used for sitemap lastModified. */
  lastReviewed: '2026-12-22',
  title: 'DK Swami Studios | Video Storytelling for Creators',
  description:
    'DK Swami Studios is building a story-first video production workspace for creators, from raw footage to an editable long-form master and source-linked shorter cuts.',
} as const;

export const person = {
  name: 'DK Swami',
  /** TODO(coordinator): city or region, only if the founder confirms it may be shown. */
  location: null as string | null,
  /**
   * TODO: set the founder's dkswami.in address only after DK Swami confirms
   * the mailbox exists and may be published. While null, the contact section
   * shows a neutral pending line instead of an address.
   */
  email: null as string | null,
  /**
   * TODO: a verified portrait placed in /public. Rendered in the Founder section
   * and used as the Person JSON-LD image only when set.
   */
  portrait: null as null | { src: string; alt: string; width: number; height: number },
  /**
   * Only verified profile URLs. Every non-null value is rendered as a link and
   * added to JSON-LD sameAs. Verified 2026-12-16: LinkedIn is linked from the
   * live scitechindustries.com/team page; YouTube channel title 'D K Swami';
   * Instagram profile title 'DK Swami | Actor x IIoT Founder (@iamdkswami)'.
   */
  profiles: {
    linkedin: 'https://www.linkedin.com/in/dkswami/' as string | null,
    github: null as string | null,
    youtube: 'https://www.youtube.com/@iamdkswami' as string | null,
    instagram: 'https://www.instagram.com/iamdkswami/' as string | null,
    x: null as string | null,
  },
};

export const company = {
  name: 'SciTech Industries',
  legalName: 'Kagaku Technology Pvt Ltd',
  country: 'India',
  /** Verified live 2026-12-16. */
  url: 'https://www.scitechindustries.com' as string | null,
};

export const nav = [
  { label: 'Workflow', href: '#venture' },
  { label: 'Revision', href: '#approach' },
  { label: 'Roadmap', href: '#work' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
] as const;

export const hero = {
  eyebrow: 'Engineer · Founder · Aspiring actor',
  headline: ['Build the system.', 'Tell the story.'],
  intro:
    'I build industrial IoT, automation and factory software at SciTech Industries. I am also developing an AI-powered video-production venture, and a direction in acting and on-camera storytelling.',
  status: 'Venture status: in development. Not yet launched.',
  primaryCta: { label: 'See the venture', href: '#venture' },
  secondaryCta: { label: 'About the founder', href: '#founder' },
};

export const venture = {
  eyebrow: 'Venture',
  title: 'An AI video-production venture, in development',
  problem: {
    heading: 'The problem I am exploring',
    body:
      'I have about a year of recorded vlogs that are not yet published. Turning raw footage into a finished video takes editing time, and that gap is the problem this venture starts from.',
  },
  workflow: {
    heading: 'The intended workflow',
    note: 'A design goal, not a shipped product.',
    stages: [
      {
        name: 'Capture',
        body: 'Record on-camera material with a repeatable setup, so every later step starts from clean inputs.',
      },
      {
        name: 'Organise',
        body: 'Log takes, transcribe speech and tag material so it can be searched.',
      },
      {
        name: 'Assemble',
        body: 'Use AI-assisted tools to propose rough cuts. A person decides what stays.',
      },
      {
        name: 'Finish',
        body: 'Edit, grade and prepare for publishing. Final creative decisions stay human.',
      },
    ],
  },
  offering: {
    heading: 'What I intend to offer first',
    body:
      'This is still undecided. Two options are open: a finishing service that uses AI-assisted tools, or a software product. No model has been chosen yet.',
  },
  status: {
    heading: 'Where things stand',
    columns: [
      {
        label: 'Exists today',
        items: [
          'About a year of recorded vlog footage, not yet published',
          'Engineering and product-building experience from SciTech Industries',
        ],
      },
      {
        label: 'In development',
        items: [
          'Defining the venture: the problem, the workflow and the first offering',
        ],
      },
      {
        label: 'Planned',
        items: [
          'Choosing the first offering: service or software',
          'Testing AI-assisted editing on the vlog archive',
          'Publishing the first edited vlogs',
          'A showreel of on-camera work',
        ],
      },
    ],
  },
};

export const founder = {
  eyebrow: 'Founder',
  title: 'Engineer first. Storyteller next.',
  paragraphs: [
    'I am an engineer and the founder of SciTech Industries, operated by Kagaku Technology Pvt Ltd, India. The work covers industrial IoT, industrial automation, edge devices and manufacturing-operations software for factories.',
    'I approach creative production the way I approach a plant floor: map the workflow, find where time goes, and automate what repeats.',
  ],
  acting: {
    heading: 'Acting and storytelling',
    body:
      'Acting is a direction I am developing alongside the engineering work. For now, my on-camera material is my own: about a year of recorded vlogs, not yet published.',
  },
  facts: [
    { label: 'Role', value: 'Engineer and founder' },
    { label: 'Company', value: 'SciTech Industries' },
    { label: 'Focus', value: 'Industrial IoT, automation, edge devices, manufacturing-operations software' },
    { label: 'Acting', value: 'A developing direction' },
  ],
};

export const approach = {
  eyebrow: 'Approach',
  title: 'Four disciplines, one approach.',
  items: [
    {
      name: 'Technology',
      body: 'Use AI where it removes repetitive work. Keep every tool answerable to the outcome.',
    },
    {
      name: 'Filmmaking',
      body: 'Shoot with intent. Clean material makes every later step easier.',
    },
    {
      name: 'Storytelling',
      body: 'Start with the person on camera and what they actually want to say.',
    },
    {
      name: 'Execution',
      body: 'Build small, check the result, then expand. Publish when the work is finished.',
    },
  ],
};

export const work = {
  eyebrow: 'Work',
  title: 'Work and experiments',
  note: 'None of these is a client project or a published production.',
  items: [
    {
      title: 'SciTech Industries',
      detail: 'Industrial IoT, automation and manufacturing-operations software for factories.',
      status: 'Now' as Status,
    },
    {
      title: 'Vlog archive',
      detail: 'About one year of recorded vlogs. Publication is planned.',
      status: 'Planned' as Status,
    },
    {
      title: 'AI video workflow experiments',
      detail: 'Testing the workflow stages above on my own footage.',
      status: 'Planned' as Status,
    },
    {
      title: 'Showreel of on-camera work',
      detail: 'Planned once there is enough finished material to show.',
      status: 'Planned' as Status,
    },
    {
      title: 'Acting and on-camera storytelling',
      detail: 'A developing direction, starting with the vlogs.',
      status: 'Long-term' as Status,
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Get in touch',
  intro: 'For engineering, venture and acting enquiries, LinkedIn is the best way to reach me today.',
  pending: 'Direct contact details will be published here once confirmed.',
};

export const footer = {
  line: '© DK Swami',
  backToTop: 'Back to top',
};
