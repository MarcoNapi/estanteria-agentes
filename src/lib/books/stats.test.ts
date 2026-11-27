import { describe, expect, it } from "vitest";
import { computeStats, formatAverage, formatNumber } from "./stats";
import type { BookStatsInput } from "./types";

const books: BookStatsInput[] = [
  { status: "leido", rating: 5, pages: 300, finished_at: "2026-02-01" },
  { status: "leido", rating: 4, pages: 200, finished_at: "2025-12-31" },
  { status: "leido", rating: null, pages: null, finished_at: "2026-06-15" },
  { status: "leyendo", rating: null, pages: 500, finished_at: null },
  { status: "pendiente", rating: null, pages: 120, finished_at: null },
  { status: "pendiente", rating: null, pages: null, finished_at: null },
];

describe("computeStats", () => {
  it("calcula todos los totales", () => {
    expect(computeStats(books, 2026)).toEqual({
      total: 6,
      leidos: 3,
      leyendo: 1,
      pendientes: 2,
      paginasLeidas: 500,
      valoracionMedia: 4.5,
      leidosEsteAno: 2,
    });
  });

  it("devuelve ceros y media nula sin libros", () => {
    expect(computeStats([], 2026)).toEqual({
      total: 0,
      leidos: 0,
      leyendo: 0,
      pendientes: 0,
      paginasLeidas: 0,
      valoracionMedia: null,
      leidosEsteAno: 0,
    });
  });

  it("redondea la media a un decimal", () => {
    const rated: BookStatsInput[] = [
      { status: "leido", rating: 5, pages: null, finished_at: null },
      { status: "leido", rating: 4, pages: null, finished_at: null },
      { status: "leido", rating: 4, pages: null, finished_at: null },
    ];
    expect(computeStats(rated, 2026).valoracionMedia).toBe(4.3);
  });

  it("no cuenta páginas ni valoraciones de libros no leídos", () => {
    const stats = computeStats([{ status: "leyendo", rating: null, pages: 900, finished_at: null }], 2026);
    expect(stats.paginasLeidas).toBe(0);
    expect(stats.valoracionMedia).toBeNull();
  });
});

describe("formatAverage", () => {
  it("usa coma decimal y un decimal", () => {
    expect(formatAverage(4.5)).toBe("4,5");
    expect(formatAverage(4)).toBe("4,0");
  });

  it("muestra una raya si no hay media", () => {
    expect(formatAverage(null)).toBe("—");
  });
});

describe("formatNumber", () => {
  it("agrupa miles", () => {
    expect(formatNumber(12480)).toBe("12.480");
  });
});
