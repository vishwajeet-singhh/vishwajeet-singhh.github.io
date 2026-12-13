import {useState} from "react";
import {ArrowUpRight} from "lucide-react";
import CaseStudyDialog from "@/components/CaseStudyDialog";
import FlowDiagram from "@/components/FlowDiagram";
import {GitHubIcon} from "@/components/icons";
import Section from "@/components/Section";
import {PROFILE, type Project, PROJECTS} from "@/data/profile";

const CARD_TAGS = 4;

const ProjectCard = ({project, onOpen}: { project: Project; onOpen: () => void }) => (
    <article aria-labelledby={`${project.id}-title`} className="card-action flex h-full flex-col gap-gutter-lg p-gutter-lg md:p-7">
        {/* Tagline gets the full width, so a long badge never pushes it onto two lines. */}
        <header className="flex flex-col gap-0.5">
            <div className="flex items-start justify-between gap-gutter-md">
                <h3 id={`${project.id}-title`} className="font-headline text-headline-md text-on-surface">{project.name}</h3>
                <span className="metric-badge mt-0.5">{project.badge}</span>
            </div>
            <p className="text-body-md text-on-surface-muted">{project.tagline}</p>
        </header>

        <div className="panel p-gutter-md">
            <p className="mb-gutter-sm font-label text-label-sm font-semibold text-on-surface-muted">Topology · {project.topology}</p>
            <FlowDiagram
                nodes={project.flow}
                variant="card"
                label={`${project.name} flow: ${project.flow.map((n) => n.title).join(" to ")}`}
            />
        </div>

        <div className="flex flex-col gap-gutter-sm">
            <p className="text-body-md text-on-surface">{project.summary}</p>
            {project.result && (
                <p className="flex items-center gap-2.5 font-label text-label-lg text-on-secondary-soft">
                    <span className="h-2 w-2 shrink-0 rounded-sm bg-secondary-mark" aria-hidden="true"/>
                    Result: {project.result}
                </p>
            )}
        </div>

        <div className="mt-auto flex flex-col gap-gutter-lg">
            <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} main technologies`}>
                {project.stack.slice(0, CARD_TAGS).map((tech) => <li key={tech} className="tag">{tech}</li>)}
            </ul>

            <footer className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-subtle pt-5">
                <button
                    type="button"
                    onClick={onOpen}
                    aria-haspopup="dialog"
                    className="btn-secondary"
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

const Projects = () => {
    const [openId, setOpenId] = useState<string | null>(null);
    const open = PROJECTS.find((project) => project.id === openId) ?? null;

    return (
        <Section
            id="work"
            eyebrow="Selected work"
            title="Projects"
            lede={
                <>
                    Backend projects and tools I've built. More projects on{" "}
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                        GitHub
                    </a>.
                </>
            }
        >
            <div className="grid grid-cols-1 items-stretch gap-gutter-md lg:grid-cols-2">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.id} project={project} onOpen={() => setOpenId(project.id)}/>
                ))}
            </div>
            <CaseStudyDialog project={open} onClose={() => setOpenId(null)}/>
        </Section>
    );
};

export default Projects;
