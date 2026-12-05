import {Code2, Database, ShieldCheck, Workflow} from "lucide-react";
import Section from "@/components/Section";
import {ABOUT, ENGINEERING_FOCUS} from "@/data/profile";
import {useStats} from "@/lib/live-stats";
import {availablePlatforms, formatNumber} from "@/lib/stats";

const FOCUS_ICONS = [Code2, Database, Workflow, ShieldCheck];

const About = () => {
    const {stats} = useStats();
    const platforms = availablePlatforms(stats);
    const showSolved = platforms.includes("codeforces") && platforms.includes("leetcode");
    const solved = (stats.platforms.codeforces?.total ?? 0) + (stats.platforms.leetcode?.total ?? 0);

    return (
        <Section id="about" eyebrow="About" title="Backend work" split>
            <div className="flex flex-col gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md text-body-lg text-on-surface-muted">
                    {ABOUT.slice(0, 2).map((paragraph, index) => (
                        <p key={paragraph} className={index === 0 ? "text-on-surface" : undefined}>{paragraph}</p>
                    ))}
                    {showSolved && solved > 0 && (
                        <p>I've solved {formatNumber(solved)} problems across Codeforces and LeetCode, and I practise regularly to improve my problem-solving skills.</p>
                    )}
                    {ABOUT.slice(2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>

                <ul className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2" aria-label="Engineering focus">
                    {ENGINEERING_FOCUS.map((focus, i) => {
                        const Icon = FOCUS_ICONS[i];
                        const accent = i % 2 ? "bg-secondary-soft text-secondary" : "bg-primary-soft text-primary";
                        return (
                            <li key={focus.title} className="card card-pad flex gap-gutter-md">
                                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${accent}`} aria-hidden="true">
                                    <Icon size={18}/>
                                </span>
                                <div className="min-w-0">
                                    <h3 className="font-title text-title-md text-on-surface">{focus.title}</h3>
                                    <p className="mt-gutter-xs text-body-md text-on-surface-muted">{focus.detail}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Section>
    );
};

export default About;
