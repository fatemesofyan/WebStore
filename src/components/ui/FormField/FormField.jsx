"use client";

import { useId, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function FormField({ label, name, icon: Icon, type = "text", error, onEdit, onChange, ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const passwordLabel = name === "confirmPassword" ? "تکرار رمز عبور" : "رمز عبور";
  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-text-primary">{label}</label>
      <div className="relative">
        {Icon && <Icon aria-hidden="true" size={18} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-ink" />}
        <input
          {...props}
          id={id}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => { onEdit?.(name); onChange?.(event); }}
          className={`min-h-11 w-full rounded-lg border bg-surface-page/60 py-2 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-border-focus focus:ring-1 focus:ring-brand-primary disabled:opacity-60 ${Icon ? "pr-11" : "pr-3.5"} ${isPassword ? "pl-12" : "pl-3.5"} ${error ? "border-status-error" : "border-border-strong/60"}`}
        />
        {isPassword && (
          <button type="button" aria-label={`${visible ? "پنهان کردن" : "نمایش"} ${passwordLabel}`}
            aria-pressed={visible} disabled={props.disabled}
            onClick={() => setVisible((previous) => !previous)}
            className="absolute end-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-md text-text-secondary hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-border-focus disabled:opacity-50">
            {visible ? <FiEyeOff aria-hidden="true" size={19} /> : <FiEye aria-hidden="true" size={19} />}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="text-xs leading-5 text-status-error">{error}</p>}
    </div>
  );
}
