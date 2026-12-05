import type {Strategy} from "@/data/profile";

const DOT = {
    hard: "bg-hard",
    medium: "bg-medium",
    easy: "bg-easy",
    primary: "bg-primary",
};

/** A project's decision rule as one row of labelled cells (four ratings → next review). */
const StrategyTable = ({strategy}: { strategy: Strategy }) => (
    <div className="flex flex-col gap-gutter-sm">
        <p className="font-mono text-mono-sm uppercase text-on-surface-muted">{strategy.title}</p>
        <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-outline-subtle bg-surface sm:grid-cols-4">
            {strategy.steps.map((step) => (
                <div key={step.label} className="flex flex-col gap-0.5 border-outline-subtle p-gutter-sm [&:not(:first-child)]:border-l max-sm:[&:nth-child(3)]:border-l-0 max-sm:[&:nth-child(n+3)]:border-t">
                    <dt className="flex items-center gap-1.5 font-label text-label-md text-on-surface">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${DOT[step.tone]}`} aria-hidden="true"/>
                        {step.label}
                    </dt>
                    <dd className="font-display text-title-md tabular-nums text-on-surface">{step.value}</dd>
                    <dd className="font-mono text-mono-sm text-on-surface-muted">{step.detail}</dd>
                </div>
            ))}
        </dl>
        <p className="text-label-md font-normal text-on-surface-muted">{strategy.note}</p>
    </div>
);

export default StrategyTable;
