import { describe, expect, it } from "vitest";
import { applyStatusRules } from "./rules";

const TODAY = "2026-11-27";

describe("applyStatusRules", () => {
  it("pone la fecha de hoy al pasar a leído sin fecha de fin", () => {
    expect(applyStatusRules({ status: "leido", rating: null, finished_at: null }, TODAY)).toEqual({
      status: "leido",
      rating: null,
      finished_at: TODAY,
    });
  });

  it("respeta la fecha de fin y la valoración de un libro leído", () => {
    expect(applyStatusRules({ status: "leido", rating: 4, finished_at: "2026-01-10" }, TODAY)).toEqual({
      status: "leido",
      rating: 4,
      finished_at: "2026-01-10",
    });
  });

  it.each(["pendiente", "leyendo"] as const)("borra valoración y fecha al pasar a %s", (status) => {
    expect(applyStatusRules({ status, rating: 5, finished_at: "2026-01-10" }, TODAY)).toEqual({
      status,
      rating: null,
      finished_at: null,
    });
  });

  it("conserva el resto de campos", () => {
    const result = applyStatusRules(
      { title: "Rayuela", status: "pendiente" as const, rating: 3, finished_at: null },
      TODAY,
    );
    expect(result.title).toBe("Rayuela");
  });
});
