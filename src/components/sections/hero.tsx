import { hero } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="viewfinder relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col justify-between px-5 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20"
    >
      <div className="flex items-center justify-between gap-6 font-mono text-xs uppercase tracking-[0.18em] text-muted hero-in">
        <p>{hero.eyebrow}</p>
      </div>

      <div className="mt-16 md:mt-24">
        <h1
          id="hero-heading"
          className="hero-in-delay font-display text-[clamp(3rem,13vw,9.5rem)] leading-[0.95] tracking-[-0.01em] text-paper"
        >
          <span className="block">{hero.headline[0]}</span>{" "}
          <span className="block italic text-amber">{hero.headline[1]}</span>
        </h1>
      </div>

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:items-end">
        <div className="hero-in-delay md:col-span-6 md:col-start-7">
          <p className="max-w-xl text-lg leading-[1.6] text-paper/90 md:text-xl">
            {hero.intro}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryCta.href}
              className="inline-flex min-h-12 items-center justify-center bg-amber px-6 font-medium text-ink transition-colors hover:bg-paper"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex min-h-12 items-center justify-center border border-muted px-6 font-medium text-paper transition-colors hover:border-amber hover:text-amber"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <p className="hero-in-delay flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted md:col-span-5 md:col-start-1 md:row-start-1 md:self-end">
          <span aria-hidden="true" className="size-2 bg-amber" />
          {hero.status}
        </p>
      </div>
    </section>
  );
}
