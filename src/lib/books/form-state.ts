import type { FormState } from "@/lib/forms";
import type { BookField } from "@/lib/validation/book";
import type { BookStatus } from "./types";

export type BookFormState = FormState<BookField>;

/** Valores iniciales del formulario de libro (cadenas, como en el HTML). */
export type BookFormValues = {
  title: string;
  author: string;
  status: BookStatus;
  rating: string;
  pages: string;
  notes: string;
  finished_at: string;
};

export const EMPTY_BOOK_VALUES: BookFormValues = {
  title: "",
  author: "",
  status: "pendiente",
  rating: "",
  pages: "",
  notes: "",
  finished_at: "",
};
