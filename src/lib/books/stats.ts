import type { BookStats, BookStatsInput } from "./types";

/** Calcula las estadísticas de lectura (FUN-04). */
export function computeStats(books: readonly BookStatsInput[], year: number): BookStats {
  const read = books.filter((book) => book.status === "leido");
  const rated = read.filter((book) => book.rating !== null);
  const ratingSum = rated.reduce((sum, book) => sum + (book.rating ?? 0), 0);
  const yearPrefix = `${year}-`;

  return {
    total: books.length,
    leidos: read.length,
    leyendo: books.filter((book) => book.status === "leyendo").length,
    pendientes: books.filter((book) => book.status === "pendiente").length,
    paginasLeidas: read.reduce((sum, book) => sum + (book.pages ?? 0), 0),
    valoracionMedia: rated.length > 0 ? Math.round((ratingSum / rated.length) * 10) / 10 : null,
    leidosEsteAno: read.filter((book) => book.finished_at?.startsWith(yearPrefix) ?? false).length,
  };
}

/** Valoración media con un decimal ("4,3") o "—" si no hay. */
export function formatAverage(value: number | null): string {
  if (value === null) return "—";
  return value.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** Números con separador de miles español ("12.480"). */
export function formatNumber(value: number): string {
  return value.toLocaleString("es-ES", { useGrouping: true });
}
