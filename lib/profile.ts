// Shared public facts used by the portfolio and its profile guide.
export const profile = {
  name: "Raj Vaghela",
  role: "AI Systems Engineer",
  summary: "I build the infrastructure behind AI.",
  employer: "Kordin Labs",
  roleStart: "January 2026",
  email: "vaghela.raj2581@gmail.com",
  location: "Leicester, UK",
  resume: "/cv.pdf",
  github: "https://github.com/Raj-Vaghela",
  linkedin: "https://linkedin.com/in/raj-vaghela",
} as const

export const currentWork = [
  "Built and operated multi-cloud pricing pipelines across 22 providers, with isolated ingestion, currency normalisation, stable identifiers and data-quality controls.",
  "Developed live GPU availability tracking with approximately three-minute refreshes, containerised deployment and stock alerts.",
  "Designed and evolved shared PostgreSQL/Supabase data models using migrations, materialised views, partitioning, row-level security and vector search.",
  "Engineered Go backend services, secure credential handling and access controls.",
  "Developed customer-facing software workflows, API integrations and automated security and regression tests.",
  "Built backend and AI capabilities for an infrastructure recommendation agent using LangGraph, multi-provider LLM routing, hybrid retrieval and live compute data.",
  "Developed a guarded natural-language-to-SQL assistant, an AI model catalogue and internal infrastructure dashboards; improved dashboard latency through scheduled materialised views."
] as const

export const professionalCases = [
  {
    "title": "Multi-cloud pricing data platform",
    "summary": "Unified heterogeneous cloud and GPU pricing into a consistent catalogue.",
    "details": "Designed isolated provider ingestion, deterministic identifiers, currency normalisation and data-quality validation. Automated ingestion and monitoring across 22 cloud providers.",
    "tags": [
      "Python",
      "PostgreSQL",
      "Supabase",
      "GitHub Actions"
    ]
  },
  {
    "title": "Live GPU availability",
    "summary": "Made compute availability discoverable alongside pricing.",
    "details": "Built a pluggable availability poller, containerised deployment, historical snapshots and stock notifications, with approximately three-minute refreshes.",
    "tags": [
      "Python",
      "Docker",
      "PostgreSQL",
      "Next.js"
    ]
  },
  {
    "title": "Secure backend engineering",
    "summary": "Designed reliable backend services and secure application workflows.",
    "details": "Developed Go services with secure credential handling, access controls and reliable state management, supported by automated tests.",
    "tags": [
      "Go",

      "gRPC",
      "TypeScript"
    ]
  },
  {
    "title": "AI on live infrastructure data",
    "summary": "Connected user requirements with current compute and model information.",
    "details": "Built tool-calling backend capabilities with multi-provider LLM routing, hybrid retrieval and live-catalogue recommendations, alongside a guarded natural-language-to-SQL assistant.",
    "tags": [
      "FastAPI",
      "LangGraph",
      "LiteLLM",
      "pgvector"
    ]
  },
  {
    "title": "Infrastructure dashboard performance",
    "summary": "Improved responsiveness of historical pricing analytics.",
    "details": "Moved expensive interactive aggregations into scheduled PostgreSQL materialised views, reducing dashboard query latency.",
    "tags": [
      "PostgreSQL",
      "pg_cron",
      "Flask",
      "React"
    ]
  }
] as const

export const technicalSkills = [
  "Go",
  "Python",
  "TypeScript",
  "SQL",

  "GCP",
  "Docker",



  "gRPC/Connect",
  "OpenTelemetry",
  "GitHub Actions",
  "PostgreSQL",
  "Supabase",
  "pgvector",
  "ETL",
  "LangGraph",
  "LiteLLM",
  "RAG",
  "Hybrid retrieval",
  "React",
  "Next.js",
  "FastAPI",
  "Flask",
  "Hono",
  "Playwright",
  "Vitest"
] as const

