export interface PhilosophyPillar {
  letter: string;
  title: string;
  tagline: string;
  description: string;
  accent: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface VerticalItem {
  id: string;
  num: string;
  code: string;
  eyebrow: string;
  name: string;
  brandName: string;
  tagline: string;
  description: string;
  services: string[];
  accentColor: string;
  highlights: { label: string; metric: string }[];
}

export interface CollabProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  metrics: string;
  stack: string[];
  accent: string;
  image: string;
  href: string;
}

export interface NewsArticle {
  slug: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  content: string[];
  highlights: string[];
}

export interface JobRole {
  id: string;
  title: string;
  department: "Engineering" | "AI & Data" | "Design & Brand" | "Training & HR";
  location: string;
  type: string;
  experience: string;
  summary: string;
  skills: string[];
}

export interface EventItem {
  id: string;
  status: "Upcoming" | "Featured" | "Past";
  date: string;
  location: string;
  title: string;
  category: string;
  description: string;
  speakers: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  category: "AI & Engineering" | "Web3 & Cloud" | "Brand & Growth" | "Careers & Skills";
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export const SITE_META = {
  companyName: "TechWithJoshi Private Limited",
  shortName: "TechWithJoshi",
  acronym: "TWJPL",
  tagline: "Where Imagination Meets Imagination",
  secondaryTagline: "Innovation Beyond Boundaries!",
  email: "info@techwithjoshi.in",
  phone: "+917623890736",
  foundedYear: 2016,
  offices: [
    {
      role: "Head Office",
      city: "Dahod, Gujarat, India",
      address:
        "Shanoo Digital Photo Studio, Government Polytechnic, College Road, Dahod, Usarvan Part, Gujarat - 389151, INDIA",
    },
  ],
};

export const HERO_CAPABILITIES = [
  "SOFTWARE DEVELOPMENT",
  "AI & CLOUD ENGINEERING",
  "BRANDING & MARKETING",
  "SKILL TRAINING",
  "PLACEMENT & RECRUITMENT",
  "GAMING & METAVERSE",
  "SMART MANUFACTURE INDUSTRY 4.0",
  "SUSTAINABILITY TECH",
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    letter: "T",
    title: "Technology with Purpose",
    tagline: "Engineering Built to Last",
    description:
      "We envision a future where resilient software architectures create meaningful opportunities, solve complex enterprise challenges, and accelerate measurable growth.",
    accent: "#00C2FF",
  },
  {
    letter: "W",
    title: "Where Imagination Meets Imagination",
    tagline: "Co-Creating the Extraordinary",
    description:
      "Your boldest product vision meets our deep engineering craft. Together, we bridge creative intuition and technical execution so ideas become category-defining realities.",
    accent: "#00F2FE",
  },
  {
    letter: "J",
    title: "Joint Innovation",
    tagline: "AI, Web3 & Next-Gen Systems",
    description:
      "We embrace artificial intelligence, cloud-native systems, blockchain, and immersive 3D experiences to turn ambitious concepts into future-ready platforms.",
    accent: "#38BDF8",
  },
  {
    letter: "P",
    title: "People-First Culture",
    tagline: "Empowering Talent & Teams",
    description:
      "We put people at the heart of every engagement—nurturing engineers, upskilling learners, and designing intuitive experiences that elevate human potential.",
    accent: "#60A5FA",
  },
  {
    letter: "L",
    title: "Lasting Trust & Success",
    tagline: "Transparency & Delivery Excellence",
    description:
      "We build enduring partnerships through accountability, high-craft engineering discipline, and a relentless commitment to delivering outcomes that scale.",
    accent: "#22D3EE",
  },
];

