"use server";

import { redirect } from "next/navigation";
import { fieldErrorsOf, type FormState } from "@/lib/forms";
import { createClient } from "@/lib/supabase/server";
import { loginSchema, safeNextPath } from "@/lib/validation/auth";

export type LoginState = FormState<"email" | "password">;

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsOf(parsed.error) };
  }

  const next = safeNextPath(formData.get("next"));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    if (error.code === "invalid_credentials") {
      return { message: "Correo o contraseña incorrectos" };
    }
    console.error("[estanteria] signIn", error);
    return { message: "No hemos podido iniciar sesión. Inténtalo de nuevo en unos minutos." };
  }

  redirect(next);
}
