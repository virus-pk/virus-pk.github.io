export const profile = {
  name: 'Tauqeer Ahmad',
  initials: 'TA',
  role: 'Technical Product & Project Manager',
  tagline:
    'I lead product and delivery for client apps in healthcare, fintech and SaaS. With two decades in IT behind me, I also use AI to help engineering teams check builds against requirements and turn what we find into clear, actionable tickets.',
  available: 'Open to new opportunities',
  about:
    "I've spent about twenty years in IT. I started as a developer writing HTML, CSS and JavaScript, then moved into leading products and delivery. Today I sit between business and engineering: I shape roadmaps, turn fuzzy requirements into clear plans, and keep teams moving from kickoff to launch. My technical background helps me ask the right questions, earn engineers' trust and spot risks early. I care about shipping work that solves real problems, and I still build things on the side to stay hands-on.",
  github: 'https://github.com/virus-pk',
  // Contact extras: each one shows on the page only once it's filled in.
  linkedin: 'https://www.linkedin.com/in/tauqeer-ahmad/',
  email: 'tauqeerahmad89@gmail.com',
  // Path under public/, e.g. '/Tauqeer-Ahmad-CV.pdf'. Leave empty to hide the download button.
  cv: '',
};

export const experience = [
  {
    role: 'Senior Product Manager',
    company: 'PureLogics LLC',
    period: 'Sep 2024 – Present',
    highlights: [
      'Own product vision and delivery for client products in regulated healthcare and other industries.',
      'Turn complex requirements into phased roadmaps and launch plans, working closely with engineering and stakeholders.',
      'Use AI-assisted reviews to check builds against agreed requirements. Client details are confidential.',
    ],
  },
  {
    role: 'Senior Product Manager',
    company: 'The Kalculators',
    period: 'May 2024 – Sep 2024',
    highlights: [
      'Set the FinTech product roadmap and OKRs, and cut time-to-market by 15% through tighter sprint planning.',
      'Supported the launch of Synkli, a tax app used by hundreds of thousands of Australians.',
    ],
  },
  {
    role: 'Product Manager',
    company: 'Techloyce',
    period: 'Dec 2019 – Apr 2024',
    highlights: [
      'Helped grow SubscriptionFlow, a recurring billing platform processing millions a month, through its Y Combinator (W22) funding.',
      'Integrated around 50 payment gateways, including Stripe, PayPal and GoCardless.',
      'Lead consultant for Odoo, Zoho and SugarCRM implementations.',
    ],
  },
  {
    role: 'Project Manager',
    company: 'Powersoft19',
    period: 'Mar 2018 – Dec 2019',
    highlights: [
      'Led the revamp of the FIFA 2022 Qatar website on Drupal 8.',
      'Delivered a thermal analysis desktop app for Smart Wires Inc.',
    ],
  },
  {
    role: 'Earlier roles',
    company: 'Technologist360 · APTECH · Astute Solutions',
    period: 'Dec 2012 – Feb 2018',
    highlights: [
      'Project Manager at Technologist360, Center Academic Head at APTECH Computer Education, and Quality Analyst at Astute Solutions.',
    ],
  },
];

export type Project = {
  title: string;
  context: string;
  stack: string;
  description: string;
  link?: string;
  linkLabel?: string;
  repo?: string;
  image?: string;
  /** Short word shown on the cover when there is no screenshot. */
  cover?: string;
  /** Cover accent hue (0-360) and illustration style when there is no screenshot. */
  hue?: number;
  mock?: 'dashboard' | 'mobile' | 'web';
};

// Product work from roles held. Client names are left out where the work is confidential.
export const caseStudies: Project[] = [
  {
    title: 'Regulated Healthcare Platform',
    cover: 'HealthTech',
    hue: 168,
    mock: 'dashboard',
    context: 'Senior Product Manager · 2024 to now',
    stack: 'Healthcare · Compliance · Security · AI validation',
    description:
      'Product ownership of a compliance-heavy healthcare platform from inception to launch, with security built in from the start and AI-assisted validation for submissions. Client details are confidential.',
  },
  {
    title: 'SubscriptionFlow',
    cover: 'SaaS Billing',
    hue: 252,
    mock: 'dashboard',
    context: 'Product Manager · Techloyce · 2019 to 2024',
    stack: 'SaaS billing · ~50 payment gateways · ERP & CRM',
    description:
      'Helped grow an automated recurring-billing platform used by hundreds of businesses processing millions each month, through its Y Combinator (W22) journey. Led integrations with around 50 payment gateways, including Stripe, PayPal and GoCardless.',
    link: 'https://www.subscriptionflow.com/',
    linkLabel: 'Visit site',
  },
  {
    title: 'Synkli',
    cover: 'FinTech',
    hue: 145,
    mock: 'mobile',
    context: 'Senior Product Manager · The Kalculators · 2024',
    stack: 'FinTech · Tax · Mobile & web',
    description:
      'Supported the launch of a tax-reduction app serving hundreds of thousands of Australian users at tax time. Ran roadmap and OKRs with the engineering team and cut time-to-market by 15% through tighter sprint planning.',
    link: 'https://synkli.com.au/',
    linkLabel: 'Visit site',
  },
  {
    title: 'FIFA World Cup Qatar 2022 Website',
    cover: 'Sports Media',
    hue: 350,
    mock: 'web',
    context: 'Project Manager · Powersoft19 · 2018 to 2019',
    stack: 'Drupal 8 · UI/UX revamp',
    description:
      'Led the complete revamp of the tournament website, improving UI/UX and scalability and moving content onto a Drupal 8 CMS for editorial control at scale.',
  },
];