export type EarlierRole = {
  company: string
  companyLinkedIn: string
  role: string
  dates: string
  location?: string
  programme?: string
  highlights: string[]
}

export const earlierRoles: EarlierRole[] = [
  {
    company: "IBM",
    companyLinkedIn: "https://www.linkedin.com/company/ibm/",
    role: "Virtual Intern",
    dates: "Jun 2023 – Jul 2023",
    highlights: [
      "Prototyped data cleaning & visualisation in Python, cutting exploratory cycle time by ~30% on sample datasets.",
      "Evaluated classical ML models (precision/recall/AUC) and documented trade-offs for baseline selection.",
      "Automated preprocessing (imputation/encoding/scaling) into reusable snippets for consistency across notebooks.",
    ],
  },
  {
    company: "Microsoft",
    companyLinkedIn: "https://www.linkedin.com/company/microsoft/",
    role: "Virtual Intern",
    dates: "Apr 2023 – Jun 2023",
    programme: "AICTE approved Virtual Internship under the Future Ready Talent initiative",
    highlights: [
      "Explored Azure (Static Web Apps, Front Door, CDN) and deployed sample apps with CI/CD from GitHub (100% green builds).",
      "Practised Git/GitHub workflows (branching, PR reviews, issues), reducing merge conflicts on small team projects.",
      "Built mini-demos connecting Azure front ends to simple APIs with notes on cost, latency, reliability trade-offs.",
    ],
  },
  {
    company: "Direction Infosystems",
    companyLinkedIn: "https://in.linkedin.com/company/direction-infosystems",
    role: "Intern",
    dates: "Jan 2023 – Apr 2023",
    location: "Bardoli",
    highlights: [
      "Built and maintained websites using PHP, Laravel, MySQL, Bootstrap, and jQuery in a team setting.",
      "Assisted in UI design and code deployment, ensuring smooth handover and compatibility with in-house tools.",
    ],
  },
  {
    company: "Elsner Technologies Pvt. Ltd.",
    companyLinkedIn: "https://uk.linkedin.com/company/elsner-technology-pvt--ltd-",
    role: "Summer Internship",
    dates: "Jun 2022 – Jul 2022",
    location: "Ahmedabad",
    highlights: [
      "Developed a basic Android-based To-Do list app using Java.",
      "Completed foundational coding tasks while gaining exposure to agile teamwork and app development principles.",
    ],
  },
]

export const education = [
  {
    degree: "Master of Science (M.Sc.)",
    subject: "Advanced Computer Science",
    result: "Distinction",
    institution: "University of Leicester, UK",
    dates: "Jan 2024 – Jul 2025",
    modules: ["Big Data & Predictive Analytics", "C++", "Cybersecurity", "Technology & Innovation Management"],
  },
  {
    degree: "Bachelor of Engineering (B.E.)",
    subject: "Computer Science & Engineering",
    result: "8.55/10 (85.5%)",
    institution: "S.N. Patel Institute of Technology & Research Centre, India",
    dates: "Jun 2019 – Jun 2023",
    modules: ["Artificial Intelligence", "Computer Networks", "Data Mining", "Machine Learning", "Software Engineering"],
  },
] as const

export const highlights = [
  { kind: "finalist", title: "Huawei Tech Arena", detail: "Finalist (Top 8/100+ teams)" },
  { kind: "podium", title: "Cyber4Me CTF", detail: "3rd place (University of Wolverhampton)" },
  { kind: "hackathon", title: "Encode AI London '25", detail: "\"Crypto Radio\"" },
  { kind: "leadership", title: "University leadership:", detail: "Peer Mentor, Course Rep, Leicester 100 (policy review for 10,000+ students)" },
  { kind: "scholarship", title: "Scholarships:", detail: "MYSY Merit Scholarship, State Aptitude Test Winner" },
] as const

