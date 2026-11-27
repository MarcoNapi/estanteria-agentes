import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

/**
 * Cliente con la clave secreta. Se salta la RLS, así que solo se usa para dar de alta
 * usuarios en el registro (auth.admin.createUser). Nunca para leer o escribir libros.
 */
export function createAdminClient() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("Falta SUPABASE_SECRET_KEY");
  }
  return createClient(supabaseEnv().url, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
