const TIME_ZONE = "Europe/Madrid";

/** Fecha de hoy en formato YYYY-MM-DD según la hora de España. */
export function todayISO(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Año en curso según la hora de España. */
export function currentYear(now: Date = new Date()): number {
  return Number(todayISO(now).slice(0, 4));
}

/** Convierte "2026-03-14" en "14 mar 2026". */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(new Date(`${isoDate}T00:00:00Z`))
    .replace(".", "");
}
