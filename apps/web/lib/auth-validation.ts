import { z } from "zod";

const emailField = z
  .string()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Enter a valid email address"));

export const loginSchema = z.object({
  email: emailField,
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Full name is required")
      .min(2, "Full name must be at least 2 characters")
      .max(60, "Full name must be 60 characters or less"),
    email: emailField,
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Za-z]/, "Password must contain at least one letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;

export type FieldErrors<Values> = Partial<Record<keyof Values, string>>;

/**
 * Runs a schema and keeps the first message reported for each field, so a
 * field never shows a stack of messages at once.
 */
export function getFieldErrors<Values>(
  schema: z.ZodType<Values>,
  values: unknown,
): FieldErrors<Values> {
  const result = schema.safeParse(values);
  if (result.success) return {};

  const errors: FieldErrors<Values> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof Values | undefined;
    if (field !== undefined && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

export type ServerError<Values> = {
  formError: string | null;
  fieldErrors: FieldErrors<Values>;
};

export const emptyServerError = <Values,>(): ServerError<Values> => ({
  formError: null,
  fieldErrors: {},
});

// Messages that describe the submission as a whole rather than one field.
const FORM_LEVEL = [
  /invalid (email or password|credentials)/i,
  /unauthori[sz]ed/i,
];

const FIELD_MATCHERS: Array<[RegExp, string]> = [
  [/confirm password|passwords do not match/i, "confirmPassword"],
  [/password/i, "password"],
  [/email/i, "email"],
  [/name/i, "name"],
];

/**
 * Turns an API failure into the same shape as client-side validation, so both
 * kinds of error render in the same places. The API reports validation
 * failures as `Validation Error: msg one, msg two`.
 */
export function parseAuthApiError<Values>(error: unknown): ServerError<Values> {
  const parsed = emptyServerError<Values>();
  const raw = error instanceof Error ? error.message.trim() : "";

  if (!raw) {
    parsed.formError = "Something went wrong. Please try again.";
    return parsed;
  }
  if (/network error/i.test(raw)) {
    parsed.formError =
      "Can't reach the server. Check your connection and try again.";
    return parsed;
  }
  if (/timeout/i.test(raw)) {
    parsed.formError = "The request timed out. Please try again.";
    return parsed;
  }

  const parts = raw
    .replace(/^validation error:\s*/i, "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const part of parts) {
    const field = FORM_LEVEL.some((pattern) => pattern.test(part))
      ? undefined
      : FIELD_MATCHERS.find(([pattern]) => pattern.test(part))?.[1];

    if (field) {
      const key = field as keyof Values;
      if (!parsed.fieldErrors[key]) parsed.fieldErrors[key] = part;
    } else {
      parsed.formError = parsed.formError ? `${parsed.formError} ${part}` : part;
    }
  }

  if (!parsed.formError && Object.keys(parsed.fieldErrors).length === 0) {
    parsed.formError = raw;
  }
  return parsed;
}
