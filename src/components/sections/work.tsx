import { Section } from "@/components/section";
import { StatusBadge } from "@/components/status-badge";
import { work } from "@/content/site";

export function Work() {
  return (
    <Section id="work" index="04" eyebrow={work.eyebrow} title={work.title}>
      <div className="reveal">
        <ul className="border-b border-line">
          {work.items.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[4rem_1fr_auto] md:items-start md:gap-8 md:py-10"
            >
              <span className="font-mono text-sm tabular-nums text-muted md:pt-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl text-paper md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-muted">{item.detail}</p>
              </div>
              <div>
                <StatusBadge status={item.status} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {work.note}
        </p>
      </div>
    </Section>
  );
}
