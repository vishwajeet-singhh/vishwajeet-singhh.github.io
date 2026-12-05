import {Cloud, Code2, Database, Server, Workflow, Wrench, type LucideIcon} from "lucide-react";
import Section from "@/components/Section";
import {STACK} from "@/data/profile";

const GROUP_ICONS: Record<string, LucideIcon> = {
    Languages: Code2,
    "Backend & APIs": Server,
    "Data & messaging": Database,
    "Cloud & deployment": Cloud,
    "Build, testing & tools": Wrench,
    "Backend concepts": Workflow,
};

// Chip washes rotate cobalt → teal → slate, as in the design's four skill cards.
const CHIP_TONES = [
    {chip: "bg-primary-soft text-on-primary-soft", icon: "text-primary"},
    {chip: "bg-secondary-soft text-on-secondary-soft", icon: "text-secondary"},
    {chip: "bg-surface-container text-on-surface", icon: "text-primary"},
];

const Stack = () => (
    <Section
        id="skills"
        eyebrow="Technical stack"
        title="Technical skills"
        lede="Technologies and concepts I've used in product development and personal projects."
        tone="subtle"
    >
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
            {STACK.map((group, index) => {
                const Icon = GROUP_ICONS[group.title] ?? Wrench;
                const tone = CHIP_TONES[index % CHIP_TONES.length];
                return (
                    <article key={group.title} className="card card-pad flex h-full flex-col gap-gutter-md">
                        <header className="flex items-center justify-between gap-gutter-sm">
                            <h3 className="font-headline text-title-lg text-on-surface">{group.title}</h3>
                            <Icon size={22} className={`shrink-0 ${tone.icon}`} aria-hidden="true"/>
                        </header>
                        <ul className="flex flex-wrap gap-gutter-xs" aria-label={group.title}>
                            {group.items.map((item) => (
                                <li key={item} className={`chip ${tone.chip}`}>{item}</li>
                            ))}
                        </ul>
                    </article>
                );
            })}
        </div>
    </Section>
);

export default Stack;
