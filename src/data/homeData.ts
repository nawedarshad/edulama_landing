export interface RoleWorkflow {
  id: string;
  role: string;
  tag: string;
  beforeTime: string;
  afterTime: string;
  speedup: string;
  stack: string[];
  promptInput: string;
  pipelineSteps: {
    step: string;
    tool: string;
    detail: string;
  }[];
  deliverableTitle: string;
  deliverableSummary: string;
  marketValue: string;
}

export interface BenchmarkStat {
  id: string;
  org: string;
  metric: string;
  summary: string;
  report: string;
  url: string;
}

export interface AppliedTrack {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tools: string[];
  outcome: string;
  modules: string[];
}

export interface LearningTier {
  tier: string;
  name: string;
  format: string;
  pricing: string;
  badge: string;
  summary: string;
  includes: string[];
  ctaLabel: string;
  href: string;
  featured: boolean;
}

export const ROLE_WORKFLOWS: RoleWorkflow[] = [
  {
    id: 'consultant',
    role: 'Independent Consultant',
    tag: 'CLIENT DELIVERY',
    beforeTime: '14 hrs / project',
    afterTime: '55 mins',
    speedup: '15x faster',
    stack: ['Claude', 'Perplexity', 'Gamma', 'Notion'],
    promptInput: 'Synthesize 3 competitor teardowns + GTM audit for a B2B SaaS client brief.',
    pipelineSteps: [
      {
        step: '01 · Deep Research',
        tool: 'Perplexity + Claude',
        detail: 'Extract pricing, positioning, and customer review gaps across 5 competitors.',
      },
      {
        step: '02 · Strategic Synthesis',
        tool: 'Claude Projects',
        detail: 'Structure findings into a 90-day acquisition & messaging roadmap.',
      },
      {
        step: '03 · Executive Packaging',
        tool: 'Gamma + Notion',
        detail: 'Generate a 16-slide client-ready deck and interactive action workspace.',
      },
    ],
    deliverableTitle: 'B2B Competitive Audit & GTM Deck',
    deliverableSummary: 'Ready for client walkthrough, scoped as a ₹25,000–₹60,000 / $500+ consulting sprint.',
    marketValue: 'High-demand freelance deliverable',
  },
  {
    id: 'ops',
    role: 'Product & Ops Lead',
    tag: 'NO-CODE AUTOMATION',
    beforeTime: '11 hrs / week',
    afterTime: 'Zero manual',
    speedup: 'Autonomous',
    stack: ['Make', 'Claude API', 'Slack', 'Airtable'],
    promptInput: 'Route inbound leads, qualify intent, draft personalized follow-ups, and sync CRM.',
    pipelineSteps: [
      {
        step: '01 · Trigger & Enrich',
        tool: 'Make Webhook',
        detail: 'Capture form or WhatsApp inquiry and enrich company context automatically.',
      },
      {
        step: '02 · AI Qualification',
        tool: 'Claude Router',
        detail: 'Score lead fit against ICP rules and draft a context-aware reply.',
      },
      {
        step: '03 · Human-in-the-Loop',
        tool: 'Slack + CRM',
        detail: 'Post 1-click approval card in Slack and log structured deal notes.',
      },
    ],
    deliverableTitle: 'End-to-End Lead & Ops Pipeline',
    deliverableSummary: 'Eliminates repetitive triage across sales, support, and weekly reporting.',
    marketValue: 'Core SME automation retainer',
  },
  {
    id: 'growth',
    role: 'Growth & Content',
    tag: 'CREATIVE SYSTEMS',
    beforeTime: '9 hrs / campaign',
    afterTime: '40 mins',
    speedup: '13x faster',
    stack: ['Claude', 'Canva AI', 'ChatGPT', 'Sheets'],
    promptInput: 'Turn one founder interview transcript into 12 multi-channel campaign assets.',
    pipelineSteps: [
      {
        step: '01 · Voice Extraction',
        tool: 'Claude Style Guide',
        detail: 'Lock brand tone, vocabulary, and banned clichés from past winning posts.',
      },
      {
        step: '02 · Multi-Format Drafts',
        tool: 'Structured Prompts',
        detail: 'Produce LinkedIn essays, short-form scripts, and email sequences in one pass.',
      },
      {
        step: '03 · Visual Variants',
        tool: 'Canva AI',
        detail: 'Batch-generate ad creatives and carousel layouts sized per channel.',
      },
    ],
    deliverableTitle: 'Full-Funnel Campaign Engine',
    deliverableSummary: 'Consistent brand voice across channels without agency overhead.',
    marketValue: 'Monthly content retainer',
  },
  {
    id: 'founder',
    role: 'Founder / SMB',
    tag: 'BUSINESS LEVERAGE',
    beforeTime: '16 hrs / week',
    afterTime: '1.5 hrs',
    speedup: '10x leverage',
    stack: ['ChatGPT', 'Make', 'Gamma', 'NotebookLM'],
    promptInput: 'Automate vendor comparisons, weekly KPI digests, and client proposal generation.',
    pipelineSteps: [
      {
        step: '01 · Knowledge Base',
        tool: 'NotebookLM / Claude',
        detail: 'Index SOPs, past proposals, and pricing sheets into a private workspace.',
      },
      {
        step: '02 · Proposal Drafting',
        tool: 'Gamma + Templates',
        detail: 'Turn a 10-minute discovery call transcript into a tailored proposal.',
      },
      {
        step: '03 · Ops Digest',
        tool: 'Make + Sheets',
        detail: 'Compile weekly cashflow, pipeline, and support metrics every Monday 8 AM.',
      },
    ],
    deliverableTitle: 'AI-Native Operating System',
    deliverableSummary: 'Run a leaner, faster team with documented workflows anyone can operate.',
    marketValue: 'Immediate operational margin',
  },
];