export const STATS_DATA: StatItem[] = [
  {
    value: 10,
    suffix: "+",
    label: "Years",
    description:
      "A decade of engineering leadership, continuous digital innovation, and dependable delivery.",
  },
  {
    value: 120,
    suffix: "+",
    label: "Professionals",
    description:
      "A multidisciplinary collective of architects, full-stack engineers, designers, and strategists.",
  },
  {
    value: 250,
    suffix: "+",
    label: "Projects",
    description:
      "Custom enterprise software, AI platforms, Web3 ecosystems, and digital growth pipelines launched.",
  },
  {
    value: 180,
    suffix: "+",
    label: "Clients",
    description:
      "Trusted partnerships and scalable digital transformation programs delivered across industries.",
  },
  {
    value: 15,
    suffix: "+",
    label: "Countries",
    description:
      "Expanding digital boundaries and supporting high-velocity teams across global markets.",
  },
];

export const VERTICALS_DATA: VerticalItem[] = [
  {
    id: "it-consulting",
    num: "01",
    code: "TWJ LABS",
    eyebrow: "IT Consulting Services",
    name: "Software & Emerging Tech",
    brandName: "TechWithJoshi Labs",
    tagline: "AI, Cloud, Web3 & Custom Product Engineering",
    description:
      "TechWithJoshi Labs is our core technology and innovation vertical, crafting scalable digital products for startups and global enterprises. From enterprise AI and Web3 infrastructure to Metaverse, gaming, and cloud-native SaaS, we turn imagination into production code.",
    services: [
      "AI Consulting & Agents",
      "Blockchain & Web3",
      "Custom SaaS Platforms",
      "Mobile App Development",
      "Game & Metaverse",
      "Cloud & DevOps",
    ],
    accentColor: "#00C2FF",
    highlights: [
      { label: "Uptime SLA", metric: "99.95%" },
      { label: "Products Shipped", metric: "140+" },
    ],
  },
  {
    id: "branding-studio",
    num: "02",
    code: "TWJ STUDIO",
    eyebrow: "Branding & Sales Transformation Studio",
    name: "Brand, Growth & Digital",
    brandName: "TechWithJoshi Studio",
    tagline: "Distinctive Brands & Measurable Revenue Pipelines",
    description:
      "TechWithJoshi Studio combines sharp brand storytelling with performance marketing and conversion architecture. We help companies cut through noise, win category authority, and turn digital attention into predictable pipeline growth.",
    services: [
      "Brand Strategy & Identity",
      "Performance Marketing",
      "Growth Hacking",
      "UI/UX & Product Design",
      "PR & Outreach",
      "Sales Enablement",
    ],
    accentColor: "#38BDF8",
    highlights: [
      { label: "Avg. ROI Lift", metric: "3.4x" },
      { label: "Brands Scaled", metric: "95+" },
    ],
  },
  {
    id: "skill-training",
    num: "03",
    code: "TWJ ACADEMY",
    eyebrow: "IT Skill Training",
    name: "TechWithJoshi Academy",
    brandName: "TechWithJoshi Academy",
    tagline: "Industry-Ready Engineering & Design Mastery",
    description:
      "TechWithJoshi Academy equips aspiring engineers and working professionals with hands-on, production-grade skills. Through live mentorship, real-world capstone builds, and career-focused bootcamps, we turn curiosity into engineering capability.",
    services: [
      "Full Stack Engineering",
      "AI & Data Science",
      "UI/UX Design Mastery",
      "Game & 3D Development",
      "Blockchain Engineering",
      "Corporate Workshops",
    ],
    accentColor: "#22D3EE",
    highlights: [
      { label: "Learners Trained", metric: "5,000+" },
      { label: "Placement Rate", metric: "91%" },
    ],
  },
  {
    id: "placement-recruitment",
    num: "04",
    code: "TWJ TALENT",
    eyebrow: "Placement & Recruitment Services",
    name: "Talent & Workforce Solutions",
    brandName: "TechWithJoshi Talent",
    tagline: "Connecting High-Impact Talent with Leading Teams",
    description:
      "TechWithJoshi Talent bridges the gap between ambitious organizations and vetted engineering, product, and creative specialists. From rapid technical screening to dedicated offshore pods and executive search, we build teams that ship.",
    services: [
      "Technical Recruitment",
      "Candidate Screening",
      "Staffing Solutions",
      "Executive Talent Search",
      "Dedicated Tech Pods",
      "Campus-to-Corporate",
    ],
    accentColor: "#60A5FA",
    highlights: [
      { label: "Roles Closed", metric: "1,800+" },
      { label: "Avg. Hire Time", metric: "14 Days" },
    ],
  },
];

