// Shared profile and portfolio copy. Platform numbers come from
// stats.json, which scripts/fetch-stats.mjs regenerates on every deploy.
// Copy is British English (organisation, licence, normalised).

export const PROFILE = {
    name: "Vishwajeet Pratap Singh",
    shortName: "Vishwajeet Singh",
    role: "Backend Developer",
    // Mono tag under the name in the header.
    focus: "Java · Spring Boot",
    company: "Maya Data Privacy",
    location: "India · Remote",
    email: "vishwajeet.sage@gmail.com",
    // Single source of truth for the resume link.
    resumeUrl: "https://drive.google.com/file/d/1zdu-Cr772mH3U8AMBPDTvFojiuFG4gsj/view?usp=drive_link",
    githubUrl: "https://github.com/vishwajeet-singhh",
    linkedinUrl: "https://www.linkedin.com/in/vishwajeetsage/",
} as const;

export const ABOUT = [
    "I build APIs and backend services from scratch, integrate them with other services and databases, and maintain them after release. My work includes debugging, performance improvements and deployment.",
    "I've worked on authentication flows, database integrations, Kafka messaging, background jobs, ETL workflows and Redis-backed rate limiting. I also independently built and maintain the licensing service and its internal generation UI.",
    "I'm continuing to build my understanding of design patterns and system design. I enjoy working through practical problems, learning from feedback and finding simpler ways to write and maintain code.",
] as const;

export const ENGINEERING_FOCUS = [
    {title: "APIs & backend services", detail: "REST APIs, service integrations and product features."},
    {title: "Databases & batch processing", detail: "SQL optimisation, connection pooling and ETL workflow contributions."},
    {title: "Async & concurrent processing", detail: "Kafka messaging, background jobs, thread pools and Redis-backed rate limiting."},
    {title: "Authentication & licensing", detail: "OAuth2 integration, OTP verification and RSA-signed licences."},
] as const;

export type Highlight = {
    value: string;
    label: string;
    detail: string;
};

export const HIGHLIGHTS: Highlight[] = [
    {value: "25+", label: "Production REST APIs", detail: "in Spring Boot and JPA/Hibernate"},
    {value: "15", label: "Scrum Master", detail: "engineers on the team, alongside backend work"},
];

export type Role = {
    title: string;
    company: string;
    period: string;
    location: string;
    summary: string;
    points: string[];
};

export const ROLES: Role[] = [
    {
        title: "Software Engineer",
        company: "Maya Data Privacy",
        period: "Jan 2024 – Present",
        location: "Remote",
        summary: "Irish product startup. Anonymises personal data in enterprise databases for 10 clients. 15 engineers.",
        points: [
            "Cut PII discovery runtime on databases with 100k+ tables from 72 to 1.5 hours (48x faster) by moving filtering and sampling into SQL and scanning tables in parallel with ExecutorService and HikariCP.",
            "Designed and built, as the only developer, the RSA-signed licensing service for on-premise deployments, used by 10 enterprise clients and 30+ PoCs. Built its validation API and a versioned generation API (v1 and v2). The product verifies licenses with the public key and enforces expiry.",
            "Designed and built a permission-aware RAG module end to end with Spring AI: SharePoint sync via Microsoft Graph, Apache Tika extraction, in-JVM ONNX embeddings, pgvector semantic search and its REST APIs. Users only see documents they can open in SharePoint.",
            "Delivered 25+ production REST APIs in Spring Boot and JPA/Hibernate for backup job control and workflow, user management and licensing.",
            "Built a Redis sliding-window rate limiter for LLM APIs (OpenAI, Anthropic, Gemini) with per-user request and token limits, so no single user can drain the shared quota. Usage is logged for audits.",
            "Moved backup and anonymisation to Kafka-based async jobs, with REST APIs for job control and status tracking. Runs 50+ jobs a day across SaaS and on-prem, so long jobs no longer block API calls.",
            "Implemented sign-in and access control: Microsoft Entra ID (OAuth 2.0), email OTP, JWT sessions and role-based access control (RBAC) across 5 roles.",
            "Reduced SAP HANA bulk-insert time for 10M rows from 4 to 2.5 hours by disabling triggers during loads, with a journal that restores triggers safely after a crash.",
            "Scrum Master for the 15-engineer team, alongside full-time backend work. Ran sprints, reviewed backend pull requests and mentored multiple interns.",
        ],
    },
    {
        title: "Software Engineer Intern",
        company: "Maya Data Privacy",
        period: "Dec 2023",
        location: "Remote",
        summary: "Worked with a live product codebase, team Git workflows and coding conventions.",
        points: [],
    },
];

export const ROLE_STACK = [
    "Java", "Python", "Spring Boot", "Spring Security", "Spring Batch", "Spring Kafka", "Flask", "PostgreSQL", "Oracle", "HANA", "JDBC", "Hibernate", "HikariCP", "SQLAlchemy", "Alembic", "Redis", "Apache Kafka", "Lua", "JUnit", "Mockito", "Git", "GitHub", "GitHub Actions", "Docker",
];

export const EDUCATION = {
    degree: "B.Tech",
    school: "Techno India University",
    location: "Kolkata",
    score: "CGPA 8.64 / 10",
    year: "Jul 2023",
};

export type StackGroup = {
    title: string;
    items: string[];
};

