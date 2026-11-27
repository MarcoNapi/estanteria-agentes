"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { todayISO } from "@/lib/books/dates";
import { applyStatusRules } from "@/lib/books/rules";
import { createClient } from "@/lib/supabase/server";
import { statusChangeSchema } from "@/lib/validation/book";

export type StatusChangeState = {
  message?: string;
};

/** Cambio rápido de estado desde la tarjeta del listado (FUN-06). */
export async function changeStatus(_prev: StatusChangeState, formData: FormData): Promise<StatusChangeState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/entrar");
  }

  const parsed = statusChangeSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    const badId = parsed.error.issues.some((issue) => issue.path[0] === "id");
    return { message: badId ? "No encontramos ese libro." : "Ese estado no es válido." };
  }

  const { id, status } = parsed.data;
  const { data: current, error: readError } = await supabase
    .from("estanteria_books")
    .select("status, rating, finished_at")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (readError) {
    console.error("[estanteria] changeStatus.read", readError);
    return { message: "No se ha podido cambiar el estado." };
  }
  if (!current) {
    return { message: "No encontramos ese libro." };
  }

  const next = applyStatusRules({ ...current, status }, todayISO());
  const { error } = await supabase
    .from("estanteria_books")
    .update(next)
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error("[estanteria] changeStatus.update", error);
    return { message: "No se ha podido cambiar el estado." };
  }

  revalidatePath("/estanteria");
  revalidatePath(`/estanteria/${id}`);
  return {};
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("[estanteria] signOut", error);
    }
  }
  revalidatePath("/", "layout");
  redirect("/entrar");
}
