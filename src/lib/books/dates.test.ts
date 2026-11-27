import { describe, expect, it } from "vitest";
import { currentYear, formatDate, todayISO } from "./dates";

describe("todayISO", () => {
  it("usa la fecha de España", () => {
    expect(todayISO(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
    expect(todayISO(new Date("2026-06-15T10:00:00Z"))).toBe("2026-06-15");
  });
});

describe("currentYear", () => {
  it("devuelve el año en España", () => {
    expect(currentYear(new Date("2026-12-31T23:30:00Z"))).toBe(2027);
  });
});

describe("formatDate", () => {
  it("formatea en español sin desfase horario", () => {
    expect(formatDate("2026-03-01")).toBe("1 mar 2026");
  });
});
