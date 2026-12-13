import type {ReactNode} from "react";

type SectionProps = {
    id: string;
    /** Small mono label above the title, e.g. "Selected work". */
    eyebrow: string;
    title: string;
    lede?: ReactNode;
    /** Shown at the end of the heading row (e.g. a freshness pill). */
    aside?: ReactNode;
    /** Heading in a 4-column side column, content in the other 8 (desktop). */
    split?: boolean;
    children: ReactNode;
};

/** Every section sits on the white page; its content carries the card styling. */
const Section = ({id, eyebrow, title, lede, aside, split = false, children}: SectionProps) => {
    const heading = (
        <div className="flex flex-col gap-1.5">
            <span className="eyebrow">{eyebrow}</span>
            <h2 id={`${id}-title`} className="section-title">{title}</h2>
            {split && lede && <p className="mt-gutter-sm text-body-md text-on-surface-muted">{lede}</p>}
        </div>
    );

    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className="pt-16 md:pt-section"
        >
            {split ? (
                <div className="page-container grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
                    <div className="lg:col-span-4">{heading}</div>
                    <div className="min-w-0 lg:col-span-8">{children}</div>
                </div>
            ) : (
                <div className="page-container flex flex-col gap-gutter-xl">
                    <header className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
                        {heading}
                        {(lede || aside) && (
                            <div className="flex flex-col items-start gap-gutter-sm md:max-w-md md:items-end">
                                {lede && <p className="text-body-md text-on-surface-muted">{lede}</p>}
                                {aside}
                            </div>
                        )}
                    </header>
                    {children}
                </div>
            )}
        </section>
    );
};

export default Section;
