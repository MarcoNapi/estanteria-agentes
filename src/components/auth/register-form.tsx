"use client";

import { useId } from "react";
import { signUp, type RegisterState } from "@/app/(auth)/registro/actions";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { useFormAction } from "@/components/forms/use-form-action";
import { buttonPrimary } from "@/components/ui/styles";
import { PASSWORD_MIN } from "@/lib/validation/auth";
import { CredentialsFields } from "./credentials-fields";

const initialState: RegisterState = {};

export function RegisterForm() {
  const idPrefix = useId();
  const { state, formAction, pending, onSubmit } = useFormAction(signUp, initialState);

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="space-y-5">
      <FormMessage message={state.message} />
      <CredentialsFields
        idPrefix={idPrefix}
        errors={state.fieldErrors}
        passwordAutoComplete="new-password"
        passwordHint={`Al menos ${PASSWORD_MIN} caracteres.`}
      />
      <SubmitButton
        pending={pending}
        label="Crear cuenta"
        pendingLabel="Creando tu cuenta…"
        className={`${buttonPrimary} w-full`}
      />
    </form>
  );
}
