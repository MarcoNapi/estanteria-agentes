import type { ReactNode } from "react";
import { labelBase } from "@/components/ui/styles";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
};

/** Etiqueta, control, ayuda y error de un campo. El control debe usar `id` y describedBy. */
export function Field({ id, label, error, hint, optional, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={labelBase}>
        {label}
        {optional ? <span className="ml-1 font-normal text-ink-muted">(opcional)</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-oxblood">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Atributos de accesibilidad para el control de un campo. */
export function fieldA11y(id: string, error?: string, hint?: string) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  } as const;
}
