import { z } from "zod";

export type FormState<Field extends string> = {
  fieldErrors?: Partial<Record<Field, string>>;
  message?: string;
};

export const GENERIC_ERROR = "Algo ha fallado al guardar. Inténtalo de nuevo en unos minutos.";

/** Primer mensaje de error de cada campo, listo para mostrar junto al campo. */
export function fieldErrorsOf<Field extends string>(error: z.ZodError): Partial<Record<Field, string>> {
  const { fieldErrors } = z.flattenError(error);
  const result: Partial<Record<Field, string>> = {};
  for (const [field, messages] of Object.entries(fieldErrors)) {
    const first = Array.isArray(messages) ? messages[0] : undefined;
    if (typeof first === "string") {
      result[field as Field] = first;
    }
  }
  return result;
}
