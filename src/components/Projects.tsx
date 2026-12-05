import {useState} from "react";
import {ArrowUpRight} from "lucide-react";
import CaseStudyDialog from "@/components/CaseStudyDialog";
import FlowDiagram from "@/components/FlowDiagram";
import {GitHubIcon} from "@/components/icons";
import Section from "@/components/Section";
import {PROFILE, type Project, PROJECTS} from "@/data/profile";

const CARD_TAGS = 4;

// Diagram panels alternate between the cobalt and teal washes, as in the design.
const PANEL_TONES = [
    {panel: "bg-primary-soft", label: "text-on-primary-soft"},
    {panel: "bg-secondary-soft", label: "text-on-secondary-soft"},
];

const ProjectCard = ({project, index, onOpen}: { project: Project; index: number; onOpen: () => void }) => {
    const tone = PANEL_TONES[index % PANEL_TONES.length];
    return (
        <article aria-labelledby={`${project.id}-title`} className="card-action card-pad flex h-full flex-col gap-gutter-lg">
            {/* Tagline gets the full width, so a long badge never pushes it onto two lines. */}
            <header className="flex flex-col gap-gutter-xs">
                <div className="flex items-start justify-between gap-gutter-md">
                    <h3 id={`${project.id}-title`} className="font-headline text-headline-md text-on-surface">{project.name}</h3>
                    <span className="metric-badge mt-1">{project.badge}</span>
                </div>
                <p className="text-body-md text-on-surface-muted">{project.tagline}</p>
            </header>

            <div className={`rounded-lg border border-outline-subtle p-gutter-md ${tone.panel}`}>
                <p className={`mb-gutter-sm font-mono text-mono-sm uppercase ${tone.label}`}>Topology · {project.topology}</p>
                <FlowDiagram
                    nodes={project.flow}
                    variant="card"
                    label={`${project.name} flow: ${project.flow.map((n) => n.title).join(" to ")}`}
                />
            </div>

            <div className="flex flex-col gap-gutter-sm">
                <p className="text-body-md text-on-surface">{project.summary}</p>
                {project.result && <p className="font-mono text-mono-sm text-secondary tabular-nums">Result: {project.result}</p>}
            </div>

            <div className="mt-auto flex flex-col gap-gutter-lg">
                <ul className="flex flex-wrap gap-gutter-xs" aria-label={`${project.name} main technologies`}>
                    {project.stack.slice(0, CARD_TAGS).map((tech) => <li key={tech} className="tag">{tech}</li>)}
                </ul>

                <footer className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-subtle pt-gutter-md">
                    <button
                        type="button"
                        onClick={onOpen}
                        aria-haspopup="dialog"
                        className="inline-flex min-h-11 items-center gap-1.5 font-label text-label-lg text-primary transition-colors duration-state-change hover:text-secondary"
                    >
                        Read case study<span className="sr-only">: {project.name}</span>
                        <ArrowUpRight size={18} aria-hidden="true"/>
                    </button>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link min-h-11">
                        <GitHubIcon size={16}/>View code<span className="sr-only">: {project.name} on GitHub</span>
                    </a>
                </footer>
            </div>
        </article>
    );
};

const Projects = () => {
    const [openId, setOpenId] = useState<string | null>(null);
    const open = PROJECTS.find((project) => project.id === openId) ?? null;

    return (
        <Section
            id="work"
            eyebrow="Selected work"
            title="Projects"
            tone="subtle"
            lede={
                <>
                    Backend projects and tools I've built. More projects on{" "}
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                        GitHub
                    </a>.
                </>
            }
        >
            <div className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-2">
                {PROJECTS.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} onOpen={() => setOpenId(project.id)}/>
                ))}
            </div>
            <CaseStudyDialog project={open} onClose={() => setOpenId(null)}/>
        </Section>
    );
};

export default Projects;
