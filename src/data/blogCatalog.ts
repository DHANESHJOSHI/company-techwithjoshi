export interface UnifiedBlogItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string;
  source: string;
  tags: string[];
  badgeText: "ARTICLE" | "OPEN SOURCE" | "AGENCY NEWS";
  type: "article" | "news";
  isLiveApi?: boolean;
  videoUrl?: string;
}

export const CURATED_TECH_IMAGES = [
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1516116211227-bbc1552a466c?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&auto=format&fit=crop&q=80",
];

export function getDynamicTechImage(item: { image?: string; img?: string; title?: string; id?: string }, index = 0): string {
  const candidate = item.image || item.img || "";
  if (candidate && !candidate.includes("home5-blog-img") && !candidate.includes("home3-blog")) {
    if (candidate.startsWith("http") || candidate.startsWith("/images/")) {
      return candidate;
    }
  }
  const str = (item.title || "") + (item.id || String(index));
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return CURATED_TECH_IMAGES[Math.abs(hash) % CURATED_TECH_IMAGES.length];
}

export const TECHNICAL_ARTICLES: UnifiedBlogItem[] = [
  {
    id: "art-1",
    title: "Architecting Real-Time AI Agents with Next.js and Distributed LLMs",
    slug: "architecting-real-time-ai-agents-nextjs-distributed-llms",
    category: "Artificial Intelligence",
    date: "Dec 18, 2026",
    readTime: "7 min read",
    author: "TechWithJoshi Architecture Desk",
    image: "/images/collab-ai.png",
    excerpt:
      "How TechWithJoshi Private Limited engineers sub-second agentic pipelines combining streaming tool calls, semantic memory, and deterministic guardrails.",
    source: "TechWithJoshi Engineering",
    tags: ["AI Agents", "Next.js", "Distributed LLMs", "RAG"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">⚡</div>
        <p class="lead-text">Production AI systems succeed when model reasoning is bounded by deterministic API contracts, rolling context budgets, and verifiable execution telemetry.</p>
      </div>
      <h3><span class="heading-num">01</span> Event-Driven Orchestration Over Brittle Prompts</h3>
      <p>Instead of chaining opaque prompts, our engineering pods model every workflow as typed state transitions with strict schema validation at each boundary.</p>
      <ul class="article-list">
        <li><strong>Multi-Model Fallback Routing:</strong> Automatic failover between primary reasoning models and fast specialized evaluators guarantees uptime under API spikes.</li>
        <li><strong>Rolling Token Windows:</strong> Context compressors preserve active task constraints and qualified user metadata while staying well within latency budgets.</li>
        <li><strong>Human-in-the-Loop Escalation:</strong> High-priority intent signals automatically route qualified leads and system alerts directly to engineering leadership.</li>
      </ul>
      <div class="code-window">
        <div class="code-header">
          <div class="code-dots"><span class="code-dot red"></span><span class="code-dot yellow"></span><span class="code-dot green"></span></div>
          <span class="code-title">agent-orchestrator.ts</span>
          <span class="code-badge">Architecture</span>
        </div>
        <pre><span class="token-keyword">export async function</span> <span class="token-type">routeInference</span>(turnHistory) {
  <span class="token-comment">// Bounded rolling context + deterministic provider cascade</span>
  <span class="token-keyword">const</span> window = trimToTokenBudget(turnHistory, <span class="token-string">3500</span>);
  <span class="token-keyword">return</span> cascadeProviders(window, [<span class="token-string">"primary-reasoning"</span>, <span class="token-string">"fast-fallback"</span>]);
}</pre>
      </div>
      <div class="article-takeaway">
        <div class="takeaway-badge">Engineering Takeaway</div>
        <p>Where Imagination Meets Imagination: pairing ambitious AI product vision with resilient distributed systems turns demos into revenue-grade infrastructure.</p>
      </div>
    `,
  },
  {
    id: "art-2",
    title: "Zero-Downtime Cloud Migration: Kubernetes Strategies for High-Scale SaaS",
    slug: "zero-downtime-cloud-migration-kubernetes-high-scale-saas",
    category: "Cloud & DevOps",
    date: "Dec 04, 2026",
    readTime: "6 min read",
    author: "TWJ Cloud Reliability Guild",
    image: CURATED_TECH_IMAGES[4],
    excerpt:
      "Blue/green Kubernetes traffic shifting, automated health probes, and schema-safe database migrations for zero-downtime enterprise SaaS.",
    source: "TechWithJoshi Engineering",
    tags: ["Kubernetes", "DevOps", "Blue-Green", "Cloud"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">☁️</div>
        <p class="lead-text">High-velocity engineering teams deploy dozens of times a day without maintenance windows by treating infrastructure rollouts as automated, reversible state machines.</p>
      </div>
      <h3><span class="heading-num">01</span> Progressive Canary &amp; Blue/Green Routing</h3>
      <p>Every production release validates readiness probes, p95 latency thresholds, and error budgets before shifting 100% of ingress traffic.</p>
      <ul class="article-list">
        <li><strong>Expand-and-Contract Schemas:</strong> Database migrations deploy backward-compatible columns first so legacy and canary pods coexist safely.</li>
        <li><strong>Automated Rollback Triggers:</strong> Real-time OpenTelemetry alerts snap traffic back within seconds if error rates drift above baseline.</li>
      </ul>
    `,
  },
  {
    id: "art-3",
    title: "Modern Web Performance: Optimizing Full-Stack React Apps & Core Web Vitals",
    slug: "modern-web-performance-full-stack-react-core-web-vitals",
    category: "Web Development",
    date: "Nov 21, 2026",
    readTime: "5 min read",
    author: "Frontend Guild, TWJ Labs",
    image: "/images/collab-code.png",
    excerpt:
      "How alternating editorial contrast, GPU-composited shaders, and lean Next.js App Router boundaries hit 99+ Lighthouse without sacrificing 3D interactivity.",
    source: "TechWithJoshi Engineering",
    tags: ["Next.js 15", "Three.js", "WebGL", "Performance"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">🚀</div>
        <p class="lead-text">Awwwards-grade spatial storytelling and sub-second first contentful paint coexist when WebGL scenes load lazily below critical above-the-fold typography.</p>
      </div>
      <h3><span class="heading-num">01</span> GPU-Composited Motion Over Layout Thrashing</h3>
      <p>Keeping animations restricted to compositor transforms, opacity, and custom fragment shaders ensures buttery 60fps interaction on desktop and mobile alike.</p>
    `,
  },
  {
    id: "art-4",
    title: "Building Scalable Vector Databases for Enterprise RAG & Generative AI",
    slug: "building-scalable-vector-databases-enterprise-rag",
    category: "Data Engineering",
    date: "Nov 09, 2026",
    readTime: "6 min read",
    author: "TWJ Data & AI Systems",
    image: CURATED_TECH_IMAGES[3],
    excerpt:
      "Hybrid BM25 + dense vector indexing, tenant isolation, and citation verification for trustworthy enterprise knowledge search.",
    source: "TechWithJoshi Engineering",
    tags: ["Vector DB", "Enterprise RAG", "Search", "Security"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">🧠</div>
        <p class="lead-text">Accurate enterprise RAG combines semantic vector similarity with exact lexical matching and strict per-tenant metadata filters.</p>
      </div>
      <h3><span class="heading-num">01</span> Hybrid Retrieval &amp; Reranking</h3>
      <p>Cross-encoder rerankers prune noisy chunks before context reaches the synthesis model, cutting hallucinations dramatically while lowering token cost.</p>
    `,
  },
  {
    id: "art-5",
    title: "Implementing Zero Trust Security in Cloud-Native Web Applications",
    slug: "implementing-zero-trust-security-cloud-native-web-apps",
    category: "Cybersecurity",
    date: "Oct 26, 2026",
    readTime: "6 min read",
    author: "TWJ DevSecOps Desk",
    image: CURATED_TECH_IMAGES[9],
    excerpt:
      "Cryptographic workload identity, mTLS meshes, short-lived credentials, and API rate-limiting patterns for modern SaaS platforms.",
    source: "TechWithJoshi Engineering",
    tags: ["Zero Trust", "DevSecOps", "mTLS", "SOC2"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">🛡️</div>
        <p class="lead-text">Zero Trust eliminates implicit network trust: every request across microservices and client gateways is authenticated, authorized, and audited.</p>
      </div>
      <h3><span class="heading-num">01</span> Defense in Depth Across API Gateways</h3>
      <p>Combine short-lived JWT assertions, strict Content-Security-Policy headers, and secret rotation workflows across CI/CD pipelines.</p>
    `,
  },
  {
    id: "art-6",
    title: "Why Project-Driven Bootcamps Outperform Passive Video Learning",
    slug: "bridging-skill-to-career-gap-academy-talent",
    category: "Careers & Skills",
    date: "Oct 12, 2026",
    readTime: "5 min read",
    author: "TWJ Academy & Talent",
    image: "/images/team-spotlight.jpg",
    excerpt:
      "Inside our unified Academy-to-Talent model training engineers on live production codebases and placing them into product teams.",
    source: "TechWithJoshi Academy",
    tags: ["Careers", "Engineering Pods", "Mentorship"],
    badgeText: "ARTICLE",
    type: "article",
    content: `
      <div class="article-lead-card">
        <div class="lead-icon">🎓</div>
        <p class="lead-text">By connecting TechWithJoshi Academy directly to active product pods and hiring partners, learners graduate with real shipping discipline.</p>
      </div>
      <h3><span class="heading-num">01</span> Production Code Reviews Over Passive Lectures</h3>
      <p>Cohorts practice clean Git branching, architectural documentation, observability debugging, and full-stack delivery from week one.</p>
    `,
  },
];

export const AGENCY_AND_FALLBACK_NEWS: UnifiedBlogItem[] = [
  {
    id: "news-twj-1",
    title: "TechWithJoshi Launches Autonomous AI Multi-Agent Architecture Practice",
    slug: "techwithjoshi-launches-autonomous-ai-practice",
    category: "AGENCY NEWS",
    date: "Dec 2026",
    readTime: "5 min read",
    author: "TechWithJoshi Newsroom",
    image: "/images/collab-ai.png",
    excerpt:
      "Our specialized enterprise AI division now delivers custom multi-agent reasoning systems, local RAG data pipelines, and sub-second LLM inference.",
    source: "TechWithJoshi Newsroom",
    tags: ["AI", "Enterprise", "Agents"],
    badgeText: "AGENCY NEWS",
    type: "news",
    isLiveApi: false,
    content: `
      <p class="article-lead-card"><span class="lead-icon">🤖</span><span class="lead-text">TechWithJoshi Private Limited has expanded its core engineering offerings to include dedicated Autonomous AI Multi-Agent Systems for global startups and enterprises.</span></p>
      <p>Organizations can now deploy secure, sandboxed reasoning agents integrated directly with their operational databases, CRM workflows, and real-time analytics dashboards.</p>
    `,
  },
  {
    id: "news-fallback-1",
    title: "Kubernetes 1.32 Released with Enhanced AI/ML Workload Scheduling",
    slug: "kubernetes-1-32-enhanced-ai-workload-scheduling",
    category: "Cloud & DevOps",
    date: "Sep 2, 2026",
    readTime: "6 min read",
    author: "Cloud Native Computing Foundation",
    image: CURATED_TECH_IMAGES[4],
    excerpt:
      "Dynamic Resource Allocation (DRA) enhancements tailored for low-latency GPU inference clusters and multi-node training pipelines.",
    source: "Cloud Native Foundation",
    tags: ["Kubernetes", "DevOps", "AI", "Cloud"],
    badgeText: "OPEN SOURCE",
    type: "news",
    isLiveApi: true,
    content: `
      <p class="article-lead-card"><span class="lead-icon">⚙️</span><span class="lead-text">Kubernetes 1.32 introduces fine-grained Dynamic Resource Allocation (DRA) so pods can request exact GPU memory partitions and interconnect topologies.</span></p>
      <h3>In-Place Pod Vertical Autoscaling</h3>
      <p>Stateful AI workloads resize CPU and memory envelopes dynamically without destructive pod restarts.</p>
    `,
  },
  {
    id: "news-fallback-2",
    title: "Next.js 15 Deep-Dive: Turbopack Production Engine & React 19 Alignment",
    slug: "nextjs-15-deep-dive-turbopack-production-engine",
    category: "Web Engineering",
    date: "Sep 1, 2026",
    readTime: "7 min read",
    author: "Open Source Web Team",
    image: CURATED_TECH_IMAGES[5],
    excerpt:
      "Architectural insights into how modern React Server Components and partial prerendering cut TTFB across global edge networks.",
    source: "Vercel Open Source",
    tags: ["NextJS", "React19", "Turbopack", "WebDev"],
    badgeText: "OPEN SOURCE",
    type: "news",
    isLiveApi: true,
    content: `
      <p class="article-lead-card"><span class="lead-icon">⚡</span><span class="lead-text">Next.js 15 stabilizes Turbopack and aligns seamlessly with React 19 async primitives to shrink client bundles and accelerate iteration speed.</span></p>
      <p>Server-first streaming combined with interactive WebGL islands allows rich studio websites to load instantaneously.</p>
    `,
  },
  {
    id: "news-fallback-3",
    title: "Zero-Trust Architecture Standard Enforced for Cloud Microservices",
    slug: "zero-trust-architecture-standard-enforced-microservices",
    category: "Cyber Security",
    date: "Aug 29, 2026",
    readTime: "6 min read",
    author: "InfoSec Engineering",
    image: CURATED_TECH_IMAGES[9],
    excerpt:
      "Modern security standards mandate mutual TLS (mTLS) and short-lived cryptographic SPIFFE/SPIRE identities across container meshes.",
    source: "Open Source Security Foundation",
    tags: ["Security", "ZeroTrust", "mTLS", "DevSecOps"],
    badgeText: "OPEN SOURCE",
    type: "news",
    isLiveApi: true,
    content: `
      <p class="article-lead-card"><span class="lead-icon">🔒</span><span class="lead-text">Zero Trust has moved from perimeter gateways straight into service meshes with cryptographic workload attestation on every request.</span></p>
      <p>Short-lived X.509 certificates eliminate static shared secrets between distributed backend pods.</p>
    `,
  },
];
