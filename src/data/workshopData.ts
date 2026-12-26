export type HeadlineVariantId = 'C' | 'A' | 'B';

export interface HeadlineVariant {
  id: HeadlineVariantId;
  label: string;
  headline: string;
  highlight: string;
  subheadline: string;
}

export interface ToolCovered {
  id: string;
  name: string;
  desc: string;
}

export interface ResearchReport {
  id: string;
  org: string;
  tag: string;
  figure: string;
  headline: string;
  context: string;
  reportName: string;
  url: string;
  linkLabel: string;
}

export interface OpportunityPillar {
  id: string;
  title: string;
  description: string;
}

export interface WorkshopToolkitItem {
  title: string;
  desc: string;
}

export interface CurriculumPart {
  part: string;
  duration: string;
  title: string;
  highlight: boolean;
  points: string[];
}

export interface AudienceGroup {
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const HEADLINE_VARIANTS: Record<HeadlineVariantId, HeadlineVariant> = {
  C: {
    id: 'C',
    label: 'Version C · Combined (Default)',
    headline: 'AI Is Changing Work.',
    highlight: 'Learn How to Turn It Into an Opportunity.',
    subheadline:
      'Build practical skills, explore freelancing and learn how to create additional income opportunities alongside your existing career.',
  },
  A: {
    id: 'A',
    label: 'Version A · Career Anxiety',
    headline: 'Will Your Skills Still Be Valuable',
    highlight: 'in the Age of AI?',
    subheadline:
      'Understand the changing job market and discover how to adapt with practical AI workflows before your role shifts.',
  },
  B: {
    id: 'B',
    label: 'Version B · Income Opportunity',
    headline: 'Want to Build a Side Income',
    highlight: 'Using AI?',
    subheadline:
      'Discover practical AI tools, freelancing opportunities and marketable skills you can develop without becoming a programmer.',
  },
};

export const DISCOVER_POINTS: string[] = [
  'How AI can help you develop marketable skills.',
  'Freelancing services you can explore.',
  'How to build projects using AI tools.',
  'How to find potential clients.',
  'How to combine AI with your existing profession.',
];

export const TOOLS_COVERED: ToolCovered[] = [
  {
    id: 'content',
    name: 'Freelance AI Content & Copywriting',
    desc: 'Sell ad copy, reels scripts, SEO blogs & newsletters to brands and creators 5x faster.',
  },
  {
    id: 'automation',
    name: 'No-Code AI Automation Gigs',
    desc: 'Build WhatsApp/email follow-ups & lead workflows that small businesses pay monthly retainers for.',
  },
  {
    id: 'leads',
    name: 'Client Lead Gen & Outreach',
    desc: 'Sell AI-researched prospect lists, personalized cold emails & LinkedIn growth to founders.',
  },
  {
    id: 'decks',
    name: 'Paid Pitch Decks & Proposals',
    desc: 'Create client-ready sales & investor presentations in minutes—a high-demand freelance gig.',
  },
  {
    id: 'reports',
    name: 'AI Visuals & Ad Creatives',
    desc: 'Deliver social media creatives, product visuals & ad variations for D2C brands and agencies.',
  },
  {
    id: 'monetize',
    name: 'Getting Your First Paying Client',
    desc: 'Use our outreach scripts, portfolio template & freelance pricing guide to land real projects.',
  },
];

export const RESEARCH_REPORTS: ResearchReport[] = [
  {
    id: '01',
    org: 'World Economic Forum',
    tag: 'Job disruption',
    figure: '92 million',
    headline: 'Jobs projected to be displaced by 2030',
    context:
      'The same report projects 170 million new jobs, resulting in a net increase of 78 million. The point is that the workforce is changing, not that all jobs are disappearing.',
    reportName: 'Future of Jobs Report 2025',
    url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025?cid=482',
    linkLabel: 'Read the World Economic Forum report',
  },
  {
    id: '02',
    org: 'International Labour Organization',
    tag: 'AI exposure',
    figure: '1 in 4',
    headline: 'Workers globally are in occupations with some GenAI exposure',
    context:
      'The ILO says most jobs are more likely to be transformed than made redundant because human input remains necessary.',
    reportName: 'Generative AI and Jobs: A 2025 Update',
    url: 'https://www.ilo.org/sites/default/files/2025-05/Research%20brief_FINAL_15May2025_21.05.25_1.pdf#page=1',
    linkLabel: 'Read the ILO research brief',
  },
  {
    id: '03',
    org: 'NITI Aayog, India',
    tag: 'Indian workforce',
    figure: '4 million',
    headline: "Potential new jobs in India's tech services sector over five years",
    context:
      "NITI Aayog's roadmap also discusses significant job displacement risks by 2031.",
    reportName: 'Roadmap for Job Creation in the AI Economy, October 2025',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2177440&lang=1&reg=1',
    linkLabel: 'Read the NITI Aayog announcement',
  },
  {
    id: '04',
    org: 'International Monetary Fund',
    tag: 'Global impact',
    figure: '40%',
    headline: 'Of global employment is exposed to AI-driven changes, according to IMF analysis',
    context:
      'Exposure does not mean replacement. It includes jobs that could be enhanced or transformed by AI.',
    reportName: 'IMF analysis on AI and the global economy (Jan 2024)',
    url: 'https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity.',
    linkLabel: 'Read the IMF analysis',
  },
];

export const OPPORTUNITY_PILLARS: OpportunityPillar[] = [
  {
    id: 'content',
    title: 'AI Content Services',
    description: 'Content, scripts, copywriting and research for brands, creators and agencies.',
  },
  {
    id: 'automation',
    title: 'AI Automation',
    description: 'Business workflows and repetitive tasks that save teams hours every week.',
  },
  {
    id: 'design',
    title: 'AI Design Services',
    description: 'Visuals, presentations and creative work delivered faster with modern AI tools.',
  },
  {
    id: 'support',
    title: 'AI Business Support',
    description: 'Lead research, reporting and operations for growing small businesses.',
  },
];

export const WORKSHOP_TOOLKIT: WorkshopToolkitItem[] = [
  {
    title: 'Live Deliverable Blueprint',
    desc: 'Step-by-step workflow of the exact client deliverable built live in Part 3.',
  },
  {
    title: 'Prompt & Workflow Starter Pack',
    desc: 'Reusable prompt templates for content, research, and automation setup.',
  },
  {
    title: 'Service Packaging Checklist',
    desc: 'How to structure scope, pricing, and a lean portfolio for your first clients.',
  },
  {
    title: 'Participation Certificate',
    desc: 'Verifiable EduLama workshop completion certificate for your LinkedIn profile.',
  },
];

export const CURRICULUM_PARTS: CurriculumPart[] = [
  {
    part: 'Part 1',
    duration: '15 min',
    title: 'The AI reality',
    highlight: false,
    points: [
      'What AI is changing in employment.',
      'Which skills are becoming more valuable.',
      'Why learning AI tools matters right now.',
    ],
  },
  {
    part: 'Part 2',
    duration: '20 min',
    title: 'AI income opportunities',
    highlight: false,
    points: [
      'Freelancing services you can offer.',
      'AI automation for everyday business bottlenecks.',
      'Content, creative services and business solutions.',
    ],
  },
  {
    part: 'Part 3',
    duration: '25 min',
    title: 'Live practical demonstration',
    highlight: true,
    points: [
      'Build an actual AI-assisted deliverable live on screen.',
      'Demonstrate a real, repeatable workflow end-to-end.',
      'Show how a service could be packaged for a client.',
    ],
  },
  {
    part: 'Part 4',
    duration: '15 min',
    title: 'Getting your first client',
    highlight: false,
    points: [
      'Finding potential customers without cold-spamming.',
      'Creating a lean proof-of-work portfolio.',
      'Pricing and pitching services realistically.',
    ],
  },
  {
    part: 'Part 5',
    duration: '15 min',
    title: 'Learning roadmap',
    highlight: false,
    points: [
      'What to learn next based on your background.',
      'How to practise consistently alongside a job or studies.',
      'How to build a portfolio and develop marketable skills.',
    ],
  },
];

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    title: 'Students',
    desc: 'Build job-ready AI skills and freelance projects before graduation.',
  },
  {
    title: 'Working Professionals',
    desc: 'Stay ahead in your current role and create a practical side-income skillset.',
  },
  {
    title: 'Freelancers',
    desc: 'Deliver higher-value client work faster and expand your service offerings.',
  },
  {
    title: 'Business Owners',
    desc: 'Automate repetitive operations, reporting, content and lead research.',
  },
  {
    title: 'Beginners',
    desc: 'No coding or AI engineering background required—just willingness to learn.',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'Do I need coding or technical experience to attend?',
    a: 'No. You do not need to be a programmer, data scientist, or AI engineer to benefit from AI. The workshop focuses on practical tools, workflows, and service packaging that beginners and non-technical professionals can apply.',
  },
  {
    q: 'Will this workshop guarantee that I will earn money?',
    a: 'No honest educator can guarantee income. We do not promise that every participant will earn money from these services. Finding clients, quality of execution, consistency, and market demand determine whether someone earns. Our goal is to teach you practical skills and real workflows.',
  },
  {
    q: 'What is included in the ₹9 + applicable GST registration fee?',
    a: 'Your one-time registration covers full access to the 90-minute live AI Side Income Masterclass, the 25-minute live practical deliverable demonstration, the starter prompt & workflow pack, and your participation certificate.',
  },
  {
    q: 'How is payment security handled?',
    a: 'In production, payments are processed through verified Indian payment gateways (Razorpay / Cashfree) with server-side signature & webhook verification, and GST-compliant invoicing. The checkout modal on this page is an illustrative design preview—no actual payment or verification is charged here.',
  },
  {
    q: 'What is the refund policy and how can I contact EduLama?',
    a: 'If a live session is rescheduled or you face a verified technical issue joining the workshop, you are eligible for a full refund or free transfer to the next batch. For support, email contact@edulama.com.',
  },
];