// Concrete skills from the CV, including tools demonstrated in its experience and project entries.
export const STACK: StackGroup[] = [
    {
        title: "Languages",
        items: ["Java", "Python", "SQL"],
    },
    {
        title: "Backend & APIs",
        items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Spring Batch", "Flask", "REST APIs", "Microservices", "Webhooks", "OAuth2", "JWT", "RBAC"],
    },
    {
        title: "Data & messaging",
        items: ["PostgreSQL", "Oracle", "HANA", "Redis", "Apache Kafka", "Spring Kafka", "JDBC", "Hibernate", "HikariCP", "SQLAlchemy", "Alembic"],
    },
    {
        title: "Cloud & deployment",
        items: ["Linux", "Docker", "GCP", "Nginx", "GitHub Actions"],
    },
    {
        title: "Build, testing & tools",
        items: ["Git", "GitHub", "Maven", "Gradle", "JUnit", "Mockito", "Postman", "Lombok", "Log4j2"],
    },
    {
        title: "Backend concepts",
        items: ["ETL workflows", "Batch processing", "Event-driven processing", "Asynchronous jobs", "Concurrency", "SQL optimisation", "Connection pooling", "Distributed rate limiting", "Pagination & deduplication", "Digital signatures (RSA/SHA-256)", "PEM key handling"],
    },
];

export type FlowNode = {
    title: string;
    note: string;
    /** primary: the service itself; secondary: a store or model; plain: anything outside it. */
    tone?: "primary" | "secondary" | "plain";
};

export type Project = {
    id: string;
    name: string;
    tagline: string;
    url: string;
    /** Mono label above the diagram, e.g. "Self-hosted PR review". */
    topology: string;
    badge: string;
    flow: FlowNode[];
    flowCaption: string;
    /** Measured outcome, shown after "Result:" on the card; omit when there is none. */
    result?: string;
    /** One-sentence card summary; the full description is in the case-study dialog. */
    summary: string;
    description: string[];
    points: string[];
    stack: string[];
    /** How a project decides what to do next, shown in the case study. */
    strategy?: Strategy;
};

export type Strategy = {
    title: string;
    steps: { label: string; value: string; detail: string; tone: "hard" | "medium" | "easy" | "primary" }[];
    note: string;
};

export const PROJECTS: Project[] = [
    // Same order as before: LeetVise is the featured project.
    {
        id: "leetvise",
        name: "LeetVise",
        tagline: "Spaced-repetition LeetCode revision",
        url: "https://github.com/vishwajeet-singhh/LeetVise",
        topology: "Local revision tool",
        badge: "Runs locally",
        flow: [
            {title: "LeetCode", note: "REST + GraphQL APIs"},
            {title: "LeetVise", note: "Sync, revision & insights", tone: "primary"},
            {title: "Excel workbook", note: "History + daily backups", tone: "secondary"},
        ],
        flowCaption: "LeetVise syncs LeetCode history to a local Excel workbook, then uses it to schedule reviews and show insights.",
        result: "Flags unrevised topics and what needs review",
        summary: "Picks which solved problem to redo next, schedules the next review from how the re-solve went, and shows recurring mistakes.",
        description: [
            "I built LeetVise to organise revision of solved LeetCode problems and understand recurring mistakes. It runs locally, with problem, submission and revision history stored in an editable Excel workbook.",
        ],
        points: [
            "Schedules reviews through spaced repetition: after each re-solve you rate it Again, Hard, Good or Easy, which sets the next review from tomorrow up to 180 days out.",
            "Picks the next problem by weighted random choice: due problems are 3× likelier, and problems rated low, untouched for long or that took several failed attempts come up more often.",
            "Shows topic strengths and weaknesses from accuracy, revision recall, freshness and difficulty, plus mistake patterns such as wrong answers, TLEs and runtime errors.",
            "Synchronises LeetCode data through REST and GraphQL APIs, with pagination, incremental updates, submission deduplication, request pacing and retry handling.",
            "Uses Apache POI for Excel storage, with synchronised access, atomic file replacement and daily backups.",
        ],
        stack: ["Java 21", "Spring Boot", "Apache POI", "JavaScript", "Maven"],
        strategy: {
            title: "Revision strategy · spaced repetition",
            steps: [
                {label: "Again", value: "1 day", detail: "restart", tone: "hard"},
                {label: "Hard", value: "×1.2", detail: "min 3 days", tone: "medium"},
                {label: "Good", value: "×2", detail: "min 7 days", tone: "easy"},
                {label: "Easy", value: "×3", detail: "min 14 days", tone: "primary"},
            ],
            note: "Next review = last interval × rating, capped at 180 days. Unrevised problems fall due a week after solving.",
        },
    },
    {
        id: "helix",
        name: "Helix",
        tagline: "Self-hosted AI pull-request reviewer",
        url: "https://github.com/vishwajeet-singhh/helix",
        topology: "Self-hosted PR review",
        badge: "Public Docker image",
        flow: [
            {title: "GitHub", note: "pull_request webhook"},
            {title: "Helix", note: "Async review service", tone: "primary"},
            {title: "Ollama", note: "Local model inference", tone: "secondary"},
            {title: "PR review", note: "Verdict + inline comments"},
        ],
        flowCaption: "Reviews run through a local Ollama model on your server.",
        result: "Reduced PR review turnaround by 50%",
        summary: "Automates pull-request reviews on GitHub. Runs on your own infrastructure and is available as a public Docker image.",
        description: [
            "I built Helix to automate pull-request reviews on GitHub. It runs on your own infrastructure and is available as a public Docker image.",
            "Reduced PR review turnaround by 50% after deploying it across my GitHub organisation.",
        ],
        points: [
            "Verifies GitHub webhook signatures, returns 202 Accepted and processes reviews asynchronously.",
            "Posts one review with a verdict and inline comments for warning and critical findings.",
            "Connects through a GitHub App and uses a configurable local model served by Ollama.",
        ],
        stack: ["Java", "Spring Boot", "Maven", "Docker", "GitHub App", "Webhooks", "Ollama", "LLM", "Nginx", "GCP"],
    },
];