export const INSTITUTIONAL_BENCHMARKS: BenchmarkStat[] = [
  {
    id: 'wef',
    org: 'World Economic Forum',
    metric: '170M',
    summary: 'New roles projected globally by 2030 alongside 92M displaced—rewarding AI fluency.',
    report: 'Future of Jobs Report 2025',
    url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025?cid=482',
  },
  {
    id: 'ilo',
    org: 'International Labour Organization',
    metric: '1 in 4',
    summary: 'Workers globally operate in roles with direct Generative AI transformation exposure.',
    report: 'GenAI & Jobs: 2025 Update',
    url: 'https://www.ilo.org/sites/default/files/2025-05/Research%20brief_FINAL_15May2025_21.05.25_1.pdf#page=1',
  },
  {
    id: 'niti',
    org: 'NITI Aayog · India',
    metric: '4M+',
    summary: 'Projected new roles in India’s tech and AI-enabled services sector over five years.',
    report: 'AI Economy Roadmap 2025',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2177440&lang=1&reg=1',
  },
  {
    id: 'imf',
    org: 'International Monetary Fund',
    metric: '40%',
    summary: 'Of global employment is exposed to AI—amplifying professionals who master the tools.',
    report: 'IMF Global Economy Analysis',
    url: 'https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity.',
  },
];

export const APPLIED_TRACKS: AppliedTrack[] = [
  {
    id: 'automation',
    code: 'TRACK 01',
    title: 'Autonomous Workflows & No-Code Ops',
    subtitle: 'Connect apps, APIs, and LLMs into reliable production pipelines without writing code.',
    tools: ['Make', 'Zapier', 'Webhooks', 'Airtable'],
    outcome: 'Build & deploy a live lead-routing and follow-up automation from scratch.',
    modules: [
      'Event-driven triggers, JSON payloads & conditional routing',
      'Human-in-the-loop approval flows in Slack & WhatsApp',
      'Error handling, rate limits & cost control for client systems',
    ],
  },
  {
    id: 'intelligence',
    code: 'TRACK 02',
    title: 'Applied Intelligence & Deep Synthesis',
    subtitle: 'Move past one-line chat prompts to structured reasoning, research, and brand systems.',
    tools: ['Claude', 'ChatGPT', 'Perplexity', 'NotebookLM'],
    outcome: 'Turn messy raw documents into executive-grade audits and strategy briefs.',
    modules: [
      'System prompts, XML structuring & few-shot calibration',
      'Source-grounded competitive research with zero hallucinations',
      'Reusable prompt libraries tailored to your domain',
    ],
  },
  {
    id: 'creative',
    code: 'TRACK 03',
    title: 'Executive Decks & Creative Systems',
    subtitle: 'Compress days of presentation design, copywriting, and ad production into under an hour.',
    tools: ['Gamma', 'Canva AI', 'Figma', 'Claude'],
    outcome: 'Ship a complete client pitch deck, landing copy, and visual kit live.',
    modules: [
      'Narrative structuring for high-converting sales & investor decks',
      'Consistent brand-voice content pipelines for creators & D2C',
      'Rapid visual iteration & creative QA checklists',
    ],
  },
  {
    id: 'commercial',
    code: 'TRACK 04',
    title: 'Service Packaging & Client Delivery',
    subtitle: 'Translate technical AI capability into clear scopes, retainers, and measurable ROI.',
    tools: ['Notion', 'Loom', 'LinkedIn', 'Proposals'],
    outcome: 'Package a repeatable service offer with transparent pricing and proof-of-work.',
    modules: [
      'Scoping fixed-fee sprints vs. monthly automation retainers',
      'Building a lean proof-of-work portfolio without fake case studies',
      'Ethical outreach & discovery-call diagnostic frameworks',
    ],
  },
];

