export const BOOK_STATUSES = ["pendiente", "leyendo", "leido"] as const;

export type BookStatus = (typeof BOOK_STATUSES)[number];

export const STATUS_LABELS: Record<BookStatus, string> = {
  pendiente: "Pendiente",
  leyendo: "Leyendo",
  leido: "Leído",
};

export type Book = {
  id: string;
  user_id: string;
  title: string;
  author: string;
  status: BookStatus;
  rating: number | null;
  pages: number | null;
  notes: string | null;
  finished_at: string | null;
  created_at: string;
  updated_at: string;
};

export type BookStatusFields = Pick<Book, "status" | "rating" | "finished_at">;

export type BookStatsInput = Pick<Book, "status" | "rating" | "pages" | "finished_at">;

export type BookStats = {
  total: number;
  leidos: number;
  leyendo: number;
  pendientes: number;
  paginasLeidas: number;
  valoracionMedia: number | null;
  leidosEsteAno: number;
};
