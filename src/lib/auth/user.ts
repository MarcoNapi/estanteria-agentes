import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Comprobación de usuario para páginas privadas (defensa en profundidad además de proxy.ts).
 * Usa getUser(), que valida el token contra Supabase Auth.
 *
 * `connection()` saca esta lectura del prerenderizado (también del que hace Next en tiempo de
 * ejecución para las prebúsquedas): getUser() consulta la hora actual para validar el token,
 * y los datos privados del usuario deben leerse siempre en la petición real.
 */
export async function requireUser() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/entrar");
  }
  return { supabase, user };
}
