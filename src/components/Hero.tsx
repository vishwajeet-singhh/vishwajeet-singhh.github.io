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
    {title: "PostgreSQL", note: "", tone: "secondary"},
];

/**
 * Bento hero: the intro card on the left spans both rows; on the right, the impact
 * tiles (2×2) sit above the core-stack tile. One column on phones and tablets.
 */
const Hero = () => {
    const {stats} = useStats();
    const platforms = availablePlatforms(stats);
    // Live from the stats API; the tile is left out when LeetCode is hidden or has no rating.
    const leetcodeRating = platforms.includes("leetcode") ? stats.platforms.leetcode?.rating : null;
    const highlights = [...HIGHLIGHTS, ...(leetcodeRating ? [{
        value: formatNumber(leetcodeRating.current),
        label: "LeetCode contest rating",
        detail: `Top ${leetcodeRating.topPercent.toFixed(1)}% · ${leetcodeRating.contests} contests`,
    }] : []), {
        value: platforms.length ? formatNumber(totalSolved(stats).total) : "—",
        label: "Problems solved",
        detail: platforms.length ? `on ${formatPlatformNames(platforms)}` : "coding profiles",
    }];

    return (
        <section id="top" aria-labelledby="hero-title" className="page-container pb-4 pt-gutter-md md:pt-10">
            <div className="grid grid-cols-1 gap-3 md:gap-gutter-md lg:grid-cols-12">
                <div className="card flex flex-col justify-between gap-gutter-xl p-gutter-lg md:p-11 lg:col-span-7">
                    <div className="flex flex-col gap-gutter-md">
                        <p className="status-badge">{ROLES[0].title} · {PROFILE.company}</p>

                        <h1 id="hero-title" className="mt-1 font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                            {PROFILE.name}
                        </h1>

                        <p className="max-w-[560px] text-body-lg text-on-surface-muted">
                            {PROFILE.role} with ~3 years of experience building and improving backend services with
                            Java, Python, Spring Boot, REST APIs, microservices and databases.
                        </p>
                    </div>

                    <div className="flex flex-col gap-gutter-lg">
                        <div className="flex flex-wrap gap-2.5">
                            <a href="#contact" className="btn-primary max-sm:w-full">
                                Get in touch
                                <ArrowRight size={18} aria-hidden="true"/>
                            </a>
                            <a href="#work" className="btn-secondary max-sm:w-full">Explore selected work</a>
                        </div>

                        <ul className="flex flex-wrap items-center gap-x-gutter-lg gap-y-1 border-t border-outline-subtle pt-gutter-md" aria-label="Profiles">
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
                                <a href={`mailto:${PROFILE.email}`} className="text-link min-h-11 break-all">
                                    <Mail size={18} className="shrink-0 text-secondary" aria-hidden="true"/>{PROFILE.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <aside aria-labelledby="impact-title" className="flex flex-col gap-3 md:gap-gutter-md lg:col-span-5">
                    <div className="flex items-center justify-between gap-gutter-sm px-1 pt-gutter-sm lg:pt-0">
                        <h2 id="impact-title" className="font-label text-label-lg text-on-surface">Impact · Production</h2>
                        <span className="metric-badge">Since Jan 2024</span>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 md:gap-gutter-md" aria-live="polite">
                        {highlights.map((highlight) => (
                            <div key={highlight.label} className="card flex flex-col p-gutter-md md:p-[22px]">
                                <dt className="order-1 font-label text-label-md text-on-surface-muted">{highlight.label.trim()}</dt>
                                <dd className="order-2 mt-2.5 font-display text-metric-md tabular-nums text-secondary md:text-metric-lg">{highlight.value}</dd>
                                <dd className="order-3 mt-1 text-label-md font-normal text-on-surface-muted">{highlight.detail}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="card flex flex-1 flex-col justify-center gap-gutter-md p-gutter-md md:p-[22px]">
                        <h3 className="font-display text-label-lg font-bold text-on-surface">Core backend stack</h3>
                        <FlowDiagram
                            nodes={CORE_STACK}
                            variant="hero"
                            label="Core backend stack: REST APIs on Spring Boot, with Kafka messaging and PostgreSQL storage"
                        />
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Hero;
