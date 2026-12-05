import {SHOW_PROBLEM_SOLVING} from "@/data/features";
import {PROFILE} from "@/data/profile";
import {useNow, useStats} from "@/lib/live-stats";
import {formatUpdated} from "@/lib/stats";

const Footer = () => {
    const {stats} = useStats();
    const now = useNow(60_000);

    return (
        <footer className="border-t border-outline-subtle bg-surface">
            <div className="page-container flex flex-col items-start justify-between gap-gutter-md py-gutter-xl sm:flex-row sm:items-center">
                <div className="flex flex-col gap-gutter-xs">
                    <p className="flex flex-wrap items-center gap-gutter-sm">
                        <span className="font-headline text-title-md text-on-surface">{PROFILE.name}</span>
                        <span className="font-mono text-mono-sm text-on-surface-muted">· {PROFILE.role}</span>
                    </p>
                    {SHOW_PROBLEM_SOLVING && (
                        <p className="font-mono text-mono-sm text-on-surface-muted">
                            Coding stats updated {formatUpdated(stats.generatedAt, now)}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-xs">
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-label text-label-md text-on-surface-muted hover:text-primary">GitHub</a>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-label text-label-md text-on-surface-muted hover:text-primary">LinkedIn</a>
                    <a href={`mailto:${PROFILE.email}`} className="inline-flex min-h-11 items-center font-label text-label-md text-on-surface-muted hover:text-primary">Email</a>
                    <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">© {new Date().getFullYear()}</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
