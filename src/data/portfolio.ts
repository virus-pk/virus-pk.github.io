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
  /** Path of this project's case study page, e.g. '/work/synkli/'. */
  page?: string;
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
    page: '/work/subscriptionflow/',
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
    page: '/work/synkli/',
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


// Services page (/services/).
export const servicesIntro = {
  lead: 'I help founders of small payments, billing and finance startups who do not have a product manager yet.',
  body: 'In one 90-minute session we settle one product decision. You get a one-page plan within two working days.',
};

export const fit = [
  'You run a payments, billing or finance startup of 2 to 12 people.',
  'You do not have a product manager yet.',
  'There is more to build than the team can ship, and a wrong pick costs weeks.',
];

export const offer = {
  title: 'Product session',
  summary: 'One working session on one product decision. You choose the question before we meet, and you leave with a plan your team can follow.',
  facts: [
    ['Length', '90 minutes'],
    ['Price', 'US$250. This covers my preparation, the session and the written plan.'],
    ['You get', 'A one-page written plan within two working days'],
  ],
};

// One session covers one of these questions.
export const sessionTopics = [
  { title: 'What goes into the MVP?', body: 'We decide what the first release must do, and what it can leave out.' },
  { title: 'What do we build in the next six weeks?', body: 'We cut everything you could build down to what ships, what waits, and which integrations earn their place.' },
  { title: 'Where can AI save us time?', body: 'We look at one part of your team’s work and find the steps AI can take over.' },
];

export const sessionSteps = [
  { title: 'Write to me', body: 'Send two or three lines about what you are building and the question you want settled. Add your backlog or roadmap in any form, and I will read it before we meet.' },
  { title: 'We meet for 90 minutes', body: 'We work through that one question until there is a decision.' },
  { title: 'You get the plan', body: 'A one-page plan reaches you within two working days. It records the decision and the reasons for it, what ships, what waits and the first step.' },
];

// Shown as an illustration. The company, the numbers and every line in it are made up.
export const samplePlan = {
  company: 'A made-up billing startup with five people',
  question: 'What do we build in the next six weeks?',
  decision: 'Finish failed-payment recovery before adding a second payment gateway.',
  why: [
    'About 6 in 100 invoices fail on the first charge, and support chases each one by hand.',
    'One prospect has asked for the second gateway. No signed customer needs it yet.',
    'The gateway would take most of the six weeks, and the team has two engineers.',
  ],
  ships: [
    'Automatic retries for failed card payments, with a reminder email after each attempt.',
    'One view of unpaid invoices, so support stops checking by hand.',
    'Webhook alerts for the two customers who asked for them.',
  ],
  waits: [
    ['Second payment gateway', 'Wait until a signed customer needs it.'],
    ['Custom report builder', 'Three requests so far, and each one is different.'],
    ['Mobile app', 'No customer has asked for it.'],
  ],
  firstStep: 'Agree the retry schedule with the two largest customers this week.',
  revisit: 'Reopen the gateway decision when a customer signs and needs it.',
};

export const proof = [
  'I was a product manager on SubscriptionFlow (YC W22), a recurring billing platform, where I led integrations with around 50 payment gateways.',
  'At The Kalculators I set the FinTech product roadmap and OKRs and supported the launch of Synkli, an Australian tax app.',
  'I started as a developer about twenty years ago. That background helps me ask the right questions and spot risks early.',
];

// Case study pages (/work/<slug>/). Keep every line to facts that are already public.
export type CaseStudyPage = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  facts: [string, string][];
  product: string;
  did: string[];
  helps: string[];
  link?: string;
};

export const caseStudyPages: CaseStudyPage[] = [
  {
    slug: 'subscriptionflow',
    name: 'SubscriptionFlow',
    title: 'Around 50 payment gateways on one billing platform',
    summary:
      'I was a product manager on SubscriptionFlow, a recurring billing platform, through its Y Combinator (W22) funding. I led its payment gateway integrations.',
    facts: [
      ['Role', 'Product Manager'],
      ['Company', 'Techloyce'],
      ['Period', 'Dec 2019 – Apr 2024'],
      ['Domain', 'SaaS billing · Payments · ERP & CRM'],
    ],
    product:
      'SubscriptionFlow is an automated recurring billing platform. Hundreds of businesses use it, and together they process millions each month. It was part of Y Combinator’s Winter 2022 batch.',
    did: [
      'Helped grow the platform through its Y Combinator (W22) funding.',
      'Led integrations with around 50 payment gateways, including Stripe, PayPal and GoCardless.',
      'Worked as lead consultant on Odoo, Zoho and SugarCRM implementations.',
    ],
    helps: [
      'Which payment gateway or integration to add next, and which to leave out.',
      'What belongs in the billing core, and what should stay a custom request.',
      'How to connect billing to the ERP or CRM your customers already use.',
    ],
    link: 'https://www.subscriptionflow.com/',
  },
  {
    slug: 'synkli',
    name: 'Synkli',
    title: 'Roadmap, OKRs and launch support for an Australian tax app',
    summary:
      'As senior product manager at The Kalculators, I set the FinTech product roadmap and OKRs and supported the launch of Synkli, a tax app for Australian users.',
    facts: [
      ['Role', 'Senior Product Manager'],
      ['Company', 'The Kalculators'],
      ['Period', 'May 2024 – Sep 2024'],
      ['Domain', 'FinTech · Tax · Mobile & web'],
    ],
    product: 'Synkli is a tax app for Australian users. It runs on mobile and on the web.',
    did: [
      'Set the FinTech product roadmap and OKRs.',
      'Ran the roadmap and OKRs with the engineering team, sprint by sprint.',
      'Supported the launch of Synkli.',
    ],
    helps: [
      'What must be in the first release, and what can wait until after launch.',
      'How to turn a roadmap into OKRs the team can follow each sprint.',
      'How to keep the roadmap, OKRs and sprint plans in step as a launch gets close.',
    ],
    link: 'https://synkli.com.au/',
  },
];
