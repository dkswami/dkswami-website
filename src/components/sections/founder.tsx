import Image from "next/image";
import { Section } from "@/components/section";
import { founder, person } from "@/content/site";

export function Founder() {
  return (
    <Section id="founder" index="02" eyebrow={founder.eyebrow} title={founder.title}>
      <div className="reveal grid gap-14 md:grid-cols-12 md:gap-x-10">
        <div className="space-y-6 text-lg leading-[1.7] text-paper/90 md:col-span-6">
          {founder.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="divide-y divide-line border-y border-line md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          {founder.facts.map((fact) => (
            <div key={fact.label} className="grid gap-1 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {fact.label}
              </dt>
              <dd className="text-paper">{fact.value}</dd>
            </div>
          ))}
          {person.location ? (
            <div className="grid gap-1 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Based in
              </dt>
              <dd className="text-paper">{person.location}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      {person.portrait ? (
        <div className="reveal mt-16 md:mt-20">
          <Image
            src={person.portrait.src}
            alt={person.portrait.alt}
            width={person.portrait.width}
            height={person.portrait.height}
            className="h-auto w-full max-w-md"
          />
        </div>
      ) : null}

      <div className="reveal mt-20 max-w-2xl border-t border-line pt-10">
        <h3 className="font-display text-3xl text-paper md:text-4xl">
          {founder.acting.heading}
        </h3>
        <p className="mt-5 text-lg text-muted">{founder.acting.body}</p>
      </div>
    </Section>
  );
}