export const COLLABS_DATA: CollabProject[] = [
  {
    id: "joshi-ai-core",
    name: "JoshiFlow AI",
    category: "AI & AUTOMATION",
    tagline: "Autonomous Enterprise Copilot Suite",
    description:
      "Multi-agent orchestration platform automating customer operations, code review, and analytics pipelines for modern enterprises.",
    metrics: "68% faster workflow turnaround",
    stack: ["Next.js", "Python", "LLM Agents", "PostgreSQL"],
    accent: "#00C2FF",
    image: "/images/collab-ai.png",
    href: "/contact",
  },
  {
    id: "bharat-grid",
    name: "EcoLedger MRV",
    category: "CLIMATE TECH",
    tagline: "Verifiable Carbon & Sustainability Ledger",
    description:
      "Monitoring, reporting, and blockchain-verified carbon registry bringing full transparency to industrial ESG and climate initiatives.",
    metrics: "1.2M+ verified carbon credits tracked",
    stack: ["TypeScript", "Smart Contracts", "IoT Telemetry"],
    accent: "#10B981",
    image: "/images/collab-cloud.png",
    href: "/contact",
  },
  {
    id: "smart-factory-4",
    name: "BlocInfra 4.0",
    category: "SMART MANUFACTURING",
    tagline: "Unified ERP, MES, SCADA & AI Telemetry",
    description:
      "Industry 4.0 command center connecting factory floor sensors, predictive maintenance AI, and tamper-proof audit trails.",
    metrics: "42% reduction in unplanned downtime",
    stack: ["Edge IoT", "React", "Go", "TimescaleDB"],
    accent: "#38BDF8",
    image: "/images/collab-iot.png",
    href: "/contact",
  },
  {
    id: "certivault",
    name: "CertiVault",
    category: "CREDENTIAL TECH",
    tagline: "Tamper-Proof Digital Credential Infrastructure",
    description:
      "Instant cryptographic issuance and zero-friction verification of academic degrees, enterprise certifications, and compliance records.",
    metrics: "500K+ verifiable credentials issued",
    stack: ["Next.js", "Zero-Knowledge Proofs", "Node.js"],
    accent: "#818CF8",
    image: "/images/collab-code.png",
    href: "/contact",
  },
  {
    id: "pulse-arena",
    name: "PulseArena",
    category: "GAMING & METAVERSE",
    tagline: "Real-Time Interactive Prediction & Gaming Hub",
    description:
      "Low-latency multiplayer experience combining real-time telemetry, gamified leaderboards, and creator-driven virtual events.",
    metrics: "100K+ concurrent live interactions",
    stack: ["WebGL", "WebSockets", "Rust", "Unity"],
    accent: "#F59E0B",
    image: "/images/hero-ai-lab.jpg",
    href: "/contact",
  },
  {
    id: "nexcommerce",
    name: "Boldo Commerce",
    category: "BUSINESS SOLUTIONS",
    tagline: "Omnichannel B2B Operations & Billing Engine",
    description:
      "Streamlined business platform unifying inventory intelligence, automated GST invoicing, and multi-warehouse logistics.",
    metrics: "3.1x faster order reconciliation",
    stack: ["Next.js", "GraphQL", "Redis", "AWS"],
    accent: "#22D3EE",
    image: "/images/collab-office.png",
    href: "/contact",
  },
];

export const PARTNERS_ROW_1 = [
  "Aarya Cloud",
  "DataFirst Labs",
  "Nexelon Systems",
  "SwipeSecure",
  "ThinkDesign Studio",
  "Connplex Digital",
  "Adifs Unity",
  "VR Guruz",
  "SkyRide Mobility",
  "Midis Enterprise",
  "OnePurpose ESG",
  "Zula Logistics",
];

