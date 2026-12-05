import {useEffect, useRef} from "react";
import {ArrowUpRight, X} from "lucide-react";
import FlowDiagram from "@/components/FlowDiagram";
import {GitHubIcon} from "@/components/icons";
import StrategyTable from "@/components/StrategyTable";
import type {Project} from "@/data/profile";

type CaseStudyDialogProps = {
    project: Project | null;
    onClose: () => void;
};

/**
 * Native <dialog>: the browser traps focus, closes on Escape and returns focus
 * to the button that opened it.
 */
const CaseStudyDialog = ({project, onClose}: CaseStudyDialogProps) => {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (project && dialog && !dialog.open) dialog.showModal();
    }, [project]);

    if (!project) return null;

    return (
        <dialog
            ref={ref}
            aria-labelledby="case-study-title"
            onClose={onClose}
            // A click on the backdrop lands on the <dialog> element itself.
            onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
            className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-2xl overflow-y-auto rounded-xl border border-outline bg-surface p-0 text-on-surface shadow-xl"
        >
            <div className="flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl">
                <div className="flex items-start justify-between gap-gutter-md border-b border-outline-subtle pb-gutter-md">
                    <div className="flex flex-col gap-1">
                        <span className="eyebrow">Case study · {project.topology}</span>
                        <h3 id="case-study-title" className="font-headline text-headline-md">
                            {project.name} — {project.tagline}
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => ref.current?.close()}
                        aria-label="Close case study"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-on-surface transition-colors duration-state-change hover:bg-primary-soft hover:text-primary"
                    >
                        <X size={20} aria-hidden="true"/>
                    </button>
                </div>

                <figure className="rounded-lg border border-outline-subtle bg-primary-soft p-gutter-md">
                    <FlowDiagram nodes={project.flow} label={`${project.name} flow: ${project.flow.map((n) => n.title).join(" to ")}`}/>
                    <figcaption className="mt-gutter-sm text-label-md font-normal text-on-primary-soft">{project.flowCaption}</figcaption>
                </figure>

                <div className="flex flex-col gap-gutter-md text-body-md text-on-surface-muted">
                    {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {project.strategy && <StrategyTable strategy={project.strategy}/>}
                    <ul className="flex flex-col gap-gutter-sm">
                        {project.points.map((point) => (
                            <li key={point} className="flex gap-gutter-sm">
                                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true"/>
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>

                <ul className="flex flex-wrap gap-gutter-xs" aria-label={`${project.name} tech stack`}>
                    {project.stack.map((tech) => <li key={tech} className="tag">{tech}</li>)}
                </ul>

                <div className="flex flex-wrap items-center justify-end gap-gutter-md border-t border-outline-subtle pt-gutter-md">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-10 py-2.5">
                        <GitHubIcon size={16}/>View source<ArrowUpRight size={16} aria-hidden="true"/>
                    </a>
                    <button type="button" onClick={() => ref.current?.close()} className="btn-primary min-h-10 py-2.5">
                        Close
                    </button>
                </div>
            </div>
        </dialog>
    );
};

export default CaseStudyDialog;
