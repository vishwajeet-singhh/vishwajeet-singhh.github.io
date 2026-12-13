import {useEffect, useMemo, useState} from "react";
import {FileText, Menu, X} from "lucide-react";
import {GitHubIcon, LinkedInIcon} from "@/components/icons";
import {SHOW_PROBLEM_SOLVING} from "@/data/features";
import {PROFILE} from "@/data/profile";
import {useStats} from "@/lib/live-stats";

const NAV_ITEMS = [
    {id: "about", label: "About"},
    {id: "work", label: "Work"},
    {id: "experience", label: "Experience"},
    {id: "skills", label: "Skills"},
    // Shown only when the section is (see src/data/features.ts).
    ...(SHOW_PROBLEM_SOLVING ? [{id: "problem-solving", label: "Problem solving"}] : []),
    {id: "github-contributions", label: "GitHub"},
    {id: "contact", label: "Contact"},
];

/** The last section whose top has scrolled past the middle of the viewport. */
const useActiveSection = (ids: string[]) => {
    const [active, setActive] = useState<string | null>(null);
    useEffect(() => {
        // Scroll events already fire at most once per frame; these few rect reads are cheap.
        const update = () => {
            const doc = document.documentElement;
            if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
                setActive(ids[ids.length - 1]);
                return;
            }
            const middle = window.innerHeight / 2;
            let current: string | null = null;
            for (const id of ids) {
                const top = document.getElementById(id)?.getBoundingClientRect().top;
                if (top !== undefined && top <= middle) current = id;
            }
            setActive(current);
        };
        update();
        window.addEventListener("scroll", update, {passive: true});
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [ids]);
    return active;
};

const SiteHeader = () => {
    const {stats} = useStats();
    const navItems = useMemo(
        () => NAV_ITEMS.filter((item) => item.id !== "github-contributions" || stats.github),
        [stats.github],
    );
    const ids = useMemo(() => navItems.map((item) => item.id), [navItems]);
    const [open, setOpen] = useState(false);
    const active = useActiveSection(ids);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header className="sticky top-0 z-40 border-b border-outline-subtle bg-surface">
            <div className="page-container flex h-[var(--header-h)] items-center justify-between gap-gutter-md">
                <a href="#top" className="flex min-h-11 min-w-0 items-center gap-3 rounded-md" aria-label={`${PROFILE.name}, back to top`}>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-primary font-display text-label-lg font-bold text-on-primary" aria-hidden="true">
                        VS
                    </span>
                    <span className="flex min-w-0 flex-col">
                        <span className="truncate font-display text-title-md font-bold text-on-surface">{PROFILE.shortName}</span>
                        <span className="truncate font-label text-label-sm text-secondary">{PROFILE.focus}</span>
                    </span>
                </a>

                {/* Segmented pill group; the section in view gets the white "selected" segment. */}
                <nav aria-label="Primary" className="hidden lg:block">
                    <ul className="flex items-center gap-0.5 rounded-full border border-outline-subtle bg-surface-subtle p-1">
                        {navItems.map((item) => {
                            const isActive = active === item.id;
                            return (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        aria-current={isActive ? "true" : undefined}
                                        className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 font-label text-label-lg font-medium transition-[background-color,color,box-shadow] duration-state-change xl:px-3.5 ${
                                            isActive
                                                ? "bg-surface text-on-surface shadow-segment"
                                                : "text-on-surface-muted hover:bg-surface hover:text-on-surface"
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="flex shrink-0 items-center gap-gutter-sm">
                    <a
                        href={PROFILE.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary h-11 w-11 px-0 py-0 sm:w-auto sm:px-5"
                    >
                        <FileText size={18} aria-hidden="true"/>
                        {/* Icon-only on phones so the name in the header stays readable. */}
                        <span className="sr-only sm:not-sr-only">Résumé</span>
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-outline-subtle text-on-surface transition-colors duration-state-change hover:bg-surface-subtle lg:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <X size={20} aria-hidden="true"/> : <Menu size={20} aria-hidden="true"/>}
                    </button>
                </div>
            </div>

            {open && (
                <nav
                    id="mobile-nav"
                    aria-label="Mobile"
                    className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-outline-subtle bg-surface lg:hidden"
                >
                    <ul className="page-container flex flex-col gap-gutter-xs py-gutter-md">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={() => setOpen(false)}
                                    aria-current={active === item.id ? "true" : undefined}
                                    className={`flex min-h-11 items-center font-label text-label-lg hover:text-primary ${
                                        active === item.id ? "text-primary" : "text-on-surface-muted"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="mt-gutter-sm flex gap-gutter-lg border-t border-outline-subtle pt-gutter-md">
                            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                                <GitHubIcon size={16} className="text-secondary"/>GitHub
                            </a>
                            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                                <LinkedInIcon size={16} className="text-secondary"/>LinkedIn
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
};

export default SiteHeader;
