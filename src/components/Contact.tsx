import {type ReactNode, useState} from "react";
import {Check, Copy, FileText, Mail} from "lucide-react";
import {GitHubIcon, LinkedInIcon, PLATFORM_ICONS} from "@/components/icons";
import {SHOW_PROBLEM_SOLVING} from "@/data/features";
import {PROFILE} from "@/data/profile";
import {useStats} from "@/lib/live-stats";
import {availablePlatforms, PLATFORM_NAMES} from "@/lib/stats";

const CopyEmail = () => {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${PROFILE.email}`;
        }
    };
    return (
        <button type="button" onClick={copy} className="btn-secondary" aria-live="polite">
            {copied ? <Check size={18} aria-hidden="true"/> : <Copy size={18} aria-hidden="true"/>}
            {copied ? "Copied" : "Copy address"}
        </button>
    );
};

type ProfileLink = { href: string; label: string; icon: ReactNode };

const Contact = () => {
    const {stats} = useStats();
    const links: ProfileLink[] = [
        {href: PROFILE.githubUrl, label: "GitHub", icon: <GitHubIcon size={17} className="text-secondary"/>},
        {href: PROFILE.linkedinUrl, label: "LinkedIn", icon: <LinkedInIcon size={16} className="text-secondary"/>},
        {href: PROFILE.resumeUrl, label: "Résumé", icon: <FileText size={18} className="text-secondary" aria-hidden="true"/>},
        // Coding-platform profiles, shown only with the Problem solving section (src/data/features.ts).
        ...(SHOW_PROBLEM_SOLVING ? availablePlatforms(stats) : []).map((id) => {
            const Icon = PLATFORM_ICONS[id];
            return {href: stats.platforms[id]!.url, label: PLATFORM_NAMES[id], icon: <Icon size={17}/>};
        }),
    ];

    return (
        <section id="contact" aria-labelledby="contact-title" className="page-container py-16 md:py-section">
            <div className="flex flex-col gap-gutter-xl rounded-xl border border-outline bg-primary-soft p-gutter-lg md:p-12">
                <div className="flex flex-col justify-between gap-gutter-xl lg:flex-row lg:items-center">
                    <div className="flex max-w-xl flex-col gap-gutter-sm">
                        <span className="font-mono text-mono-sm uppercase text-on-primary-soft">Get in touch</span>
                        <h2 id="contact-title" className="section-title">Have a backend role or project in mind?</h2>
                        <p className="text-body-lg text-on-surface-muted">
                            Email is the best way to reach me. Let’s talk.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-md">
                        <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                            <Mail size={18} aria-hidden="true"/>
                            Send an email
                        </a>
                        <CopyEmail/>
                    </div>
                </div>

                <div className="flex flex-col gap-gutter-md border-t border-outline pt-gutter-lg sm:flex-row sm:items-center sm:justify-between">
                    <a href={`mailto:${PROFILE.email}`} className="break-all font-mono text-mono-md text-on-surface transition-colors duration-state-change hover:text-primary">
                        {PROFILE.email}
                    </a>
                    <nav aria-label="Profiles">
                        <ul className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                                        {link.icon}{link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </section>
    );
};

export default Contact;
