import {ArrowRight, Mail} from "lucide-react";
import FlowDiagram from "@/components/FlowDiagram";
import {GitHubIcon, LinkedInIcon} from "@/components/icons";
import {HIGHLIGHTS, type FlowNode, PROFILE, ROLES} from "@/data/profile";
import {useStats} from "@/lib/live-stats";
import {availablePlatforms, formatNumber, formatPlatformNames, totalSolved} from "@/lib/stats";

// Tools named in the experience section and on the CV.
const CORE_STACK: FlowNode[] = [
    {title: "REST API", note: ""},
    {title: "Spring Boot", note: "", tone: "primary"},
    {title: "Kafka", note: "", tone: "secondary"},
    {title: "PostgreSQL", note: ""},
];

// Value colours follow the design: cobalt, teal, then ink.
const VALUE_COLORS = ["text-primary", "text-secondary", "text-on-surface", "text-on-surface"];

const Hero = () => {
    const {stats} = useStats();
    const platforms = availablePlatforms(stats);
    const highlights = [...HIGHLIGHTS, {
        value: platforms.length ? formatNumber(totalSolved(stats).total) : "—",
        label: "Problems solved",
        detail: platforms.length ? `on ${formatPlatformNames(platforms)}` : "coding profiles",
    }];

    return (
        <section id="top" aria-labelledby="hero-title" className="page-container pb-16 pt-12 md:pb-20 md:pt-20">
            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
                <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                    <p className="inline-flex items-center gap-gutter-sm self-start rounded-full border border-outline-subtle bg-secondary-soft px-3.5 py-1.5">
                        <span className="inline-block h-2 w-2 rounded-full bg-secondary" aria-hidden="true"/>
                        <span className="font-mono text-mono-sm text-on-secondary-soft">
                            {ROLES[0].title} · {PROFILE.company}
                        </span>
                    </p>

                    <h1 id="hero-title" className="font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                        {PROFILE.name}
                    </h1>

                    <p className="max-w-prose text-body-lg text-on-surface-muted">
                        {PROFILE.role} with ~3 years of experience building and improving backend services with
                        Java, Python, Spring Boot, REST APIs, microservices and databases.
                    </p>

                    <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                        <a href="#contact" className="btn-primary">
                            Get in touch
                            <ArrowRight size={18} aria-hidden="true"/>
                        </a>
                        <a href="#work" className="btn-secondary">Explore selected work</a>
                    </div>

                    <ul className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm border-t border-outline-subtle pt-gutter-md" aria-label="Profiles">
                        <li>
                            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                                <GitHubIcon size={17} className="text-secondary"/>GitHub
                            </a>
                        </li>
                        <li>
                            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                                <LinkedInIcon size={16} className="text-secondary"/>LinkedIn
                            </a>
                        </li>
                        <li className="min-w-0">
                            <a href={`mailto:${PROFILE.email}`} className="text-link min-h-11 break-all font-mono text-mono-md">
                                <Mail size={18} className="shrink-0 text-secondary" aria-hidden="true"/>{PROFILE.email}
                            </a>
                        </li>
                    </ul>
                </div>

                <aside aria-labelledby="impact-title" className="lg:col-span-5">
                    <div className="flex flex-col gap-gutter-lg rounded-xl border border-outline-subtle bg-surface-subtle p-gutter-lg">
                        <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-subtle pb-gutter-md">
                            <h2 id="impact-title" className="font-mono text-mono-sm uppercase text-on-surface-muted">
                                Impact · Production
                            </h2>
                            <span className="rounded-full bg-secondary-soft px-2.5 py-0.5 font-mono text-mono-sm text-on-secondary-soft">
                                Since Jan 2024
                            </span>
                        </div>

                        <dl className="grid grid-cols-2 gap-gutter-md" aria-live="polite">
                            {highlights.map((highlight, i) => (
                                <div key={highlight.label} className="flex flex-col gap-gutter-xs rounded-lg border border-outline-subtle bg-surface p-gutter-md">
                                    <dt className="order-2 font-label text-label-md text-on-surface">{highlight.label}</dt>
                                    <dd className={`order-1 font-display text-title-lg tabular-nums ${VALUE_COLORS[i]}`}>{highlight.value}</dd>
                                    <dd className="order-3 text-label-md font-normal text-on-surface-muted">{highlight.detail}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="flex flex-col gap-gutter-sm rounded-lg border border-outline-subtle bg-primary-soft p-3">
                            <span className="font-mono text-mono-sm uppercase text-on-primary-soft">Core backend stack</span>
                            <FlowDiagram
                                nodes={CORE_STACK}
                                variant="hero"
                                label="Core backend stack: REST APIs on Spring Boot, with Kafka messaging and PostgreSQL storage"
                            />
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Hero;
