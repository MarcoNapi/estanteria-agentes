import { describe, expect, it } from "vitest";
import { DEFAULT_AFTER_LOGIN, loginSchema, nextPathSchema, registerSchema, safeNextPath } from "./auth";

describe("loginSchema", () => {
  it("acepta correo y contraseña y normaliza el correo", () => {
    const result = loginSchema.safeParse({ email: "  Ana@Ejemplo.ES ", password: "x" });
    expect(result.success).toBe(true);
    expect(result.data?.email).toBe("ana@ejemplo.es");
  });

  it.each([
    ["correo vacío", { email: "", password: "secreta123" }, "email"],
    ["correo mal formado", { email: "ana@", password: "secreta123" }, "email"],
    ["contraseña vacía", { email: "ana@ejemplo.es", password: "" }, "password"],
  ])("rechaza %s", (_name, input, field) => {
    const result = loginSchema.safeParse(input);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path[0]).toBe(field);
  });
});

describe("registerSchema", () => {
  it("acepta una contraseña de 8 caracteres", () => {
    expect(registerSchema.safeParse({ email: "ana@ejemplo.es", password: "12345678" }).success).toBe(true);
  });

  it("rechaza una contraseña de menos de 8 caracteres", () => {
    const result = registerSchema.safeParse({ email: "ana@ejemplo.es", password: "1234567" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("La contraseña necesita al menos 8 caracteres");
  });

  it("rechaza una contraseña de más de 72 caracteres", () => {
    expect(registerSchema.safeParse({ email: "ana@ejemplo.es", password: "x".repeat(73) }).success).toBe(false);
  });

  it("rechaza un correo no válido", () => {
    expect(registerSchema.safeParse({ email: "no-es-correo", password: "12345678" }).success).toBe(false);
  });
});

describe("safeNextPath", () => {
  it.each(["/estanteria", "/estanteria/nuevo", "/estanteria?estado=leido"])("acepta la ruta interna %s", (path) => {
    expect(safeNextPath(path)).toBe(path);
  });

  it.each([
    "//evil.com",
    "/\\evil.com",
    "https://evil.com",
    "evil.com",
    "javascript:alert(1)",
    "/ruta con espacios",
    "",
    undefined,
    null,
    42,
  ])("rechaza %j y usa la ruta por defecto", (value) => {
    expect(safeNextPath(value)).toBe(DEFAULT_AFTER_LOGIN);
  });

  it("toma el primer valor si llega repetido", () => {
    expect(safeNextPath(["/estanteria/nuevo", "//evil.com"])).toBe("/estanteria/nuevo");
  });
});

describe("nextPathSchema", () => {
  it("acepta rutas internas", () => {
    expect(nextPathSchema.safeParse("/estanteria/nuevo").success).toBe(true);
  });

  it.each(["//evil.com", "/\\evil.com", "http://evil.com", "estanteria"])("rechaza %j", (value) => {
    expect(nextPathSchema.safeParse(value).success).toBe(false);
  });
});
