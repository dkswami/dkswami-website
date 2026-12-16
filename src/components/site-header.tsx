import { MobileNav } from "@/components/mobile-nav";
import { nav, person } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-3 font-display text-xl text-paper"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center border border-amber font-display text-base italic text-amber"
          >
            DS
          </span>
          <span className="sr-only md:not-sr-only">{person.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-3 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNav items={nav} />
      </div>
    </header>
  );
}
