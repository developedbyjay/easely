"use client";

import { useRouter } from "next/navigation";
import { Shell } from "@/components/shell";
import { Button, Card, FieldError, FormError, Input } from "@/components/ui";
import { useLogin } from "@/hooks/use-mutation";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import {
  emptyServerError,
  getFieldErrors,
  loginSchema,
  parseAuthApiError,
  type LoginValues,
} from "@/lib/auth-validation";

const initialValues: LoginValues = { email: "", password: "" };

type Field = keyof LoginValues;

export default function LoginPage() {
  const login = useLogin();
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(
    emptyServerError<LoginValues>(),
  );
  const [visible, setVisible] = useState(true);

  const errors = getFieldErrors(loginSchema, values);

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) return;

    setServerError(emptyServerError());
    try {
      await login.mutateAsync(parsed.data);
      router.push("/dashboard");
    } catch (error) {
      setServerError(parseAuthApiError<LoginValues>(error));
    }
  }

  const emailError = errorFor("email");
  const passwordError = errorFor("password");

  return (
    <Shell>
      <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-6 py-12">
        <Card className="w-full p-8 sm:p-10">
          <h1 className="text-3xl font-semibold text-slate-950">Login</h1>
          <p className="mt-2 text-sm text-slate-500">
            Access your merchant dashboard.
          </p>
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <Input
                placeholder="Email"
                type="email"
                autoComplete="email"
                value={values.email}
                error={!!emailError}
                aria-describedby={emailError ? "login-email-error" : undefined}
                onChange={(e) => setField("email", e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              />
              <FieldError id="login-email-error">{emailError}</FieldError>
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
                  autoComplete="current-password"
                  value={values.password}
                  error={!!passwordError}
                  aria-describedby={
                    passwordError ? "login-password-error" : undefined
                  }
                  onChange={(e) => setField("password", e.target.value)}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, password: true }))
                  }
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
              <FieldError id="login-password-error">{passwordError}</FieldError>
            </div>

            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? "Signing in..." : "Login"}
            </Button>
            <div className="text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <a
                href="/register"
                className="font-medium text-slate-700 hover:underline"
              >
                Register
              </a>
            </div>
            <FormError>{serverError.formError}</FormError>
          </form>
        </Card>
      </main>
    </Shell>
  );
}
