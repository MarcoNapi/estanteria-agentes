import type { BookStatusFields } from "./types";

/**
 * Reglas de negocio ligadas al estado (FUN-05):
 * - La valoración y la fecha de fin solo existen si el libro está leído.
 * - Al pasar a leído sin fecha de fin, la fecha de fin es hoy.
 */
export function applyStatusRules<T extends BookStatusFields>(book: T, today: string): T {
  if (book.status !== "leido") {
    return { ...book, rating: null, finished_at: null };
  }
  return { ...book, finished_at: book.finished_at ?? today };
}
