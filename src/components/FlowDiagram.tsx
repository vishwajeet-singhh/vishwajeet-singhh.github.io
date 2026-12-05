import {Fragment} from "react";
import type {FlowNode} from "@/data/profile";

const NODE_TONE: Record<NonNullable<FlowNode["tone"]>, { box: string; note: string }> = {
    primary: {box: "border-primary bg-surface text-primary", note: "text-on-surface-muted"},
    secondary: {box: "border-secondary bg-secondary-soft text-on-secondary-soft", note: "text-secondary"},
    plain: {box: "border-outline bg-surface text-on-surface", note: "text-on-surface-muted"},
};

/**
 * Where the flow runs left to right; elsewhere it stacks top to bottom.
 * hero: the hero column is narrow between lg and xl, so it stacks there too.
 */
const LAYOUT = {
    full: {row: "sm:flex-row", arrow: "sm:rotate-0", node: "px-3", text: "text-mono-sm", gap: "gap-1"},
    card: {row: "sm:flex-row", arrow: "sm:rotate-0", node: "px-3", text: "text-mono-sm", gap: "gap-1"},
    // Same 11px the design's SVG used, so four labels fit the 5-column panel.
    hero: {row: "sm:flex-row lg:flex-col xl:flex-row", arrow: "sm:rotate-0 lg:rotate-90 xl:rotate-0", node: "px-2", text: "text-[11px] leading-4", gap: "gap-0.5"},
};

type Variant = keyof typeof LAYOUT;

/** Thin line + filled head, drawn like the design's SVG connectors. */
const Connector = ({color, rotate}: { color: string; rotate: string }) => (
    <svg
        viewBox="0 0 24 12"
        className={`h-3 w-5 shrink-0 rotate-90 self-center ${rotate}`}
        style={{color}}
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
                // Into the service: blue. Everything after it: teal (as in the design).
                const color = node.tone === "primary" ? "#3D63B0" : "#0F766E";
                return (
                    <Fragment key={node.title}>
                        {i > 0 && <Connector color={color} rotate={layout.arrow}/>}
                        {/* Grow from the label's own width so long names never touch the border. */}
                        <div className={`flex flex-auto flex-col items-center justify-center rounded-md border py-2 text-center ${layout.node} ${tone.box}`}>
                            <span className={`whitespace-nowrap font-mono ${layout.text}`}>{node.title}</span>
                            {showNotes && <span className={`mt-0.5 font-mono text-[11px] leading-4 ${tone.note}`}>{node.note}</span>}
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
};

export default FlowDiagram;
