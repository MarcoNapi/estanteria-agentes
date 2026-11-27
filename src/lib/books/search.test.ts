import { describe, expect, it } from "vitest";
import { buildTitleAuthorFilter, escapeRegexLiteral } from "./search";

describe("escapeRegexLiteral", () => {
  it("deja igual el texto normal", () => {
    expect(escapeRegexLiteral("Cien años de soledad")).toBe("Cien años de soledad");
  });

  it("escapa el asterisco para buscarlo como texto", () => {
    expect(escapeRegexLiteral("*")).toBe("\\*");
    expect(escapeRegexLiteral("a*b")).toBe("a\\*b");
  });

  it("escapa todos los metacaracteres de las expresiones regulares", () => {
    expect(escapeRegexLiteral("\\^$.|?*+()[]{}")).toBe("\\\\\\^\\$\\.\\|\\?\\*\\+\\(\\)\\[\\]\\{\\}");
  });

  it("no toca los comodines de LIKE, que en una expresión regular son texto", () => {
    expect(escapeRegexLiteral("100%_")).toBe("100%_");
  });

  it("el resultado solo coincide con el texto literal", () => {
    const literal = new RegExp(escapeRegexLiteral("a*b.(c)"), "i");
    expect(literal.test("Libro A*B.(C) bis")).toBe(true);
    expect(literal.test("axb.(c)")).toBe(false);
    expect(literal.test("aab-(c)")).toBe(false);
  });
});

describe("buildTitleAuthorFilter", () => {
  it("busca en título y autor sin distinguir mayúsculas", () => {
    expect(buildTitleAuthorFilter("borges")).toBe('title.imatch."borges",author.imatch."borges"');
  });

  it("entrecomilla comas, paréntesis y comillas", () => {
    expect(buildTitleAuthorFilter('a,b "c"')).toBe('title.imatch."a,b \\"c\\"",author.imatch."a,b \\"c\\""');
  });

  it("duplica la barra del escape dentro de las comillas de PostgREST", () => {
    expect(buildTitleAuthorFilter("*")).toBe('title.imatch."\\\\*",author.imatch."\\\\*"');
  });
});
