type FormMessageProps = {
  message?: string;
};

/** Mensaje general del formulario (errores de servidor), anunciado a lectores de pantalla. */
export function FormMessage({ message }: FormMessageProps) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-sm border border-oxblood/30 bg-oxblood-soft px-3 py-2.5 text-sm text-oxblood">
      {message}
    </p>
  );
}
