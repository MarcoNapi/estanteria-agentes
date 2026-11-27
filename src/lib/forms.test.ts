import { describe, expect, it } from "vitest";
import { z } from "zod";
import { fieldErrorsOf } from "./forms";

describe("fieldErrorsOf", () => {
  it("devuelve el primer mensaje de cada campo", () => {
    const schema = z.object({
      name: z.string().min(3, { error: "Corto" }).regex(/^[a-z]+$/, { error: "Letras" }),
      age: z.number({ error: "Número" }),
    });
    const result = schema.safeParse({ name: "1", age: "x" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(fieldErrorsOf(result.error)).toEqual({ name: "Corto", age: "Número" });
    }
  });
});
