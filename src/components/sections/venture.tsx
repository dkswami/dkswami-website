import { Section } from "@/components/section";
import { venture } from "@/content/site";

export function Venture() {
  return (
    <Section id="venture" index="01" eyebrow={venture.eyebrow} title={venture.title}>
      <div className="reveal grid gap-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <h3 className="font-display text-3xl text-paper md:text-4xl">
            {venture.problem.heading}
          </h3>
          <p className="mt-5 max-w-md text-muted">{venture.problem.body}</p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <h3 className="font-display text-3xl text-paper md:text-4xl">
            {venture.workflow.heading}
          </h3>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-amber">
            {venture.workflow.note}
          </p>
          <ol className="mt-8 border-t border-line">
            {venture.workflow.stages.map((stage, i) => (
              <li
                key={stage.name}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6"
              >
                <span className="pt-1 font-mono text-sm tabular-nums text-muted">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-display text-2xl text-paper">{stage.name}</p>
                  <p className="mt-2 text-muted">{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="reveal mt-20 grid gap-10 border-t border-line pt-14 md:grid-cols-12 md:gap-x-10">
        <div className="md:col-span-5">
          <h3 className="font-display text-3xl text-paper md:text-4xl">
            {venture.offering.heading}
          </h3>
        </div>
        <p className="max-w-xl text-lg text-paper/90 md:col-span-6 md:col-start-7">
          {venture.offering.body}
        </p>
      </div>

      <div className="reveal mt-20">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {venture.status.heading}
        </h3>
        <div className="mt-6 grid gap-10 md:grid-cols-3 md:gap-8">
          {venture.status.columns.map((column) => (
            <div key={column.label} className="border-t border-paper/20 pt-5">
              <p className="font-display text-2xl text-paper">{column.label}</p>
              <ul className="mt-4 space-y-3 text-muted">
                {column.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-muted" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
