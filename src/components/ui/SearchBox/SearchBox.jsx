"use client";

import { useId } from "react";
import { FiSearch } from "react-icons/fi";

const variants = {
  default: {
    form: "rounded-full bg-surface-search",
    input: "placeholder:text-text-muted",
  },
  luxury: {
    form: "rounded-full bg-surface-search shadow-memora-search hover:border-border-focus",
    input: "font-medium placeholder:text-text-secondary placeholder:opacity-100",
  },
  outline: {
    form: "rounded-lg bg-transparent",
    input: "placeholder:text-text-muted",
  },
};

export default function SearchBox({
  id,
  name = "q",
  placeholder = "جست‌وجو...",
  label = "جست‌وجو",
  submitLabel = "اجرای جست‌وجو",
  action,
  method = "get",
  onSubmit,
  onChange,
  value,
  defaultValue,
  variant = "default",
  disabled = false,
  required = false,
  maxLength = 150,
  dir = "rtl",
  className = "",
  inputClassName = "",
  buttonClassName = "",
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const styles = variants[variant] ?? variants.default;

  return (
    <form
      action={action}
      method={method}
      onSubmit={onSubmit}
      role="search"
      aria-label={label}
      dir={dir}
      className={`
        flex h-12 w-full items-center gap-2 px-3
        border border-border-strong text-text-primary
        transition-colors motion-reduce:transition-none
        focus-within:border-border-focus
        focus-within:ring-2 focus-within:ring-border-focus/30
        ${styles.form}
        ${disabled ? "opacity-50" : ""}
        ${className}
      `}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>

      <input
        {...inputProps}
        id={inputId}
        type="search"
        name={name}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        className={`
          min-w-0 flex-1 bg-transparent text-sm sm:text-base
          text-text-primary outline-none disabled:cursor-not-allowed
          ${styles.input}
          ${inputClassName}
        `}
      />

      <button
        type="submit"
        disabled={disabled}
        aria-label={submitLabel}
        className={`
          grid size-9 shrink-0 place-items-center rounded-md
          text-text-primary transition-colors duration-200
          motion-reduce:transition-none
          enabled:cursor-pointer enabled:hover:text-brand-ink
          focus-visible:outline-1 focus-visible:outline-offset-1
          focus-visible:outline-border-focus disabled:cursor-not-allowed
          ${buttonClassName}
        `}
      >
        <FiSearch size={20} aria-hidden="true" />
      </button>
    </form>
  );
}
