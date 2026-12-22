"use client";

import { useEffect, useId, useRef, useState } from "react";

type NavItem = { label: string; href: string };

/**
 * Compact menu for small screens. The only client component in the header.
 * Closes on Escape and after choosing a link.
 */
export function MobileNav({ items }: { items: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Hiding the panel would drop focus to <body>; return it to the toggle.
  const close = () => {
    if (panelRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus();
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (panelRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[#887b69] px-3 sm:px-4 font-mono text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:border-amber"
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        ref={panelRef}
        id={panelId}
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-ink"
      >
        <ul className="mx-auto max-w-6xl px-5 py-2">
          {items.map((item) => (
            <li key={item.href} className="border-t border-line first:border-t-0">
              <a
                href={item.href}
                onClick={close}
                className="flex min-h-11 items-center font-display text-3xl text-paper transition-colors hover:text-amber"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
