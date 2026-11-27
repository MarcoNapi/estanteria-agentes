import { Field, fieldA11y } from "@/components/forms/field";
import { inputBase } from "@/components/ui/styles";

type CredentialsFieldsProps = {
  idPrefix: string;
  errors?: Partial<Record<"email" | "password", string>>;
  passwordAutoComplete: "current-password" | "new-password";
  passwordHint?: string;
};

export function CredentialsFields({ idPrefix, errors, passwordAutoComplete, passwordHint }: CredentialsFieldsProps) {
  const emailId = `${idPrefix}-email`;
  const passwordId = `${idPrefix}-password`;
  return (
    <>
      <Field id={emailId} label="Correo electrónico" error={errors?.email}>
        <input
          {...fieldA11y(emailId, errors?.email)}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          className={inputBase}
        />
      </Field>
      <Field id={passwordId} label="Contraseña" error={errors?.password} hint={passwordHint}>
        <input
          {...fieldA11y(passwordId, errors?.password, passwordHint)}
          name="password"
          type="password"
          autoComplete={passwordAutoComplete}
          className={inputBase}
        />
      </Field>
    </>
  );
}