export const PARTNERS_ROW_2 = [
  "BharatGrid Tech",
  "VOB Verify",
  "Boldo Solutions",
  "PetCare Hub",
  "Masta Media",
  "Shalibhadra FinTech",
  "SpotHoles AI",
  "Slips Pay",
  "News Capital",
  "CrushRoast Co",
  "DD Digital",
  "TechBridge UK",
];

export const NEWS_ITEMS: NewsArticle[] = [
  {
    slug: "ai-platform",
    tag: "PRESS RELEASE",
    date: "August 2026",
    title: "TechWithJoshi Launches Autonomous AI & Cloud Innovation Lab",
    excerpt:
      "Empowering enterprises to move from experimental AI prototypes to resilient, production-grade agentic workflows.",
    readTime: "4 min read",
    image: "/images/hero-ai-lab.jpg",
    content: [
      "TechWithJoshi Private Limited today announced the expansion of its flagship AI & Cloud Innovation Lab, dedicated to helping mid-market and enterprise organizations build safe, measurable, and production-ready AI systems.",
      "Guided by our core ethos — Where Imagination Meets Imagination — the lab pairs senior systems architects directly with client product leaders to design custom LLM copilots, RAG knowledge pipelines, and automated operations platforms.",
      "Early deployments across manufacturing, fintech, and SaaS clients have demonstrated up to 68% faster operational turnaround while maintaining strict data governance and high-craft engineering standards.",
    ],
    highlights: [
      "Dedicated Multi-Agent & RAG Engineering Pods",
      "Private VPC & On-Premise Model Deployment Support",
      "Full Observability, Evaluation & Guardrail Tooling",
    ],
  },
  {
    slug: "web3-innovation",
    tag: "PRESS RELEASE",
    date: "July 2026",
    title: "TechWithJoshi Partners with Global Enterprises on Industry 4.0 & Web3",
    excerpt:
      "Deploying verifiable supply-chain, credential, and smart manufacturing telemetry for global enterprises.",
    readTime: "3 min read",
    image: "/images/hero-studio.jpg",
    content: [
      "TechWithJoshi Private Limited has signed a multi-year strategic technology partnership to deliver verifiable telemetry and credential infrastructure across manufacturing and enterprise compliance sectors.",
      "By combining IoT sensor streams, real-time analytics dashboards, and tamper-evident audit ledgers, businesses gain end-to-end visibility from factory floor to boardroom.",
      "The initiative strengthens TechWithJoshi's global delivery footprint from our Dahod, Gujarat engineering hub.",
    ],
    highlights: [
      "Real-time ERP, MES & IoT Telemetry Integration",
      "Tamper-Evident Compliance & Certificate Auditing",
      "Global Delivery Teams from India",
    ],
  },
  {
    slug: "expansion",
    tag: "COMPANY UPDATE",
    date: "June 2026",
    title: "Expanding TechWithJoshi Academy & Talent Ecosystem Across India",
    excerpt:
      "Scaling hands-on engineering bootcamps and specialized technical recruitment to bridge the industry skill gap.",
    readTime: "3 min read",
    image: "/images/team-spotlight.jpg",
    content: [
      "Following strong demand from enterprise hiring partners, TechWithJoshi Private Limited is scaling both TWJ Academy and TWJ Talent across new regional hubs.",
      "The integrated model trains engineers on modern full-stack, AI, and cloud workflows and connects top graduates directly with vetted technology teams.",
      "Over 5,000 learners and 1,800+ placements have already been powered through this unified skill-to-career pipeline.",
    ],
    highlights: [
      "New AI & Full-Stack Cohort Tracks",
      "14-Day Average Technical Hiring Turnaround",
      "Direct Mentorship from Production Architects",
    ],
  },
];

