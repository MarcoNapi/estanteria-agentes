"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { todayISO } from "@/lib/books/dates";
import type { BookFormState } from "@/lib/books/form-state";
import { applyStatusRules } from "@/lib/books/rules";
import { fieldErrorsOf, GENERIC_ERROR } from "@/lib/forms";
import { createClient } from "@/lib/supabase/server";
import { bookFormDataToObject, bookIdSchema, bookInputSchema, type BookField } from "@/lib/validation/book";

const NOT_FOUND = "No encontramos ese libro en tu estantería.";

export type DeleteBookState = {
  message?: string;
};

export async function updateBook(_prev: BookFormState, formData: FormData): Promise<BookFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/entrar");
  }

  const id = bookIdSchema.safeParse(formData.get("id"));
  if (!id.success) {
    return { message: NOT_FOUND };
  }
  const parsed = bookInputSchema.safeParse(bookFormDataToObject(formData));
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsOf<BookField>(parsed.error) };
  }

  const book = applyStatusRules(parsed.data, todayISO());
  const { data, error } = await supabase
    .from("estanteria_books")
    .update(book)
    .eq("id", id.data)
    .eq("user_id", user.id)
    .select("id");

  if (error) {
    console.error("[estanteria] updateBook", error);
    return { message: GENERIC_ERROR };
  }
  if (data.length === 0) {
    return { message: NOT_FOUND };
  }

  revalidatePath("/estanteria");
  revalidatePath(`/estanteria/${id.data}`);
  redirect("/estanteria");
}

export async function deleteBook(_prev: DeleteBookState, formData: FormData): Promise<DeleteBookState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/entrar");
  }

  const id = bookIdSchema.safeParse(formData.get("id"));
  if (!id.success) {
    return { message: NOT_FOUND };
  }

  const { data, error } = await supabase
    .from("estanteria_books")
    .delete()
    .eq("id", id.data)
    .eq("user_id", user.id)
    .select("id");

  if (error) {
    console.error("[estanteria] deleteBook", error);
    return { message: "No se ha podido borrar el libro. Inténtalo de nuevo en unos minutos." };
  }
  if (data.length === 0) {
    return { message: NOT_FOUND };
  }

  revalidatePath("/estanteria");
  redirect("/estanteria");
}
