import "server-only";
import { buildTitleAuthorFilter } from "@/lib/books/search";
import type { Book, BookStatsInput } from "@/lib/books/types";
import type { createClient } from "@/lib/supabase/server";
import type { ListFilters } from "@/lib/validation/book";

type ServerClient = Awaited<ReturnType<typeof createClient>>;

const TABLE = "estanteria_books";
const BOOK_COLUMNS =
  "id, user_id, title, author, status, rating, pages, notes, finished_at, created_at, updated_at";

/** Error genérico para la interfaz: el detalle de Supabase solo va al log del servidor. */
function failure(context: string, error: unknown): Error {
  console.error(`[estanteria] ${context}`, error);
  return new Error("No hemos podido cargar tus libros.");
}

/** Libros del usuario con los filtros del listado, más recientes primero. */
export async function listBooks(supabase: ServerClient, userId: string, filters: ListFilters): Promise<Book[]> {
  let query = supabase
    .from(TABLE)
    .select(BOOK_COLUMNS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (filters.estado) {
    query = query.eq("status", filters.estado);
  }
  if (filters.q) {
    query = query.or(buildTitleAuthorFilter(filters.q));
  }

  const { data, error } = await query;
  if (error) throw failure("listBooks", error);
  return data;
}

/** Campos mínimos de todos los libros del usuario para las estadísticas. */
export async function listStatsInput(supabase: ServerClient, userId: string): Promise<BookStatsInput[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("status, rating, pages, finished_at")
    .eq("user_id", userId);
  if (error) throw failure("listStatsInput", error);
  return data;
}

/** Un libro del usuario, o null si no existe o es de otra persona. */
export async function getBook(supabase: ServerClient, userId: string, id: string): Promise<Book | null> {
  const { data, error } = await supabase
    .from(TABLE)
    .select(BOOK_COLUMNS)
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw failure("getBook", error);
  return data;
}
