import { footer } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{footer.line}</p>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center self-start text-muted transition-colors hover:text-paper sm:self-auto"
        >
          {footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
