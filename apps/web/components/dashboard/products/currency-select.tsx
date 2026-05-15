import { useMemo, useState } from "react";
import { CURRENCY_OPTIONS } from "@/lib/currency-options";
import { cn } from "@/lib/utils";

type CurrencySelectProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

export function CurrencySelect({
  value,
  onChange,
  disabled,
  className,
}: CurrencySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = useMemo(
    () => CURRENCY_OPTIONS.find((option) => option.code === value),
    [value],
  );

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition",
          "focus:border-emerald-300 focus:ring-2 focus:ring-[var(--focus)]",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        )}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        disabled={disabled}
      >
        <span className="flex items-center gap-2">
          {selected?.flag ? (
            <img
              src={selected.flag}
              alt=""
              className="h-4 w-4 rounded-sm object-cover"
              loading="lazy"
            />
          ) : (
            <span className="h-4 w-4 rounded-sm bg-slate-200" />
          )}
          <span>
            {selected
              ? `${selected.name} (${selected.code})`
              : "Select currency"}
          </span>
        </span>
        <span className="text-slate-400">▾</span>
      </button>

      {isOpen && (
        <div
          className="absolute z-20 mt-2 max-h-40 w-full overflow-y-auto rounded-2xl border border-[color:var(--panel-border)] bg-white/95 p-2 shadow-lg"
          role="listbox"
        >
          {CURRENCY_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              role="option"
              aria-selected={option.code === value}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-800 hover:bg-slate-100",
                option.code === value && "bg-slate-100",
              )}
              onClick={() => {
                onChange(option.code);
                setIsOpen(false);
              }}
            >
              {option.flag ? (
                <img
                  src={option.flag}
                  alt=""
                  className="h-4 w-4 rounded-sm object-cover"
                  loading="lazy"
                />
              ) : (
                <span className="h-4 w-4 rounded-sm bg-slate-200" />
              )}
              <span>
                {option.name} ({option.code})
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
