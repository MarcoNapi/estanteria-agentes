import { z } from "zod";

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;
export const DEFAULT_AFTER_LOGIN = "/estanteria";

const emailSchema = z
  .string({ error: "Escribe tu correo" })
  .trim()
  .toLowerCase()
  .min(1, { error: "Escribe tu correo" })
  .pipe(z.email({ error: "Escribe un correo válido" }).max(254, { error: "El correo es demasiado largo" }));

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string({ error: "Escribe tu contraseña" })
    .min(1, { error: "Escribe tu contraseña" })
    .max(PASSWORD_MAX, { error: "Correo o contraseña incorrectos" }),
});

export const registerSchema = z.object({
  email: emailSchema,
  password: z
    .string({ error: "Escribe una contraseña" })
    .min(PASSWORD_MIN, { error: `La contraseña necesita al menos ${PASSWORD_MIN} caracteres` })
    .max(PASSWORD_MAX, { error: `La contraseña admite hasta ${PASSWORD_MAX} caracteres` }),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

/**
 * Ruta interna a la que volver tras iniciar sesión (SEG-09):
 * empieza por "/" y no por "//" ni "/\" (que el navegador trata como otro dominio).
 */
export const nextPathSchema = z
  .string()
  .max(512)
  .regex(/^\/(?![/\\])[^\s\\]*$/);

export function safeNextPath(value: unknown): string {
  const raw = Array.isArray(value) ? value[0] : value;
  const result = nextPathSchema.safeParse(raw);
  return result.success ? result.data : DEFAULT_AFTER_LOGIN;
}
