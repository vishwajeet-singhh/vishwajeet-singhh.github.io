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
    {value: "25+", label: " REST APIs", detail: "built and maintained"},
    {value: "~95%", label: "Shorter pipeline runtime", detail: "on datasets of 100k+ tables"},
    {value: "500+", label: "Users and B2B tenants", detail: "on the licensing service"},
];

export type ContributionGroup = {
    title: string;
    points: string[];
};

export type Role = {
    title: string;
    company: string;
    period: string;
    location: string;
    summary: string;
    points: string[];
    groups?: ContributionGroup[];
};

export const ROLES: Role[] = [
    {
        title: "Software Engineer",
        company: "Maya Data Privacy",
        period: "Jan 2024 – Present",
        location: "Remote",
        summary: "Working on backend product features in a team of around 20 people.",
        points: [],
        groups: [
            {
                title: "Licensing service · end-to-end ownership",
                points: [
                    "Built and maintained the licensing service and internal generation UI as its **sole developer**, supporting **500+ SaaS users and B2B tenants**, with versioned APIs, domain/user configuration, duration presets, API-version selection and JSON preview/copy/download.",
                    "Implemented **RSA/SHA-256 digital signatures**, PEM key loading and public-key verification for licence authenticity and integrity, with signed JSON downloads, domain checks, UTC expiry handling, upload/startup validation, scheduled expiry checks, gateway enforcement and synchronised licence-state updates.",
                    "Connected licence installation to transactional organisation/user provisioning, existing role assignment, licensed user limits and forced initial-password reset; added digitally signed usage audit reports aggregating licensing-period metrics across backend products.",
                ],
            },
            {
                title: "APIs, databases & batch processing",
                points: [
                    "Built and operated **25+ production REST APIs** using Java and Spring Boot, integrating PostgreSQL, Oracle and HANA.",
                    "Reduced pipeline runtime by **~95%** on **100k+ table datasets** by moving filtering and sampling into SQL and tuning concurrent processing and connection pools.",
                    "Added job-scoped HikariCP connection pooling with credential-based reuse, configurable limits and cleanup after processing.",
                    "Improved bulk-insert performance by **~50%** by temporarily disabling active database triggers and keeping persistent records for restoration after processing.",
                    "Contributed transformation logic and Spring Batch flow handling to ETL workflows, including IP, URL and multilingual email processing with tests.",
                    "Implemented Kafka producers and consumers for asynchronous backup and utility-processing jobs using Spring Kafka.",
                    "Added concurrent table processing and background-job handling, including completion/failure status updates and stale-job cleanup.",
                ],
            },
            {
                title: "AI services & distributed rate limiting",
                points: [
                    "Implemented Redis-backed distributed request and token limits across **3 AI providers** using sliding windows and atomic Lua scripts, with token-budget reservation, usage reconciliation and per-user fair-share checks under load.",
                    "Added validated per-model quota configuration, usage events and an internal usage API; handled provider throttling with model cooldowns, HTTP 429 responses and retry timing.",
                ],
            },
            {
                title: "Service integrations & bulk operations",
                points: [
                    "Added user- and organisation-scoped settings and default-project resolution; enhanced bulk configuration edits/deletes with stable filtered selection, composite-key deduplication, bounded requests and pagination-safe deletion.",
                    "Added asynchronous file-job completion/failure callbacks, output handoff and project-context propagation; implemented IBAN and credit-card checksum validation, improved phone-number matching and updated spaCy model loading.",
                ],
            },
            {
                title: "Authentication & user onboarding",
                points: [
                    "Integrated Microsoft OAuth2 sign-in with local account creation, existing role assignment and JWT issuance, and corrected access-token expiry after refresh.",
                    "Added registration email OTP verification with expiry, pending-state cleanup and resend cooldowns/limits; extended organisation-controlled OTP login and password-reset flows.",
                ],
            },
            {
                title: "Developer tooling & delivery",
                points: [
                    "Built and deployed Helix across my GitHub organisation, reducing PR review turnaround by **50%**, with authenticated webhooks, GitHub App authentication and review API integration.",
                    "Processed reviews asynchronously and validated inline feedback from local Ollama output against pull-request diffs; added Docker packaging and multi-architecture image build/publish workflows.",
                ],
            },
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
