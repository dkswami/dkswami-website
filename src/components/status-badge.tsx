import type { Status } from "@/content/site";

// Each status has a text label and a distinct border style, so meaning never
// depends on colour alone.
const styles: Record<Status, string> = {
  Now: "border-amber text-amber",
  "In progress": "border-paper/60 text-paper",
  Planned: "border-dashed border-muted text-muted",
  "Long-term": "border-line text-muted",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] ${styles[status]}`}
    >
      {status}
    </span>
  );
}