export const JOB_ROLES: JobRole[] = [
  {
    id: "sr-nextjs-architect",
    title: "Senior Full-Stack Engineer (Next.js & TypeScript)",
    department: "Engineering",
    location: "Dahod, Gujarat / Hybrid",
    type: "Full-Time",
    experience: "4–7 Years",
    summary:
      "Architect high-performance Next.js App Router applications, design systems, and scalable Node/PostgreSQL APIs for global clients.",
    skills: ["Next.js 15", "TypeScript", "React 19", "PostgreSQL", "AWS"],
  },
  {
    id: "ai-agent-engineer",
    title: "AI Systems & LLM Agent Engineer",
    department: "AI & Data",
    location: "Dahod, Gujarat / Remote",
    type: "Full-Time",
    experience: "2–5 Years",
    summary:
      "Build production RAG pipelines, multi-agent tool-calling workflows, evaluation harnesses, and low-latency inference services.",
    skills: ["Python", "TypeScript", "LangGraph", "Vector DBs", "FastAPI"],
  },
  {
    id: "ui-ux-lead",
    title: "Lead Product & Motion UI/UX Designer",
    department: "Design & Brand",
    location: "Dahod, Gujarat / Hybrid",
    type: "Full-Time",
    experience: "3–6 Years",
    summary:
      "Craft dark-mode editorial digital experiences, interactive micro-animations, and scalable Figma design systems.",
    skills: ["Figma", "Design Systems", "Motion UI", "Prototyping"],
  },
  {
    id: "cloud-devops-eng",
    title: "Cloud & DevOps Platform Engineer",
    department: "Engineering",
    location: "Dahod, Gujarat / Remote",
    type: "Full-Time",
    experience: "3–6 Years",
    summary:
      "Design zero-downtime CI/CD pipelines, Kubernetes clusters, observability stacks, and hardened cloud infrastructure.",
    skills: ["Kubernetes", "Terraform", "AWS / GCP", "Docker", "CI/CD"],
  },
  {
    id: "tech-mentor",
    title: "Technical Mentor — Full Stack & AI",
    department: "Training & HR",
    location: "Dahod, Gujarat / On-Site",
    type: "Full-Time",
    experience: "3+ Years",
    summary:
      "Lead hands-on cohorts at TechWithJoshi Academy, review capstone architectures, and coach learners into top engineering roles.",
    skills: ["Teaching", "React / Node", "System Design", "Mentorship"],
  },
  {
    id: "tech-recruiter",
    title: "Technical Talent Partner",
    department: "Training & HR",
    location: "Dahod, Gujarat / Hybrid",
    type: "Full-Time",
    experience: "2–4 Years",
    summary:
      "Partner with engineering leaders to source, evaluate, and place high-caliber software and product talent across India & global teams.",
    skills: ["Tech Sourcing", "Stakeholder Mgmt", "Screening", "ATS"],
  },
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: "imagination-summit-2026",
    status: "Featured",
    date: "January 24, 2027",
    location: "Dahod, Gujarat & Live Stream",
    title: "Where Imagination Meets Imagination: AI & Product Summit 2027",
    category: "Annual Tech Conference",
    description:
      "Keynotes, live architecture teardowns, and hands-on workshops on agentic AI, Industry 4.0, and modern web engineering.",
    speakers: "TechWithJoshi Engineering Leadership & Guest Founders",
    image: "/images/hero-studio.jpg",
  },
  {
    id: "nextjs-perf-bootcamp",
    status: "Upcoming",
    date: "December 19, 2026",
    location: "TWJ Academy, Dahod",
    title: "Production Next.js 15 & Motion Engineering Masterclass",
    category: "Hands-on Workshop",
    description:
      "Deep dive into Server Components, streaming architectures, core web vitals optimization, and hardware-accelerated CSS motion.",
    speakers: "Frontend Architecture Team",
    image: "/images/collab-code.png",
  },
  {
    id: "growth-lab-indore",
    status: "Upcoming",
    date: "January 10, 2027",
    location: "Dahod Innovation Desk & Online",
    title: "B2B Brand & Performance Growth Playbook",
    category: "Studio Roundtable",
    description:
      "How TechWithJoshi Studio blends storytelling, conversion UX, and analytics to scale high-growth SaaS and service brands.",
    speakers: "TWJ Studio Growth Strategists",
    image: "/images/team-spotlight.jpg",
  },
  {
    id: "hackathon-2026",
    status: "Past",
    date: "October 18, 2026",
    location: "Dahod Campus",
    title: "TWJ Buildathon 2026 — 36 Hours of Applied AI",
    category: "Hackathon",
    description:
      "180+ developers and designers collaborated over 36 hours to ship 32 working AI and climate-tech prototypes.",
    speakers: "32 Winning Teams & Industry Jury",
    image: "/images/collab-office.png",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "where-imagination-meets-imagination-engineering",
    category: "AI & Engineering",
    date: "December 2026",
    readTime: "6 min read",
    author: "TechWithJoshi Architecture Desk",
    title: "Where Imagination Meets Imagination: How We Architect AI-First Products",
    excerpt:
      "Why the best software happens when founder ambition and engineering craftsmanship iterate in the same loop.",
    image: "/images/collab-ai.png",
    paragraphs: [
      "Most software projects stumble not because of bad code, but because of a translation gap between creative vision and technical execution. At TechWithJoshi Private Limited, our guiding principle—Where Imagination Meets Imagination—exists to eliminate that gap.",
      "Instead of treating discovery, design, and engineering as rigid handoffs, our multidisciplinary pods work from a shared prototype canvas from day one. Founders bring domain imagination; our engineers bring architectural imagination.",
      "Whether building an autonomous LLM workflow, an Industry 4.0 telemetry platform, or a high-converting consumer brand, rapid feedback loops ensure every sprint compounds toward real business outcomes.",
    ],
  },
  {
    slug: "reverse-engineering-design-systems-precision",
    category: "Web3 & Cloud",
    date: "November 2026",
    readTime: "5 min read",
    author: "Frontend Guild, TWJ Labs",
    title: "Designing High-Contrast Editorial Web Experiences That Still Hit 99+ Lighthouse",
    excerpt:
      "How alternating dark/light rhythm, GPU-composited keyframes, and clean component boundaries deliver cinematic speed.",
    image: "/images/collab-code.png",
    paragraphs: [
      "Modern corporate technology websites often sacrifice either visual character or runtime performance. Heavy video loops and unoptimized animation libraries cause layout shifts and sluggish mobile scrolling.",
      "By relying on semantic CSS variables, hardware-accelerated transforms, intersection-driven counter animations, and lean Next.js App Router bundles, we achieve studio-grade visual polish without bloating client JavaScript.",
    ],
  },
  {
    slug: "brand-growth-engine-b2b-tech",
    category: "Brand & Growth",
    date: "October 2026",
    readTime: "4 min read",
    author: "TWJ Studio Team",
    title: "Turning Technical Authority into Predictable Inbound Pipeline",
    excerpt:
      "A practical framework for B2B technology companies aligning brand narrative, SEO architecture, and sales enablement.",
    image: "/images/hero-studio.jpg",
    paragraphs: [
      "Great engineering deserves great storytelling. Many technology firms rely solely on referrals until growth stalls.",
      "At TechWithJoshi Studio, we pair sharp positioning with conversion-engineered web experiences and measurable acquisition campaigns so every touchpoint builds trust before the first discovery call.",
    ],
  },
  {
    slug: "bridging-skill-to-career-gap",
    category: "Careers & Skills",
    date: "September 2026",
    readTime: "5 min read",
    author: "TWJ Academy & Talent",
    title: "Why Project-Driven Bootcamps Outperform Passive Video Learning",
    excerpt:
      "Inside our unified Academy-to-Talent model that trains engineers on real codebases and places them into active product teams.",
    image: "/images/team-spotlight.jpg",
    paragraphs: [
      "Traditional curricula lag years behind production stacks. Learners memorize syntax without experiencing code reviews, debugging under deadlines, or deploying cloud services.",
      "By integrating TechWithJoshi Academy directly with active engineering pods and TechWithJoshi Talent hiring partners, learners graduate with battle-tested portfolios and clear career pathways.",
    ],
  },
];
