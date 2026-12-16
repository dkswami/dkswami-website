import { Section } from "@/components/section";
import { approach } from "@/content/site";

export function Approach() {
  return (
    <Section id="approach" index="03" eyebrow={approach.eyebrow} title={approach.title}>
      <ol className="reveal grid gap-x-10 md:grid-cols-2">
        {approach.items.map((item, i) => (
          <li
            key={item.name}
            className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-10 md:py-12"
          >
            <span className="pt-2 font-mono text-sm tabular-nums text-amber">
              0{i + 1}
            </span>
            <div>
              <h3 className="font-display text-4xl text-paper md:text-5xl">
                {item.name}
              </h3>
              <p className="mt-4 max-w-md text-lg text-muted">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
