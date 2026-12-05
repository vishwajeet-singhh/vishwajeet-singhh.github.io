import {Fragment, type ReactNode, useId, useState} from "react";
import {ChevronDown} from "lucide-react";
import Section from "@/components/Section";
import {EDUCATION, ROLE_STACK, ROLES} from "@/data/profile";

/** Keep the emphasis in the source copy without rendering arbitrary HTML. */
const Rich = ({text}: { text: string }) => (
    <>
        {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
            part.startsWith("**") ? (
                <strong key={i} className="font-semibold text-on-surface">
                    {part.slice(2, -2)}
                </strong>
            ) : (
                <Fragment key={i}>{part}</Fragment>
            ),
        )}
    </>
);

type RowProps = {
    heading: string;
    period: string;
    meta?: string;
    title: string;
    badge?: string;
    children?: ReactNode;
};

/** One line of the track record: organisation and dates on the left, role on the right. */
const Row = ({heading, period, meta, title, badge, children}: RowProps) => (
    <li className="grid grid-cols-1 gap-gutter-sm py-gutter-lg md:grid-cols-12 md:gap-gutter-xl">
        <div className="flex flex-col gap-1 md:col-span-4 lg:col-span-3">
            <h3 className="font-headline text-title-lg text-on-surface">{heading}</h3>
            <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                {period}{meta && ` · ${meta}`}
            </span>
        </div>
        <div className="flex min-w-0 flex-col gap-1 md:col-span-8 lg:col-span-9">
            <p className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-lg text-primary">{title}</span>
                {badge && (
                    <span className="rounded-full bg-secondary-soft px-2.5 py-0.5 font-mono text-mono-sm text-on-secondary-soft">{badge}</span>
                )}
            </p>
            {children}
        </div>
    </li>
);

type Panel = "contributions" | "tools";

/** Two toggles on one line; the open panel uses the full width below them. */
const RoleDetails = ({groups}: { groups: NonNullable<(typeof ROLES)[number]["groups"]> }) => {
    const [open, setOpen] = useState<Panel | null>(null);
    const id = useId();
    const toggles: { panel: Panel; label: string }[] = [
        {panel: "contributions", label: `Key contributions · ${groups.length} areas`},
        {panel: "tools", label: `Tools used · ${ROLE_STACK.length}`},
    ];

    return (
        <div className="mt-gutter-xs">
            <div className="flex flex-wrap gap-x-gutter-lg">
                {toggles.map(({panel, label}) => (
                    <button
                        key={panel}
                        type="button"
                        aria-expanded={open === panel}
                        aria-controls={`${id}-${panel}`}
                        onClick={() => setOpen(open === panel ? null : panel)}
                        className="inline-flex min-h-11 items-center gap-1.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:text-secondary"
                    >
                        {label}
                        <ChevronDown
                            size={18}
                            className={`transition-transform duration-state-change ${open === panel ? "rotate-180" : ""}`}
                            aria-hidden="true"
                        />
                    </button>
                ))}
            </div>

            {open === "contributions" && (
                <ol id={`${id}-contributions`} className="mt-gutter-sm grid gap-gutter-md lg:grid-cols-2">
                    {groups.map((group, i) => (
                        // Each area is its own card, so where one ends and the next begins is obvious.
                        <li key={group.title} className="flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface">
                            <div className="flex items-baseline gap-gutter-sm border-b border-outline-subtle bg-surface-subtle px-gutter-md py-gutter-sm">
                                <span className="font-mono text-mono-sm text-secondary tabular-nums" aria-hidden="true">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h4 className="font-title text-title-md text-on-surface">{group.title}</h4>
                            </div>
                            <ul className="list-disc space-y-gutter-sm py-gutter-md pl-9 pr-gutter-md text-body-md text-on-surface-muted marker:text-secondary">
                                {group.points.map((point) => <li key={point} className="pl-1"><Rich text={point}/></li>)}
                            </ul>
                        </li>
                    ))}
                </ol>
            )}

            {open === "tools" && (
                <ul id={`${id}-tools`} className="mt-gutter-sm flex flex-wrap gap-gutter-xs" aria-label="Technologies used in this role">
                    {ROLE_STACK.map((tech) => (
                        <li key={tech} className="chip bg-primary-soft text-on-primary-soft">{tech}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

const Experience = () => (
    <Section
        id="experience"
        eyebrow="Career"
        title="Experience"
        lede="Product features, integrations and backend improvements."
    >
        <ol className="flex flex-col divide-y divide-outline-subtle border-y border-outline-subtle">
            {ROLES.map((role) => (
                <Row
                    key={`${role.title}-${role.period}`}
                    heading={role.company}
                    period={role.period}
                    meta={role.location}
                    title={role.title}
                    badge={role.period.includes("Present") ? "Current" : undefined}
                >
                    <p className="text-body-md text-on-surface-muted">{role.summary}</p>
                    {role.points.length > 0 && (
                        <ul className="mt-gutter-sm list-disc space-y-gutter-sm pl-4 text-body-md text-on-surface-muted marker:text-outline">
                            {role.points.map((point) => <li key={point}><Rich text={point}/></li>)}
                        </ul>
                    )}
                    {role.groups && <RoleDetails groups={role.groups}/>}
                </Row>
            ))}

            <Row heading={EDUCATION.school} period={EDUCATION.year} meta={EDUCATION.location} title={EDUCATION.degree}>
                <p className="text-body-md text-on-surface-muted">{EDUCATION.score}</p>
            </Row>
        </ol>
    </Section>
);

export default Experience;
