import { describe, expect, it } from "vitest";
import {
  bookFormDataToObject,
  bookIdSchema,
  bookInputSchema,
  bookStatusSchema,
  parseListFilters,
  statusChangeSchema,
} from "./book";

const valid = {
  title: "  Rayuela  ",
  author: "Julio Cortázar",
  status: "leido",
  rating: "4",
  pages: "600",
  notes: "",
  finished_at: "2026-03-14",
};

describe("bookInputSchema", () => {
  it("acepta un libro completo y normaliza los valores", () => {
    const result = bookInputSchema.safeParse(valid);
    expect(result.success).toBe(true);
    expect(result.data).toEqual({
      title: "Rayuela",
      author: "Julio Cortázar",
      status: "leido",
      rating: 4,
      pages: 600,
      notes: null,
      finished_at: "2026-03-14",
    });
  });

  it("convierte los opcionales vacíos en null", () => {
    const result = bookInputSchema.safeParse({ title: "A", author: "B", status: "pendiente", rating: "", pages: " ", finished_at: "" });
    expect(result.success).toBe(true);
    expect(result.data).toMatchObject({ rating: null, pages: null, notes: null, finished_at: null });
  });

  it("acepta los límites exactos", () => {
    const result = bookInputSchema.safeParse({
      ...valid,
      title: "t".repeat(200),
      author: "a".repeat(120),
      notes: "n".repeat(2000),
      pages: "20000",
      rating: "1",
    });
    expect(result.success).toBe(true);
  });

  it.each([
    ["título vacío", { title: "   " }, "title"],
    ["título largo", { title: "t".repeat(201) }, "title"],
    ["autor vacío", { author: "" }, "author"],
    ["autor largo", { author: "a".repeat(121) }, "author"],
    ["estado desconocido", { status: "abandonado" }, "status"],
    ["valoración 0", { rating: "0" }, "rating"],
    ["valoración 6", { rating: "6" }, "rating"],
    ["valoración decimal", { rating: "3.5" }, "rating"],
    ["páginas 0", { pages: "0" }, "pages"],
    ["páginas excesivas", { pages: "20001" }, "pages"],
    ["páginas no numéricas", { pages: "muchas" }, "pages"],
    ["notas largas", { notes: "n".repeat(2001) }, "notes"],
    ["fecha imposible", { finished_at: "2026-02-30" }, "finished_at"],
    ["fecha con otro formato", { finished_at: "14/03/2026" }, "finished_at"],
  ])("rechaza %s", (_name, override, field) => {
    const result = bookInputSchema.safeParse({ ...valid, ...override });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path[0]).toBe(field);
  });

  it("ignora user_id aunque venga en el formulario", () => {
    const formData = new FormData();
    Object.entries(valid).forEach(([key, value]) => formData.set(key, value));
    formData.set("user_id", "8b0f2a8e-7a3c-4a0e-9d0b-1f2e3d4c5b6a");
    const result = bookInputSchema.safeParse(bookFormDataToObject(formData));
    expect(result.success).toBe(true);
    expect(result.data).not.toHaveProperty("user_id");
  });
});

describe("bookIdSchema", () => {
  it("acepta un UUID", () => {
    expect(bookIdSchema.safeParse("8b0f2a8e-7a3c-4a0e-9d0b-1f2e3d4c5b6a").success).toBe(true);
  });

  it.each(["", "123", "not-a-uuid", "8b0f2a8e-7a3c-4a0e-9d0b-1f2e3d4c5b6"])("rechaza %j", (value) => {
    expect(bookIdSchema.safeParse(value).success).toBe(false);
  });
});

describe("statusChangeSchema", () => {
  it("acepta id y estado válidos", () => {
    expect(statusChangeSchema.safeParse({ id: "8b0f2a8e-7a3c-4a0e-9d0b-1f2e3d4c5b6a", status: "leyendo" }).success).toBe(true);
  });

  it("rechaza un estado no válido", () => {
    expect(statusChangeSchema.safeParse({ id: "8b0f2a8e-7a3c-4a0e-9d0b-1f2e3d4c5b6a", status: "LEIDO" }).success).toBe(false);
  });

  it("rechaza un id no válido", () => {
    expect(statusChangeSchema.safeParse({ id: "1", status: "leido" }).success).toBe(false);
  });
});

describe("parseListFilters", () => {
  it("lee estado y búsqueda", () => {
    expect(parseListFilters({ estado: "leyendo", q: "  borges " })).toEqual({ estado: "leyendo", q: "borges" });
  });

  it("toma el primer valor si se repite el parámetro", () => {
    expect(parseListFilters({ estado: ["leido", "pendiente"] })).toEqual({ estado: "leido", q: undefined });
  });

  it("ignora valores no válidos o vacíos", () => {
    expect(parseListFilters({ estado: "todos", q: "   " })).toEqual({ estado: undefined, q: undefined });
    expect(parseListFilters({ q: "x".repeat(101) })).toEqual({ estado: undefined, q: undefined });
  });

  it("sin parámetros no filtra", () => {
    expect(parseListFilters({})).toEqual({ estado: undefined, q: undefined });
  });
});

describe("bookStatusSchema", () => {
  it.each(["pendiente", "leyendo", "leido"])("acepta %s", (status) => {
    expect(bookStatusSchema.safeParse(status).success).toBe(true);
  });

  it.each(["", "leído", "Leido", "abandonado", null])("rechaza %j", (status) => {
    expect(bookStatusSchema.safeParse(status).success).toBe(false);
  });
});
