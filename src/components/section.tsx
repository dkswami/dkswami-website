import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

/**
 * Shared frame for content sections: ruled top edge, timecode-style label,
 * display heading. The heading id is derived from the section id.
 */
export function Section({ id, index, eyebrow, title, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-20 border-t border-line px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-14 md:mb-20">
          <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <span className="tabular-nums text-amber">{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <span>{eyebrow}</span>
          </p>
          <h2
            id={headingId}
            className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] text-paper"
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
