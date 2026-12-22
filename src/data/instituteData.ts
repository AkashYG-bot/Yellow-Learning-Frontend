export type CourseId = 'digital-marketing' | 'ai-tools' | 'graphic-designing' | 'video-editing';

export interface CourseModule {
  number: string;
  title: string;
  duration: string;
  topics: string[];
  deliverable: string;
}

export interface CourseItem {
  id: CourseId;
  shortTitle: string;
  title: string;
  badge: string;
  isFlagship?: boolean;
  tagline: string;
  description: string;
  duration: string;
  format: string;
  cohortSize: string;
  fee: string;
  emi: string;
  toolsCount: string;
  projectsCount: string;
  nextBatch: string;
  highlights: string[];
  outcomes: string[];
  modules: CourseModule[];
}

export const COURSES: CourseItem[] = [
  {
    id: 'digital-marketing',
    shortTitle: 'Digital Marketing',
    title: 'Advanced Digital Marketing Program',
    badge: 'Flagship Program',
    isFlagship: true,
    tagline: 'Master Performance Marketing, SEO + GEO/AEO, Analytics & Agency Execution',
    description:
      'Our flagship 4-month agency-styled program designed to turn beginners and graduates into job-ready performance marketers, strategists, and freelance consultants managing real ad budgets.',
    duration: '4 Months (16 Weeks)',
    format: 'Live Online & Classroom',
    cohortSize: 'Max 25 Learners / Pod',
    fee: '₹54,999',
    emi: 'No-Cost EMI from ₹4,583/mo',
    toolsCount: '35+ Tools',
    projectsCount: '8+ Live Projects',
    nextBatch: '12 Jan 2027',
    highlights: [
      'Real live ad-spend budget labs on Meta & Google Ads',
      'Modern GEO & AEO for ChatGPT Search & Google AI Overviews',
      'Quick-Commerce & E-Commerce Ads (Amazon, Flipkart, Blinkit)',
      'Guaranteed Agency Capstone + Dedicated Placement Cell',
    ],
    outcomes: [
      'Performance Marketer',
      'SEO & Growth Strategist',
      'Media Buyer',
      'Digital Marketing Manager',
      'Independent Agency / Freelancer',
    ],
    modules: [
      {
        number: '01',
        title: 'Digital Strategy, No-Code Websites & Conversion Landing Pages',
        duration: '2 Weeks',
        topics: [
          'Marketing funnels, STP, ICP research & competitive audit frameworks',
          'Building high-converting WordPress & Elementor websites from scratch',
          'Landing page wireframe psychology, copy hierarchy & CRO fundamentals',
        ],
        deliverable: 'Live self-hosted portfolio & lead-gen landing page',
      },
      {
        number: '02',
        title: 'Search Engine Optimization (SEO), Local SEO & GEO/AEO',
        duration: '3 Weeks',
        topics: [
          'Intent-based keyword research, On-Page, Off-Page & Technical SEO audits',
          'Google Search Console, Screaming Frog, Semrush & Local GBP ranking',
          'Generative Engine Optimization (GEO) & Answer Engine Optimization (AEO)',
        ],
        deliverable: 'Full technical SEO & AI-search audit for a live D2C website',
      },
      {
        number: '03',
        title: 'Performance Marketing — Meta Ads (Facebook, Instagram & WhatsApp)',
        duration: '3 Weeks',
        topics: [
          'Meta Business Suite, Pixel + Conversions API (CAPI) & funnel architecture',
          'Audience testing, Advantage+ scaling, retargeting & creative hooks',
          'Live budget execution, ROAS math, CPL optimization & ad diagnostics',
        ],
        deliverable: 'Live Meta lead-gen & conversion campaign with ROAS report',
      },
      {
        number: '04',
        title: 'Google Ads, YouTube Ads & E-Commerce / Quick-Commerce Media',
        duration: '3 Weeks',
        topics: [
          'Google Search, Display, Shopping, YouTube & Performance Max campaigns',
          'Smart bidding math, Quality Score engineering & negative keyword hygiene',
          'Amazon Ads, Flipkart Ads & Quick-Commerce retail media fundamentals',
        ],
        deliverable: 'Multi-channel Google & E-commerce media plan + live search campaign',
      },
      {
        number: '05',
        title: 'Social Media Growth, Copywriting & Personal Branding',
        duration: '2 Weeks',
        topics: [
          'Organic Instagram, LinkedIn & YouTube content calendars & hook frameworks',
          'Direct-response ad copywriting, influencer collaboration & ORM',
          'Building your own authority brand on LinkedIn for inbound jobs & clients',
        ],
        deliverable: '30-day multi-platform organic growth playbook & LinkedIn overhaul',
      },
      {
        number: '06',
        title: 'GA4, Google Tag Manager, Looker Studio & Marketing Automation',
        duration: '3 Weeks',
        topics: [
          'End-to-end GA4 event tracking, GTM container setup & attribution modeling',
          'Building automated client performance dashboards in Looker Studio',
          'Email drip flows, CRM lead nurturing, AI marketing workflows & agency pitching',
        ],
        deliverable: 'Interactive Looker Studio client dashboard + Agency Capstone Pitch',
      },
    ],
  },
  {
    id: 'ai-tools',
    shortTitle: 'AI Tools',
    title: 'AI Tools & Workflow Automation Mastery',
    badge: 'High Demand',
    tagline: 'Build Practical AI Agents, Automations & 10x Creative Productivity Systems',
    description:
      'A hands-on, non-coding program built for marketers, founders, creators, and working professionals who want to master modern LLMs, generative media, and no-code Agentic AI workflows.',
    duration: '2.5 Months (10 Weeks)',
    format: 'Live Online & Classroom',
    cohortSize: 'Max 25 Learners / Cohort',
    fee: '₹24,999',
    emi: 'No-Cost EMI from ₹2,083/mo',
    toolsCount: '25+ AI Tools',
    projectsCount: '6 Automation Builds',
    nextBatch: '19 Jan 2027',
    highlights: [
      'Go far beyond basic prompts into real Agentic AI workflows',
      'Build live no-code automations with n8n, Make.com & Zapier',
      'Master Claude Projects, ChatGPT, Gemini, NotebookLM & Perplexity',
      'Create commercial AI visuals, voiceovers & avatar videos',
    ],
    outcomes: [
      'AI Automation Specialist',
      'AI-Powered Marketer',
      'No-Code Workflow Consultant',
      'Solopreneur / Agency Founder',
    ],
    modules: [
      {
        number: '01',
        title: 'Prompt Engineering & Multi-LLM Research Workspaces',
        duration: '2 Weeks',
        topics: [
          'Structured prompting frameworks across ChatGPT, Claude & Gemini',
          'Building persistent knowledge workspaces with Claude Projects & NotebookLM',
          'Deep competitive & market research automation with Perplexity',
        ],
        deliverable: 'Custom Brand & Career AI Assistant Workspace',
      },
      {
        number: '02',
        title: 'AI Visual Design, Brand Assets & Ad Creative Generation',
        duration: '2 Weeks',
        topics: [
          'Consistent product & campaign visual creation in Midjourney & Adobe Firefly',
          'Rapid social media creative systems, mockups & variations',
          'Commercial rights, style consistency & brand-safe visual workflows',
        ],
        deliverable: '20-asset AI commercial campaign lookbook',
      },
      {
        number: '03',
        title: 'AI Video, Avatar Production & Studio Voice Systems',
        duration: '2 Weeks',
        topics: [
          'AI presenter & UGC ad creation with HeyGen and generative video tools',
          'Multilingual voiceovers, cloning & audio mastering with ElevenLabs',
          'Automated script-to-reel content pipelines for creators & brands',
        ],
        deliverable: '3 multilingual AI-produced commercial & explainer videos',
      },
      {
        number: '04',
        title: 'No-Code Automation & Agentic AI Workflows (n8n, Make & Zapier)',
        duration: '2 Weeks',
        topics: [
          'Connecting CRMs, WhatsApp, Sheets, Slack & Email using n8n and Make.com',
          'Building autonomous lead qualification, content & reporting AI agents',
          'Error handling, webhooks, API basics (no coding required) & cost control',
        ],
        deliverable: '2 deployed n8n / Make.com autonomous business workflows',
      },
      {
        number: '05',
        title: 'Vibe Coding Micro-Tools & Freelance AI Consulting Capstone',
        duration: '2 Weeks',
        topics: [
          'Building custom landing pages, calculators & internal tools with AI coding',
          'Packaging, pricing & pitching AI automation retainers to SMEs',
          'Capstone showcase & portfolio deployment',
        ],
        deliverable: 'Live AI web micro-tool + Client Automation Pitch Deck',
      },
    ],
  },
  {
    id: 'graphic-designing',
    shortTitle: 'Graphic Designing',
    title: 'Professional Graphic Designing Program',
    badge: 'Portfolio Track',
    tagline: 'Master Adobe Creative Cloud, Brand Identity, UI Layouts & High-CTR Ad Design',
    description:
      'A studio-led visual communication course that transforms creative learners into agency-ready graphic designers with a standout Behance portfolio across branding, print, and digital media.',
    duration: '4 Months (16 Weeks)',
    format: 'Live Online & Classroom',
    cohortSize: 'Max 20 Learners / Studio',
    fee: '₹39,999',
    emi: 'No-Cost EMI from ₹3,333/mo',
    toolsCount: '12+ Design Tools',
    projectsCount: '10+ Portfolio Pieces',
    nextBatch: '15 Jan 2027',
    highlights: [
      'Deep mastery of Photoshop, Illustrator, InDesign & Figma',
      'Performance ad creative design (Meta ads, thumbnails, carousels)',
      'Complete brand identity, packaging & print pre-press workflows',
      'Adobe Firefly GenAI workflows + curated Behance portfolio',
    ],
    outcomes: [
      'Brand & Visual Designer',
      'Performance Ad Creative Designer',
      'Social Media Graphic Designer',
      'Packaging & Print Designer',
    ],
    modules: [
      {
        number: '01',
        title: 'Design Principles, Color Psychology, Grid Systems & Typography',
        duration: '2 Weeks',
        topics: [
          'Visual hierarchy, balance, whitespace, contrast & grid architecture',
          'Font pairing systems, typographic scale & brand moodboarding',
          'Understanding creative briefs for agencies and D2C brands',
        ],
        deliverable: 'Brand style board & typography system deck',
      },
      {
        number: '02',
        title: 'Adobe Photoshop Mastery & High-CTR Digital Creatives',
        duration: '4 Weeks',
        topics: [
          'Advanced masking, photo retouching, compositing & lighting effects',
          'Designing scroll-stopping Meta/Instagram ads, carousels & YouTube thumbnails',
          'Adobe Firefly Generative Fill & non-destructive smart-object workflows',
        ],
        deliverable: '15-piece D2C performance ad & social creative kit',
      },
      {
        number: '03',
        title: 'Adobe Illustrator — Vector Art, Logos & Brand Identity Design',
        duration: '4 Weeks',
        topics: [
          'Pen tool precision, custom iconography, vector illustrations & mascots',
          'Logo construction geometry, brand guidelines & visual identity systems',
          'Packaging die-lines, merchandise & label design for consumer brands',
        ],
        deliverable: 'Full 25-page Brand Identity Book + 3D Packaging Mockups',
      },
      {
        number: '04',
        title: 'Adobe InDesign, Print Pre-Press & Figma Social/UI Systems',
        duration: '3 Weeks',
        topics: [
          'Multi-page brochures, company profiles, pitch decks & editorial layouts',
          'CMYK color management, bleed, print-ready PDF exports & vendor specs',
          'Component-based social templates & landing page UI mockups in Figma',
        ],
        deliverable: 'Print-ready corporate catalog + Reusable Figma brand kit',
      },
      {
        number: '05',
        title: 'Portfolio Curation, Behance Case Studies & Client Readiness',
        duration: '3 Weeks',
        topics: [
          'Presenting design rationale in storytelling Behance & Dribbble case studies',
          'Mock studio critiques, pricing design packages & client handoff systems',
          'Interview portfolio walkthrough & placement readiness',
        ],
        deliverable: 'Published Behance portfolio with 5 full brand & campaign case studies',
      },
    ],
  },
  {
    id: 'video-editing',
    shortTitle: 'Video Editing',
    title: 'Commercial Video Editing & Motion Graphics',
    badge: 'Creator & Agency',
    tagline: 'Master Premiere Pro, After Effects, DaVinci Resolve & High-Retention Storytelling',
    description:
      'Built for aspiring commercial editors, motion designers, and content creators — learn timeline mastery, retention pacing, motion graphics, color grading, and professional audio design.',
    duration: '4 Months (16 Weeks)',
    format: 'Live Online & Classroom',
    cohortSize: 'Max 20 Learners / Lab',
    fee: '₹42,999',
    emi: 'No-Cost EMI from ₹3,583/mo',
    toolsCount: '10+ Studio Tools',
    projectsCount: '8 Showreel Edits',
    nextBatch: '18 Jan 2027',
    highlights: [
      'Industry-standard Premiere Pro, After Effects & DaVinci Resolve',
      'High-retention editing for Instagram Reels, YouTube & D2C Video Ads',
      'Kinetic typography, motion graphics, VFX cleanups & sound design',
      'Graduate with a commercial showreel ready for agencies & retainers',
    ],
    outcomes: [
      'Commercial Video Editor',
      'Motion Graphics Artist',
      'YouTube & Short-Form Retention Editor',
      'D2C Performance Video Producer',
    ],
    modules: [
      {
        number: '01',
        title: 'Storytelling Grammar, Pacing & Adobe Premiere Pro Foundations',
        duration: '3 Weeks',
        topics: [
          'Project organization, proxy workflows, codecs, frame rates & timeline speed',
          'A-roll/B-roll assembly, J-cuts, L-cuts, narrative rhythm & multi-cam sync',
          'Podcast, documentary & corporate film editing workflows',
        ],
        deliverable: 'Edited 3-minute brand documentary & multi-cam podcast cut',
      },
      {
        number: '02',
        title: 'Short-Form Retention Editing (Reels, Shorts & D2C Video Ads)',
        duration: '3 Weeks',
        topics: [
          '3-second visual hook engineering, pattern interrupts & pacing curves',
          'Dynamic captions, SFX layering, speed ramps & UGC ad assembly',
          'Editing for Meta/YouTube ad performance & creator retention metrics',
        ],
        deliverable: '6 high-retention Reels/Shorts + 2 direct-response D2C video ads',
      },
      {
        number: '03',
        title: 'Motion Graphics & Visual Effects in Adobe After Effects',
        duration: '4 Weeks',
        topics: [
          'Keyframing, graph editor easing, kinetic typography & animated lower thirds',
          'UI screen animations, logo reveals, tracking, rotoscoping & green screen',
          'Building reusable MOGRT templates for fast agency turnaround',
        ],
        deliverable: '60-second animated SaaS/brand explainer + Custom MOGRT pack',
      },
      {
        number: '04',
        title: 'Cinematic Color Grading (DaVinci Resolve) & Audio Mastering',
        duration: '3 Weeks',
        topics: [
          'Node-based color correction, LOG footage grading, LUTs & skin-tone scopes',
          'Dialogue cleanup, EQ, compression & SFX mixing in Adobe Audition',
          'AI-assisted transcript editing, stem separation & noise restoration',
        ],
        deliverable: 'Before/After cinematic color-graded commercial reel',
      },
      {
        number: '05',
        title: 'Commercial Showreel Production, Client Workflows & Placements',
        duration: '3 Weeks',
        topics: [
          'Cutting a 90-second high-impact personal video editing showreel',
          'Frame.io client review workflows, delivery specs & monthly retainer pricing',
          'Studio technical test prep, freelance outreach & placement interviews',
        ],
        deliverable: 'Published Commercial Showreel + Agency-Ready Editor Portfolio',
      },
    ],
  },
];

