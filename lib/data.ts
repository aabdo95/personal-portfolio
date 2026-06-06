/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * Edit this file to update the site copy, projects, experience, skills, and links.
 * The AI chatbot's knowledge (lib/persona.ts) is also derived from here, so keeping
 * this accurate keeps the assistant accurate.
 */

export const site = {
  // No custom domain yet — update this one constant when you buy one.
  url: "https://abdelrahman-ahmed.vercel.app",
  title: "Abdelrahman Ahmed — AI/ML Engineer & Quant-in-training",
  description:
    "Second-year Computer Science student at the University of Leeds (First Class) focused on AI/ML engineering and quantitative finance. Based in Abu Dhabi.",
  // Optional Formspree form ID (e.g. "xmyzabcd"). Leave empty to show the form in a
  // graceful "not configured" state instead of faking a submit.
  formspreeId: "",
} as const;

export const profile = {
  name: "Abdelrahman Ahmed",
  firstName: "Abdelrahman",
  positioning: "AI/ML Engineer & Quant-in-training",
  location: "Abu Dhabi, UAE",
  languages: ["Arabic (native)", "English (fluent)"],
  education: {
    degree: "BSc Computer Science",
    school: "University of Leeds",
    standing: "First Class standing",
    year: "Second year",
  },
  // Short, sharp bio — no filler.
  bio: [
    "I'm a second-year Computer Science student at the University of Leeds, holding First Class standing, building toward a career at the intersection of AI/ML engineering and quantitative finance.",
    "I like problems where models meet markets: turning messy real-world data into systems that make calibrated, defensible decisions. Recently that's meant shipping a production retrieval-augmented generation app for a finance client, and building a World Cup forecasting engine on a Dixon-Coles + gradient-boosting ensemble.",
    "Based in Abu Dhabi and fluent in Arabic and English, I'm equally comfortable in a research notebook and a production deployment pipeline.",
  ],
  links: {
    github: "https://github.com/aabdo95",
    linkedin: "https://www.linkedin.com/in/abdelaahmed/",
    email: "hafez_123@outlook.com",
    cv: "/cv.pdf",
  },
} as const;

export type Experience = {
  role: string;
  org: string;
  location?: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Intern",
    org: "Al Wathba National Insurance Co. (AWNIC)",
    location: "Abu Dhabi, UAE",
    period: "Jun 2026 — Present",
    current: true,
    summary:
      "Applying AI/ML to insurance workflows — document understanding, automation, and decision support.",
    highlights: [
      "Building AI-assisted tooling on top of real insurance data and processes.",
      "Working across data, modelling, and deployment to move ideas into production.",
    ],
    tags: ["AI/ML", "Python", "Automation"],
  },
  {
    role: "IT & Security Intern",
    org: "KPMG Lower Gulf",
    location: "UAE",
    period: "2025",
    summary:
      "Sat at the intersection of data engineering, automation, and IT audit on client engagements.",
    highlights: [
      "Built SQL data pipelines to consolidate and clean financial datasets.",
      "Automated recurring financial reporting, cutting manual effort and error.",
      "Contributed to IT audit work — controls testing and security review.",
    ],
    tags: ["SQL", "Data Pipelines", "Automation", "IT Audit"],
  },
  {
    role: "Independent Build",
    org: "Production RAG application — finance client",
    period: "2025",
    summary:
      "Designed, built, and shipped a production retrieval-augmented generation app for a finance client.",
    highlights: [
      "End-to-end RAG pipeline: ingestion, chunking, embeddings, retrieval, and grounded generation.",
      "Built with LangChain and deployed for real users, with attention to accuracy and cost.",
    ],
    tags: ["RAG", "LangChain", "LLMs", "Deployment"],
  },
];

export type Project = {
  name: string;
  blurb: string; // problem -> impact, one line
  description: string; // slightly longer for hover / detail
  tags: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  status?: "live" | "wip";
  // Optional metric chips shown on the card.
  metrics?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    name: "WC2026 Predictor",
    featured: true,
    status: "live",
    blurb:
      "Forecasting the FIFA World Cup 2026 — a hybrid statistical + ML engine that simulates the whole tournament.",
    description:
      "End-to-end forecasting system blending a Dixon-Coles Poisson model with a gradient-boosted ensemble (XGBoost / LightGBM / CatBoost), then running 50,000 Monte Carlo tournament simulations to estimate every team's odds of advancing. 49 engineered features (ELO, head-to-head, squad value, recent form) with SHAP explanations and market-informed blending. FastAPI backend, React + Tailwind dashboard.",
    tags: ["Python", "XGBoost", "Monte Carlo", "FastAPI", "React", "SHAP"],
    metrics: [
      { label: "Sims", value: "50k" },
      { label: "Features", value: "49" },
      { label: "Test acc.", value: "60.1%" },
    ],
    links: [
      { label: "Live demo", href: "https://wc2026-predictor.vercel.app" },
      { label: "Source", href: "https://github.com/aabdo95/wc2026-predictor" },
    ],
  },
  {
    name: "Flight Booking System",
    status: "live",
    blurb:
      "A full-stack flight search & booking application with a clean reservation flow.",
    description:
      "A flight booking platform covering search, seat/fare selection, and the booking lifecycle, backed by a relational schema and a typed application layer. Built to practise real-world transactional design and a polished end-to-end user flow.",
    // TODO(Abdelrahman): drop in the real stack + repo/demo link when ready.
    tags: ["Java", "SQL", "Full-stack"],
    links: [{ label: "GitHub", href: "https://github.com/aabdo95" }],
  },
  {
    name: "In progress",
    status: "wip",
    blurb: "Something new is being built — check back soon.",
    description:
      "A new project is currently in development and will be featured here once it's ready to show.",
    tags: ["Coming soon"],
    links: [],
  },
];

export type SkillGroup = {
  label: string;
  accent: "violet" | "cyan";
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    accent: "violet",
    skills: ["Python", "SQL", "Java", "Kotlin", "C"],
  },
  {
    label: "ML & Data",
    accent: "cyan",
    skills: ["NumPy", "Pandas", "scikit-learn", "LangChain"],
  },
  {
    label: "DevOps & Cloud",
    accent: "violet",
    skills: [
      "GitHub Actions",
      "GitLab CI",
      "Terraform",
      "Nginx",
      "AWS (EC2 · S3 · IAM)",
    ],
  },
];

// Suggested starter questions shown as chips in the chatbot.
export const starterQuestions = [
  "What's his strongest project?",
  "Does he have quant experience?",
  "Tell me about the RAG app",
  "What's his tech stack?",
];

// Anchored nav items.
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