// Things I build myself to stay hands-on.
export const sideProjects: Project[] = [
  {
    title: 'Installments Analyzer with AI',
    context: 'Side project · 2026',
    stack: 'Node.js · Express · OpenAI · Chart.js',
    description:
      'Paste any installment plan and get a tenor-by-tenor breakdown, a cost chart and a plain-language verdict on which option is the best value.',
    repo: 'https://github.com/virus-pk/Installments-Analyzer-with-AI',
    image: '/projects/installments-analyzer.webp',
  },
  {
    title: 'GemmaCodeGUI',
    context: 'Side project · 2026',
    stack: 'Ollama · Gemma 3 · SwiftUI · HTML/JS',
    description:
      'An offline AI coding assistant running Gemma 3 locally through Ollama, with a web UI, a native macOS app and a CLI. No dependencies to install. A sibling build runs Qwen.',
    repo: 'https://github.com/virus-pk/Gemma',
    image: '/projects/gemma-code-gui.webp',
  },
  {
    title: 'Admin Portal System',
    cover: 'RBAC',
    hue: 210,
    mock: 'dashboard',
    context: 'Side project · 2026',
    stack: 'FastAPI · PostgreSQL · React · Material-UI',
    description:
      'A full-stack admin portal with JWT authentication, user management and role-based access control with custom roles and permissions.',
    repo: 'https://github.com/virus-pk/admin-portal-system',
  },
];

export const metrics = [
  { value: '20', unit: 'yrs', label: 'in IT, from developer to product leader' },
  { value: '15', unit: '%', label: 'faster time-to-market through tighter sprint planning' },
  { value: '~50', unit: '', label: 'payment gateways integrated into one billing platform' },
  { value: '100k', unit: '+', label: 'Australians using a FinTech app I helped launch' },
];

export const services = [
  {
    title: 'UX for client apps',
    body: 'I map user journeys, shape flows and wireframes, and test them with real users before engineering commits. The goal is software people understand on first use.',
  },
  {
    title: 'Product strategy',
    body: 'Roadmaps, OKRs and priorities that tie user needs to business outcomes, with clear trade-offs everyone can see.',
  },
  {
    title: 'Delivery that lands',
    body: 'Agile teams, tight sprints and honest risk tracking, from kickoff to release and beyond.',
  },
  {
    title: 'AI-assisted delivery reviews',
    body: 'I review a build against its agreed acceptance criteria, with AI agents tracing only the code changes that matter. Every finding is checked by me before it reaches engineering as a prioritized ticket.',
  },
];

// How a review runs. The human reviewer owns the conclusion.
export const reviewSteps = [
  'Start from the acceptance criteria everyone agreed on',
  'Narrow the review to the branch changes for that item',
  'Leave unrelated merges out',
  'Verify each finding myself',
  'Hand engineering a prioritized list',
];

export const exampleReview =
  'Say a roadmap item promises that users can retry a failed submission. I scope the review to the React changes behind that item and have an agent trace the failure path. Then I check the behavior myself before writing the ticket: what happened, which acceptance criterion it affects, and how QA can confirm the fix.';

export const skillGroups = [
  {
    title: 'Product',
    items: ['Product strategy & roadmapping', 'UX & user journeys', 'Requirements & user stories', 'Stakeholder management'],
  },
  {
    title: 'Delivery',
    items: ['Program & project delivery', 'Agile & Scrum', 'Risk & release management', 'Team leadership', 'Jira & Confluence'],
  },
  {
    title: 'Technical',
    items: ['Technical architecture', 'HTML, CSS & JavaScript', 'Vue.js', 'PHP', 'Java SE', 'C, C++ & C#'],
  },
];