export const TRUST_STATS = [
  { value: '25,000+', label: 'Learners & Community Members' },
  { value: '4.8 / 5', label: 'Verified Learner Rating' },
  { value: '400+', label: 'Hiring Agencies & D2C Brands' },
  { value: '₹4.8L – ₹11.2L', label: 'Placement CTC Outcomes' },
  { value: '100%', label: 'Live Practical Portfolio Labs' },
];

export const HIRING_PARTNERS = [
  'Nykaa',
  'Zomato',
  'GroupM',
  'Schbang',
  'Dentsu',
  'Swiggy',
  'Performics',
  'Publicis',
  'Razorpay',
  'Mamaearth',
  'boAt',
  'WatConsult',
  'Social Beat',
  'Flipkart',
  'Lenskart',
  'Pocket Aces',
];

export const MEDIA_MENTIONS = [
  'The Economic Times',
  'YourStory',
  'Inc42',
  'The Hindu',
  'Mint',
  'Entrepreneur India',
];

export const AGENCY_PILLARS = [
  {
    step: '01',
    title: 'Simulated Agency Pods',
    description:
      'No passive lecture rows. Learners collaborate in 5-member agency pods—taking real briefs, assigning creative/media roles, and pitching weekly.',
  },
  {
    step: '02',
    title: 'Real Budgets & Production Labs',
    description:
      'Execute live Meta & Google ad campaigns with real ad spend, build deployed n8n AI agents, design Behance brand kits, and cut commercial reels.',
  },
  {
    step: '03',
    title: 'Practitioner Code & Critique Loops',
    description:
      'Every assignment is reviewed line-by-line by working agency leads—evaluating your ROAS math, visual hierarchy, edit pacing, and automation logic.',
  },
  {
    step: '04',
    title: 'Career & Freelance Launchpad',
    description:
      'Graduate with verifiable case studies, mock technical hiring panels, LinkedIn authority positioning, and direct interviews with 400+ partner companies.',
  },
];