export type Project = {
  title: string
  context: string
  description: string
  details: string[]
  tags: string[]
  source?: string
  privateSource?: boolean
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: "Pattivo",
    privateSource: true,
    context: "Personal SaaS · In development",
    description: "A shift calendar and earnings tracker for people on rotating schedules.",
    details: [
      "Built a pattern builder for rotating schedules, with support for overnight shifts, breaks and multiple workplaces.",
      "Added pay-period earnings, payday forecasts and CSV exports for shift records.",
    ],
    tags: ["Next.js", "Supabase", "Stripe"],
  },
  {
    title: "Vaani",
    privateSource: true,
    context: "Personal project · Prototype",
    description: "A mobile-first AI speaking coach for English conversation, pronunciation and interview practice.",
    details: [
      "Built real-time voice conversations with WebRTC alongside speaking-test and mock interview modes.",
      "Combined voice conversations with phoneme-level pronunciation assessment and optional Gujarati explanations.",
    ],
    tags: ["TypeScript", "WebRTC", "Azure AI Speech"],
  },
  {
    title: "Bureaucrab",
    privateSource: true,
    context: "Personal project · Developer preview",
    description: "A local-first AI assistant for tracking projects, tasks and decisions across coding tools.",
    details: [
      "Built a Python dashboard and API backed by SQLite, with searchable activity and project history.",
      "Added conversation-export importers, coding-agent event ingestion and calendar-ready time blocks.",
    ],
    tags: ["Python", "SQLite", "AI workflows"],
  },
  {
    title: "Medical Screening Assistant",
    context: "MSc dissertation · 2025",
    description: "A nurse-supervised screening assistant combining symptom intake, document retrieval and voice interaction.",
    details: [
      "Built a Next.js interface with FastAPI services and PostgreSQL/pgvector retrieval over NHS, MedlinePlus and hospital documents.",
      "Integrated Whisper speech recognition, ElevenLabs speech synthesis and OCR for uploaded documents.",
      "Kept nurses in control of screening and department suggestions. This was an academic prototype, not a clinically validated system.",
    ],
    tags: ["Next.js", "FastAPI", "RAG", "pgvector", "Gemini"],
    source: "https://github.com/Raj-Vaghela/NurseChat",
  },
  {
    title: "Job Recruiter Assistant",
    context: "Personal project · 2025",
    description: "A recruiter workspace for CV ingestion, semantic candidate matching and answers linked to supporting evidence.",
    details: [
      "Designed a five-table Supabase schema and a database function for semantic profile matching.",
      "Processed CVs through background OCR and embedding jobs while keeping chat independent of document ingestion.",
      "Added a draft, preview and approval flow for SendGrid outreach, with per-recipient delivery results.",
    ],
    tags: ["Next.js", "FastAPI", "Supabase", "Gemini", "OCR"],
  },
  {
    title: "Crypto FM",
    context: "Encode AI London hackathon · 2025",
    description: "An AI radio prototype that turns cryptocurrency market data into narrated broadcasts.",
    details: [
      "Connected data collectors, analysis and radio script agents to Gemini and Google Cloud Text-to-Speech.",
      "Built a segment queue, quota-aware collection and retry/backoff handling for continuous playback.",
    ],
    tags: ["Node.js", "Express", "Gemini", "Google Cloud TTS"],
    source: "https://github.com/Raj-Vaghela/CryptoFM",
    liveUrl: "https://encode2025.vercel.app",
  },
  {
    title: "30-Day Readmission Prediction",
    context: "Machine learning project · 2024",
    description: "A reproducible classification pipeline exploring readmission risk in a dataset of over 100,000 hospital encounters.",
    details: [
      "Used pandas and scikit-learn for preprocessing, class imbalance handling and patient segmentation.",
      "Compared classification results in notebooks. The project explores predictive modelling and is not a clinical decision tool.",
    ],
    tags: ["Python", "pandas", "scikit-learn"],
    source: "https://github.com/Raj-Vaghela/Patient-Readmission-Prediction-Google-Colab",
  },
]
