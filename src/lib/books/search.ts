/**
 * Escapa el texto para usarlo como expresión regular literal de Postgres:
 * cualquier metacarácter (incluidos "*", "%", "_" y "\") se busca tal cual.
 */
export function escapeRegexLiteral(text: string): string {
  return text.replace(/[\\^$.|?*+()[\]{}]/g, (char) => `\\${char}`);
}

/** Entrecomilla un valor para la sintaxis de filtros lógicos de PostgREST. */
function quotePostgrestValue(value: string): string {
  return `"${value.replace(/[\\"]/g, (char) => `\\${char}`)}"`;
}

/**
 * Filtro `or` de PostgREST que busca el texto, de forma literal y sin distinguir mayúsculas,
 * en título o autor.
 *
 * Se usa `imatch` (operador `~*` de Postgres) y no `ilike` porque PostgREST convierte
 * siempre el "*" de un patrón ilike en el comodín "%" y no permite escaparlo; con la
 * expresión regular escapada, todos los caracteres del usuario se tratan como texto.
 */
export function buildTitleAuthorFilter(query: string): string {
  const pattern = quotePostgrestValue(escapeRegexLiteral(query));
  return `title.imatch.${pattern},author.imatch.${pattern}`;
}