export interface ToolCategory {
  id: string;
  label: string;
  tools: { name: string; role: string }[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'marketing',
    label: 'Digital Marketing & Analytics',
    tools: [
      { name: 'Meta Ads Manager', role: 'Paid Social & CAPI' },
      { name: 'Google Ads', role: 'Search, Shopping & PMax' },
      { name: 'Google Analytics 4', role: 'Event & Funnel Analytics' },
      { name: 'Google Tag Manager', role: 'Conversion Tracking' },
      { name: 'Looker Studio', role: 'Live Client Dashboards' },
      { name: 'Semrush', role: 'SEO & Competitor Intel' },
      { name: 'Ahrefs', role: 'Backlinks & Audits' },
      { name: 'WordPress + Elementor', role: 'No-Code Websites' },
      { name: 'Screaming Frog', role: 'Technical SEO Crawl' },
      { name: 'Shopify & Amazon Ads', role: 'E-Commerce Growth' },
      { name: 'HubSpot CRM', role: 'Email & Lifecycle Flows' },
      { name: 'Google Search Console', role: 'Search Indexing & GEO' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Tools & Automation',
    tools: [
      { name: 'Claude (Projects)', role: 'Strategy & Long-Context AI' },
      { name: 'ChatGPT Plus', role: 'Prompt Systems & Data' },
      { name: 'Google Gemini', role: 'Multimodal Research' },
      { name: 'n8n', role: 'Agentic AI Workflows' },
      { name: 'Make.com', role: 'No-Code App Pipelines' },
      { name: 'Zapier AI', role: 'CRM & Lead Automation' },
      { name: 'NotebookLM', role: 'Research Synthesis' },
      { name: 'Perplexity Pro', role: 'Live Market Intelligence' },
      { name: 'Midjourney', role: 'Commercial Visual AI' },
      { name: 'HeyGen', role: 'AI Video & Avatars' },
      { name: 'ElevenLabs', role: 'AI Voiceovers & Dubbing' },
      { name: 'Adobe Firefly', role: 'Brand-Safe GenAI' },
    ],
  },
  {
    id: 'design',
    label: 'Graphic Designing',
    tools: [
      { name: 'Adobe Photoshop', role: 'Retouching & Ad Creatives' },
      { name: 'Adobe Illustrator', role: 'Logos & Brand Identity' },
      { name: 'Adobe InDesign', role: 'Editorial & Print Layouts' },
      { name: 'Figma', role: 'Social Kits & UI Systems' },
      { name: 'Adobe Firefly', role: 'Generative Fill & Assets' },
      { name: 'CorelDRAW', role: 'Print & Packaging Specs' },
      { name: 'Canva Pro', role: 'Rapid Brand Templates' },
      { name: 'Behance', role: 'Portfolio Case Studies' },
    ],
  },
  {
    id: 'video',
    label: 'Video Editing & Motion',
    tools: [
      { name: 'Adobe Premiere Pro', role: 'Commercial Timeline Edit' },
      { name: 'Adobe After Effects', role: 'Motion Graphics & VFX' },
      { name: 'DaVinci Resolve', role: 'Cinematic Color Grading' },
      { name: 'Adobe Audition', role: 'Audio Cleanup & Mixing' },
      { name: 'CapCut Pro', role: 'Fast Short-Form Reels' },
      { name: 'Frame.io', role: 'Agency Client Review' },
      { name: 'Descript', role: 'AI Transcript Editing' },
      { name: 'Envato & Artlist', role: 'SFX & Music Licensing' },
    ],
  },
];

export const MENTORS = [
  {
    name: 'Rohan Malhotra',
    role: 'Head of Performance Marketing',
    experience: '11+ Yrs • Ex-GroupM & Nykaa',
    specialty: 'Meta/Google Scaling, Quick-Commerce & Attribution',
    initials: 'RM',
    accent: 'from-amber-400 to-yellow-500',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Lead AI & MarTech Architect',
    experience: '9+ Yrs • Ex-Razorpay Growth',
    specialty: 'n8n Agentic Workflows, GEO/AEO & CRM Automation',
    initials: 'AD',
    accent: 'from-slate-800 to-slate-950',
  },
  {
    name: 'Kabir Sen',
    role: 'Creative Director — Brand & Design',
    experience: '10+ Yrs • Ex-Schbang & Ogilvy',
    specialty: 'Brand Identity, D2C Packaging & Performance Creatives',
    initials: 'KS',
    accent: 'from-amber-500 to-orange-500',
  },
  {
    name: 'Meera Krishnan',
    role: 'Senior Post-Production & Motion Lead',
    experience: '8+ Yrs • Ex-Pocket Aces',
    specialty: 'Retention Editing, After Effects Motion & DaVinci Grading',
    initials: 'MK',
    accent: 'from-slate-700 to-slate-900',
  },
];

export const PLACEMENT_STORIES = [
  {
    name: 'Aarav Kulkarni',
    course: 'Digital Marketing',
    before: 'B.Com Fresher (Pune)',
    after: 'Performance Marketing Executive @ Schbang',
    ctc: '₹5.8 LPA',
    quote:
      'Running live Meta & Google campaigns with actual budgets in our agency pod made technical interviews effortless. I got 3 agency offers in 2 weeks.',
  },
  {
    name: 'Sneha Nair',
    course: 'AI Tools & Automation',
    before: 'Content Executive',
    after: 'AI Growth & Automation Specialist @ D2C Brand',
    ctc: '₹7.4 LPA',
    quote:
      'Building real n8n lead-gen and content agents gave me an unfair edge. My salary jumped 85% within 45 days of finishing the cohort.',
  },
  {
    name: 'Devansh Tiwari',
    course: 'Graphic Designing',
    before: 'Freelance Beginner (Jaipur)',
    after: 'Brand & Performance Designer @ Social Beat',
    ctc: '₹5.2 LPA',
    quote:
      'Instead of random software tutorials, every week we built real D2C ad creatives and brand books. My Behance portfolio got me hired immediately.',
  },
  {
    name: 'Ritika Sharma',
    course: 'Video Editing',
    before: 'College Graduate (Delhi)',
    after: 'Senior Retention Editor @ Creator Agency',
    ctc: '₹6.0 LPA + Retainers',
    quote:
      'The Premiere Pro + After Effects + DaVinci Resolve pipeline and retention hooks framework helped me land a full-time role plus ₹45K/mo in freelance edits.',
  },
];

export const UPCOMING_BATCHES = [
  {
    course: 'Advanced Digital Marketing Program',
    courseId: 'digital-marketing' as CourseId,
    startDate: '12 Jan 2027',
    schedule: 'Weekday (Tue/Thu 7–9:30 PM) & Weekend (Sat/Sun)',
    mode: 'Live Online & Classroom',
    seatsLeft: '6 Seats Left',
  },
  {
    course: 'AI Tools & Workflow Automation Mastery',
    courseId: 'ai-tools' as CourseId,
    startDate: '19 Jan 2027',
    schedule: 'Weekend Cohort (Sat/Sun 11 AM–2 PM)',
    mode: 'Live Online & Classroom',
    seatsLeft: '8 Seats Left',
  },
  {
    course: 'Professional Graphic Designing Program',
    courseId: 'graphic-designing' as CourseId,
    startDate: '15 Jan 2027',
    schedule: 'Weekday Studio (Mon/Wed/Fri 6:30–8:30 PM)',
    mode: 'Live Online & Classroom',
    seatsLeft: '5 Seats Left',
  },
  {
    course: 'Commercial Video Editing & Motion Graphics',
    courseId: 'video-editing' as CourseId,
    startDate: '18 Jan 2027',
    schedule: 'Weekday Lab (Tue/Thu/Sat 7–9 PM)',
    mode: 'Live Online & Classroom',
    seatsLeft: '4 Seats Left',
  },
];

export const FAQS = [
  {
    q: 'Are Digital Marketing, AI Tools, Graphic Designing, and Video Editing separate courses?',
    a: 'Yes! Each of the four programs is a dedicated, standalone career track with its own specialized syllabus, live lab projects, mentors, and certification. You can enroll in the exact skill track you want—or take a second specialization later with an alumni fee waiver.',
  },
  {
    q: 'Do I need any prior marketing, coding, or design experience to join?',
    a: 'No prior background is required. All four programs start from core fundamentals and ramp up steadily into advanced live campaigns, automation builds, portfolio brand books, and commercial showreels.',
  },
  {
    q: 'Are classes genuinely live or pre-recorded videos?',
    a: '100% of our core cohorts are live, interactive mentor-led sessions (both in physical classrooms and live online Zoom pods). Every live class is also recorded and uploaded to your LMS with lifetime revision access.',
  },
  {
    q: 'What placement and freelancing support does Yellow Learning provide?',
    a: 'Our dedicated Placement Cell provides 1-on-1 portfolio/CV reviews, LinkedIn optimization, mock technical & agency interviews, and direct interview routing across 400+ hiring partners—plus dedicated freelance client-acquisition and pricing workshops.',
  },
  {
    q: 'What laptop specifications do I need for Graphic Design or Video Editing?',
    a: 'For Digital Marketing and AI Tools, any standard laptop with 8GB RAM works seamlessly. For Graphic Designing and Video Editing, we recommend 16GB RAM with a dedicated graphics card (or Apple M-series MacBook); offline classroom learners also get full access to our high-spec studio workstations.',
  },
  {
    q: 'Are No-Cost EMI and scholarship options available?',
    a: 'Yes. Every course supports 0% interest monthly EMI plans (3 to 12 months) via our education finance partners, alongside merit-based early-bird scholarships for qualifying students.',
  },
];
