import { formatAverage, formatNumber } from "@/lib/books/stats";
import type { BookStats } from "@/lib/books/types";

type StatsPanelProps = {
  stats: BookStats;
};

function Stat({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className={`flex flex-col-reverse justify-end gap-1 px-4 py-4 ${tone}`}>
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
      <dd className="font-serif text-2xl font-semibold tabular-nums sm:text-3xl">{value}</dd>
    </div>
  );
}

/** Estadísticas de lectura en dos bloques: estantes y lectura (FUN-04). */
export function StatsPanel({ stats }: StatsPanelProps) {
  const shelf = "bg-card";
  const reading = "bg-[#e9efe7]";
  return (
    <section aria-labelledby="estadisticas" className="overflow-hidden rounded-sm border border-line bg-line">
      <h2 id="estadisticas" className="sr-only">
        Estadísticas
      </h2>
      <div className="grid gap-px lg:grid-cols-[4fr_3fr]">
        <dl className="grid grid-cols-2 gap-px sm:grid-cols-4">
          <Stat tone={shelf} label="Libros" value={formatNumber(stats.total)} />
          <Stat tone={shelf} label="Leídos" value={formatNumber(stats.leidos)} />
          <Stat tone={shelf} label="Leyendo" value={formatNumber(stats.leyendo)} />
          <Stat tone={shelf} label="Pendientes" value={formatNumber(stats.pendientes)} />
        </dl>
        <dl className="grid grid-cols-3 gap-px">
          <Stat tone={reading} label="Páginas leídas" value={formatNumber(stats.paginasLeidas)} />
          <Stat tone={reading} label="Valoración media" value={formatAverage(stats.valoracionMedia)} />
          <Stat tone={reading} label="Leídos este año" value={formatNumber(stats.leidosEsteAno)} />
        </dl>
      </div>
    </section>
  );
}
