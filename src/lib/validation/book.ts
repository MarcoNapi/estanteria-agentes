import { z } from "zod";
import { BOOK_STATUSES } from "@/lib/books/types";

/** Límites compartidos con las restricciones check de la migración SQL. */
export const BOOK_LIMITS = {
  titleMax: 200,
  authorMax: 120,
  notesMax: 2000,
  pagesMin: 1,
  pagesMax: 20000,
  ratingMin: 1,
  ratingMax: 5,
  searchMax: 100,
} as const;

const emptyToNull = (value: unknown) =>
  value === undefined || value === null || (typeof value === "string" && value.trim() === "")
    ? null
    : value;

export const bookStatusSchema = z.enum(BOOK_STATUSES, { error: "Elige un estado válido" });

export const bookIdSchema = z.uuid({ error: "Identificador de libro no válido" });

export const bookInputSchema = z.object({
  title: z
    .string({ error: "Escribe el título" })
    .trim()
    .min(1, { error: "Escribe el título" })
    .max(BOOK_LIMITS.titleMax, { error: `El título admite hasta ${BOOK_LIMITS.titleMax} caracteres` }),
  author: z
    .string({ error: "Escribe el autor" })
    .trim()
    .min(1, { error: "Escribe el autor" })
    .max(BOOK_LIMITS.authorMax, { error: `El autor admite hasta ${BOOK_LIMITS.authorMax} caracteres` }),
  status: bookStatusSchema,
  rating: z.preprocess(
    emptyToNull,
    z.coerce
      .number({ error: "Elige una valoración de 1 a 5" })
      .int({ error: "Elige una valoración de 1 a 5" })
      .min(BOOK_LIMITS.ratingMin, { error: "Elige una valoración de 1 a 5" })
      .max(BOOK_LIMITS.ratingMax, { error: "Elige una valoración de 1 a 5" })
      .nullable(),
  ),
  pages: z.preprocess(
    emptyToNull,
    z.coerce
      .number({ error: "Escribe un número de páginas" })
      .int({ error: "Las páginas deben ser un número entero" })
      .min(BOOK_LIMITS.pagesMin, { error: "Las páginas deben ser al menos 1" })
      .max(BOOK_LIMITS.pagesMax, { error: `Las páginas no pueden pasar de ${BOOK_LIMITS.pagesMax}` })
      .nullable(),
  ),
  notes: z.preprocess(
    emptyToNull,
    z
      .string()
      .trim()
      .max(BOOK_LIMITS.notesMax, { error: `Las notas admiten hasta ${BOOK_LIMITS.notesMax} caracteres` })
      .nullable(),
  ),
  finished_at: z.preprocess(
    emptyToNull,
    z.iso.date({ error: "Escribe una fecha válida" }).nullable(),
  ),
});

export type BookInput = z.infer<typeof bookInputSchema>;

export type BookField = keyof BookInput;

export const BOOK_FIELDS: readonly BookField[] = [
  "title",
  "author",
  "status",
  "rating",
  "pages",
  "notes",
  "finished_at",
];

/** Extrae los campos del libro de un FormData (ignora cualquier otro, como user_id). */
export function bookFormDataToObject(formData: FormData): Record<BookField, FormDataEntryValue | null> {
  return {
    title: formData.get("title"),
    author: formData.get("author"),
    status: formData.get("status"),
    rating: formData.get("rating"),
    pages: formData.get("pages"),
    notes: formData.get("notes"),
    finished_at: formData.get("finished_at"),
  };
}

export const statusChangeSchema = z.object({
  id: bookIdSchema,
  status: bookStatusSchema,
});

const firstValue = (value: unknown) => (Array.isArray(value) ? value[0] : value);

export const listFiltersSchema = z.object({
  estado: z.preprocess(firstValue, bookStatusSchema.optional()),
  q: z.preprocess(
    firstValue,
    z.string().trim().max(BOOK_LIMITS.searchMax).optional(),
  ),
});

export type ListFilters = z.infer<typeof listFiltersSchema>;

/** Valida los searchParams del listado; si algo no es válido, se ignora ese filtro. */
export function parseListFilters(searchParams: Record<string, string | string[] | undefined>): ListFilters {
  const estado = listFiltersSchema.shape.estado.safeParse(searchParams.estado);
  const q = listFiltersSchema.shape.q.safeParse(searchParams.q);
  return {
    estado: estado.success ? estado.data : undefined,
    q: q.success && q.data ? q.data : undefined,
  };
}