export const LEARNING_TIERS: LearningTier[] = [
  {
    tier: '01 · ENTRY LAB',
    name: 'Live Foundations Workshop',
    format: '90-Minute Live Interactive Session',
    pricing: '₹9 + GST',
    badge: 'OPEN FOR REGISTRATION',
    summary:
      'Experience EduLama’s live execution model firsthand. Watch a complete client deliverable built end-to-end and leave with a clear learning roadmap.',
    includes: [
      '25-minute live client deliverable build on screen',
      'Claude, Make & Gamma workflow starter pack',
      'Freelance service packaging & outreach checklist',
      'Verifiable EduLama participation certificate',
    ],
    ctaLabel: 'Reserve Live Lab Seat',
    href: '/bsiai',
    featured: true,
  },
  {
    tier: '02 · APPLIED TRACK',
    name: 'AI Workflow & Automation Mastery',
    format: '4-Week Guided Execution',
    pricing: 'Introduced in Live Lab',
    badge: 'PRACTITIONER LEVEL',
    summary:
      'Deep-dive implementation across prompt architecture, no-code automations, and multi-tool business systems for working professionals.',
    includes: [
      '12+ production-ready workflow blueprints',
      'Structured prompt engineering & QA playbooks',
      'Weekly live office hours & teardown reviews',
      'Lifetime access to updated tool modules',
    ],
    ctaLabel: 'Start via Live Lab',
    href: '/bsiai',
    featured: false,
  },
  {
    tier: '03 · FELLOWSHIP',
    name: 'Builder & Freelance Accelerator',
    format: 'Multi-Week Cohort',
    pricing: 'Application / Cohort',
    badge: 'PORTFOLIO COHORT',
    summary:
      'For independent operators building a serious consulting or AI-service practice with peer reviews, live pitch critiques, and real client systems.',
    includes: [
      '3 graded portfolio projects with mentor feedback',
      'Client proposal, pricing & retainer architecture',
      'Direct peer community & accountability pods',
      'Transparent syllabus—zero hype or income guarantees',
    ],
    ctaLabel: 'Preview in Live Lab',
    href: '/bsiai',
    featured: false,
  },
];

export const HOME_FAQS = [
  {
    q: 'What makes EduLama different from typical AI webinar funnels?',
    a: 'Most AI workshops sell overnight riches with slide decks and fabricated earnings screenshots. EduLama is built as an applied AI school: every session centers on live, end-to-end execution, real tool stacks, and honest market expectations.',
  },
  {
    q: 'Do I need a coding or engineering background?',
    a: 'No. Our curriculum is engineered for non-technical operators—product managers, marketers, consultants, students, and business owners—using modern no-code platforms like Claude, Make, Gamma, and Notion.',
  },
  {
    q: 'Where should a first-time learner begin?',
    a: 'Start with the 90-minute Live Foundations Workshop (₹9 + applicable GST). It lets you evaluate our teaching quality live, see a real client deliverable built on screen, and decide your next step with zero pressure.',
  },
  {
    q: 'Does EduLama guarantee jobs or freelance income?',
    a: 'Never. No credible educational institution can guarantee income. Your outcomes depend on execution quality, consistency, and market demand. We provide the workflows, frameworks, and honest feedback.',
  },
];
