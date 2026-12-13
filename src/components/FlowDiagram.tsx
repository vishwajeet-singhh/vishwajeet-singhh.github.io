import {Fragment} from "react";
import type {FlowNode} from "@/data/profile";

const NODE_TONE: Record<NonNullable<FlowNode["tone"]>, { box: string; note: string }> = {
    primary: {box: "border-primary-outline bg-primary-soft text-on-primary-soft", note: "text-on-primary-soft"},
    secondary: {box: "border-secondary-outline bg-secondary-soft text-on-secondary-soft", note: "text-on-secondary-soft"},
    plain: {box: "border-outline-subtle bg-surface text-on-surface", note: "text-on-surface-muted"},
};

/**
 * Where the flow runs left to right; elsewhere it stacks top to bottom.
 * hero: the hero tile is narrow between lg and xl, so it stacks there too.
 */
const LAYOUT = {
    full: {row: "sm:flex-row", arrow: "sm:rotate-0", node: "px-3", text: "text-label-md", gap: "gap-1"},
    card: {row: "sm:flex-row", arrow: "sm:rotate-0", node: "px-3", text: "text-label-md", gap: "gap-1"},
    hero: {row: "sm:flex-row lg:flex-col xl:flex-row", arrow: "sm:rotate-0 lg:rotate-90 xl:rotate-0", node: "px-2", text: "text-label-md", gap: "gap-1"},
};

type Variant = keyof typeof LAYOUT;

/** Thin line + filled head; the colour comes from the text colour class. */
const Connector = ({color, rotate}: { color: string; rotate: string }) => (
    <svg
        viewBox="0 0 24 12"
        className={`h-3 w-5 shrink-0 rotate-90 self-center ${color} ${rotate}`}
        aria-hidden="true"
        focusable="false"
    >
        <path d="M2 6 H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <polygon points="16,2.5 22,6 16,9.5" fill="currentColor"/>
    </svg>
);

type FlowDiagramProps = {
    nodes: FlowNode[];
    /** Accessible description of the whole flow. */
    label: string;
    /** full: titles and notes (case study); card and hero: titles only. */
    variant?: Variant;
};

const FlowDiagram = ({nodes, label, variant = "full"}: FlowDiagramProps) => {
    const layout = LAYOUT[variant];
    const showNotes = variant === "full";
    return (
        <div role="img" aria-label={label} className={`flex flex-col items-stretch ${layout.gap} ${layout.row}`}>
            {nodes.map((node, i) => {
                const tone = NODE_TONE[node.tone ?? "plain"];
                // Into the service: blue. Everything after it: teal.
                const color = node.tone === "primary" ? "text-primary" : "text-secondary";
                return (
                    <Fragment key={node.title}>
                        {i > 0 && <Connector color={color} rotate={layout.arrow}/>}
                        {/* Grow from the label's own width so long names never touch the border. */}
                        <div className={`flex flex-auto flex-col items-center justify-center rounded-md border py-2.5 text-center ${layout.node} ${tone.box}`}>
                            <span className={`whitespace-nowrap font-label font-semibold ${layout.text}`}>{node.title}</span>
                            {showNotes && <span className={`mt-0.5 font-label text-label-sm font-normal ${tone.note}`}>{node.note}</span>}
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
};

export default FlowDiagram;
