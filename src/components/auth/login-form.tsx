"use client";

import { useId } from "react";
import { signIn, type LoginState } from "@/app/(auth)/entrar/actions";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { useFormAction } from "@/components/forms/use-form-action";
import { buttonPrimary } from "@/components/ui/styles";
import { CredentialsFields } from "./credentials-fields";

const initialState: LoginState = {};

export function LoginForm({ next }: { next: string }) {
  const idPrefix = useId();
  const { state, formAction, pending, onSubmit } = useFormAction(signIn, initialState);

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <FormMessage message={state.message} />
      <CredentialsFields
        idPrefix={idPrefix} errors={state.fieldErrors} passwordAutoComplete="current-password" />
      <SubmitButton pending={pending} label="Entrar" pendingLabel="Entrando…" className={`${buttonPrimary} w-full`} />
    </form>
  );
}
