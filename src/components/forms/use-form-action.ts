"use client";

import { startTransition, useActionState, type FormEvent } from "react";

/**
 * Envuelve useActionState para que el formulario no se vacíe tras un error:
 * con JavaScript se envía desde onSubmit (sin el reinicio automático de React),
 * y sin JavaScript sigue funcionando como envío normal al Server Action.
 */
export function useFormAction<State>(
  action: (state: Awaited<State>, formData: FormData) => State | Promise<State>,
  initialState: Awaited<State>,
) {
  const [state, formAction, pending] = useActionState(action, initialState);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return { state, formAction, pending, onSubmit };
}
