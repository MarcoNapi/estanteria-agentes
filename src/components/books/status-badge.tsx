import { STATUS_LABELS, type BookStatus } from "@/lib/books/types";

export const STATUS_TONES: Record<BookStatus, { badge: string; spine: string }> = {
  pendiente: { badge: "bg-paper-deep text-ink-soft", spine: "bg-line-strong" },
  leyendo: { badge: "bg-ochre-soft text-ochre", spine: "bg-ochre" },
  leido: { badge: "bg-bottle-soft text-bottle", spine: "bg-bottle" },
};

export function StatusBadge({ status }: { status: BookStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_TONES[status].badge}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
