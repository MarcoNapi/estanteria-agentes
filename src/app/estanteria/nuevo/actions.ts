"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { todayISO } from "@/lib/books/dates";
import type { BookFormState } from "@/lib/books/form-state";
import { applyStatusRules } from "@/lib/books/rules";
import { fieldErrorsOf, GENERIC_ERROR } from "@/lib/forms";
import { createClient } from "@/lib/supabase/server";
import { bookFormDataToObject, bookInputSchema, type BookField } from "@/lib/validation/book";

export async function createBook(_prev: BookFormState, formData: FormData): Promise<BookFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/entrar");
  }

  const parsed = bookInputSchema.safeParse(bookFormDataToObject(formData));
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsOf<BookField>(parsed.error) };
  }

  const book = applyStatusRules(parsed.data, todayISO());
  const { error } = await supabase.from("estanteria_books").insert(book);
  if (error) {
    console.error("[estanteria] createBook", error);
    return { message: GENERIC_ERROR };
  }

  revalidatePath("/estanteria");
  redirect("/estanteria");
}
