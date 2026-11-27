import Link from "next/link";
import type { BookStats, BookStatus } from "@/lib/books/types";

type FilterTabsProps = {
  current?: BookStatus;
  query?: string;
  stats: BookStats;
};

const TABS: { status?: BookStatus; label: string; count: (stats: BookStats) => number }[] = [
  { label: "Todos", count: (stats) => stats.total },
  { status: "pendiente", label: "Pendientes", count: (stats) => stats.pendientes },
  { status: "leyendo", label: "Leyendo", count: (stats) => stats.leyendo },
  { status: "leido", label: "Leídos", count: (stats) => stats.leidos },
];

function hrefFor(status: BookStatus | undefined, query: string | undefined) {
  const params = new URLSearchParams();
  if (status) params.set("estado", status);
  if (query) params.set("q", query);
  const search = params.toString();
  return search ? `/estanteria?${search}` : "/estanteria";
}

/** Filtros por estado como enlaces (?estado=), para que sobrevivan a recargar. */
export function FilterTabs({ current, query, stats }: FilterTabsProps) {
  return (
    <nav aria-label="Filtrar por estado" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex min-w-max gap-1 border-b border-line">
        {TABS.map((tab) => {
          const active = tab.status === current;
          return (
            <li key={tab.label}>
              <Link
                href={hrefFor(tab.status, query)}
                aria-current={active ? "page" : undefined}
                className={`-mb-px inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active ? "border-bottle text-bottle" : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                    active ? "bg-bottle text-card" : "bg-paper-deep text-ink-soft"
                  }`}
                >
                  {tab.count(stats)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
