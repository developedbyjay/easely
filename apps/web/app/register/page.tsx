"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, FieldError, FormError, Input } from "@/components/ui";
import { useRegister } from "@/hooks/use-mutation";
import { Shell } from "@/components/shell";
import { Eye, EyeClosed } from "lucide-react";
import {
  emptyServerError,
  getFieldErrors,
  parseAuthApiError,
  registerSchema,
  type RegisterValues,
} from "@/lib/auth-validation";

const initialValues: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

type Field = keyof RegisterValues;

export default function RegisterPage() {
  const router = useRouter();
  const register = useRegister();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(
    emptyServerError<RegisterValues>(),
  );
  const [visible, setVisible] = useState(true);

  const errors = getFieldErrors(registerSchema, values);

  // A field only complains once the user has left it, or once they have tried
  // to submit; a server message stays until that field is edited again.
  function errorFor(field: Field) {
    const clientError = submitted || touched[field] ? errors[field] : undefined;
    return clientError ?? serverError.fieldErrors[field];
  }

  function setField(field: Field, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setServerError((prev) => ({
      formError: null,
      fieldErrors: { ...prev.fieldErrors, [field]: undefined },
    }));
  }

  function markTouched(field: Field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) return;

    setServerError(emptyServerError());
    try {
      await register.mutateAsync(parsed.data);
      router.push("/dashboard");
    } catch (error) {
      setServerError(parseAuthApiError<RegisterValues>(error));
    }
  }

  const nameError = errorFor("name");
  const emailError = errorFor("email");
  const passwordError = errorFor("password");
  const confirmError = errorFor("confirmPassword");

  return (
    <Shell>
      <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-6 py-12">
        <Card className="w-full p-8 sm:p-10">
          <h1 className="text-3xl font-semibold text-slate-950">
            Create account
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Start generating storefronts from prompts.
          </p>
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <Input
                placeholder="Full name"
                autoComplete="name"
                value={values.name}
                error={!!nameError}
                aria-describedby={nameError ? "register-name-error" : undefined}
                onChange={(e) => setField("name", e.target.value)}
                onBlur={() => markTouched("name")}
              />
              <FieldError id="register-name-error">{nameError}</FieldError>
            </div>

            <div>
              <Input
                placeholder="Email"
                type="email"
                autoComplete="email"
                value={values.email}
                error={!!emailError}
                aria-describedby={
                  emailError ? "register-email-error" : undefined
                }
                onChange={(e) => setField("email", e.target.value)}
                onBlur={() => markTouched("email")}
              />
              <FieldError id="register-email-error">{emailError}</FieldError>
            </div>

            <div>
              <div
                className={`flex items-center gap-2 rounded-2xl border bg-white/90 px-3 ${
                  passwordError
                    ? "border-rose-300"
                    : "border-[color:var(--panel-border)]"
                }`}
              >
                <Input
                  placeholder="Password"
                  className="border-0 bg-transparent px-0 focus:border-transparent focus:ring-0"
                  type={visible ? "text" : "password"}
                  autoComplete="new-password"
                  value={values.password}
                  error={!!passwordError}
                  aria-describedby={
                    passwordError
                      ? "register-password-error"
                      : "register-password-hint"
                  }
                  onChange={(e) => setField("password", e.target.value)}
                  onBlur={() => markTouched("password")}
                />
                <button
                  type="button"
                  onClick={() => setVisible((prev) => !prev)}
                  aria-label={visible ? "Hide password" : "Show password"}
                  className="text-slate-400 transition hover:text-slate-600"
                >
                  {visible ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeClosed className="h-5 w-5" />
                  )}
                </button>
              </div>
              {passwordError ? (
                <FieldError id="register-password-error">
                  {passwordError}
                </FieldError>
              ) : (
                <p
                  id="register-password-hint"
                  className="mt-1.5 pl-1 text-xs text-slate-500"
                >
                  At least 8 characters, including a letter and a number.
                </p>
              )}
            </div>

            <div>
              <div
                className={`flex items-center gap-2 rounded-2xl border bg-white/90 px-3 ${
                  confirmError
                    ? "border-rose-300"
                    : "border-[color:var(--panel-border)]"
                }`}
              >
                <Input
                  placeholder="Confirm Password"
                  className="border-0 bg-transparent px-0 focus:border-transparent focus:ring-0"
                  type={visible ? "text" : "password"}
                  autoComplete="new-password"
                  value={values.confirmPassword}
                  error={!!confirmError}
                  aria-describedby={
                    confirmError ? "register-confirm-error" : undefined
                  }
                  onChange={(e) => setField("confirmPassword", e.target.value)}
                  onBlur={() => markTouched("confirmPassword")}
                />
                <button
                  type="button"
                  onClick={() => setVisible((prev) => !prev)}
                  aria-label={visible ? "Hide password" : "Show password"}
                  className="text-slate-400 transition hover:text-slate-600"
                >
                  {visible ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeClosed className="h-5 w-5" />
                  )}
                </button>
              </div>
              <FieldError id="register-confirm-error">
                {confirmError}
              </FieldError>
            </div>

            <Button
              className="w-full"
              disabled={register.isPending}
              type="submit"
            >
              {register.isPending ? "Creating account..." : "Register"}
            </Button>
            <div className="text-center text-sm text-slate-500">
              Already have an account?{" "}
              <a
                href="/login"
                className="font-medium text-slate-700 hover:underline"
              >
                Login
              </a>
            </div>
            <FormError>{serverError.formError}</FormError>
          </form>
        </Card>
      </main>
    </Shell>
  );
}
