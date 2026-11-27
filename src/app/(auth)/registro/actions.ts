"use server";

import { redirect } from "next/navigation";
import { fieldErrorsOf, type FormState } from "@/lib/forms";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { registerSchema } from "@/lib/validation/auth";

export type RegisterState = FormState<"email" | "password">;

const EMAIL_TAKEN_CODES = new Set(["email_exists", "user_already_exists"]);

export async function signUp(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsOf(parsed.error) };
  }

  const { email, password } = parsed.data;
  const admin = createAdminClient();
  const { error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (createError) {
    if (createError.code && EMAIL_TAKEN_CODES.has(createError.code)) {
      return { fieldErrors: { email: "Ya existe una cuenta con ese correo" } };
    }
    console.error("[estanteria] signUp.createUser", createError);
    return { message: "No hemos podido crear tu cuenta. Inténtalo de nuevo en unos minutos." };
  }

  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  if (signInError) {
    console.error("[estanteria] signUp.signIn", signInError);
    return { message: "Tu cuenta está creada, pero no hemos podido iniciar sesión. Prueba desde Entrar." };
  }

  redirect("/estanteria");
}
