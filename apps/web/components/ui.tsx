import { cn } from "@/lib/utils";
import type {
  ReactNode,
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

export function Card({
  style,
  children,
  className = "",
}: {
  style?: React.CSSProperties;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      style={style}
      className={cn(
        "rounded-[28px] border border-[color:var(--panel-border)] bg-[var(--panel-bg)] shadow-[0_18px_45px_-24px_rgba(15,23,42,0.25)] backdrop-blur",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Button({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-px",
        "bg-slate-950 text-white shadow-sm shadow-slate-950/20 hover:bg-slate-900",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
        "disabled:pointer-events-none disabled:opacity-60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({
  error = false,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={error || undefined}
      className={cn(
        "box-border w-full rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition",
        "placeholder:text-slate-400 focus:border-emerald-300 focus:ring-2 focus:ring-[var(--focus)]",
        error && "border-rose-300 focus:border-rose-400 focus:ring-rose-200/70",
        className,
      )}
    />
  );
}

export function FieldError({
  id,
  children,
}: {
  id?: string;
  children?: ReactNode;
}) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 pl-1 text-xs text-rose-600">
      {children}
    </p>
  );
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <p
      role="alert"
      className="rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-700"
    >
      {children}
    </p>
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "box-border w-full rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition",
        "placeholder:text-slate-400 focus:border-emerald-300 focus:ring-2 focus:ring-[var(--focus)]",
        props.className,
      )}
    />
  );
}

export function Select({
  children,
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "box-border w-full rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition",
        "focus:border-emerald-300 focus:ring-2 focus:ring-[var(--focus)]",
        className,
      )}
    >
      {children}
    </select>
  );
}
export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600",
        className,
      )}
    >
      {children}
    </span>
  );
}

