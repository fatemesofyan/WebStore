
"use client";
import { FiSearch } from "react-icons/fi";
import { useId } from "react";

const variantClasses = {
  default:
    "border-border-strong bg-surface-search " +
    "focus-within:border-border-focus focus-within:border-1",

  gold:
    "border-border-strong bg-surface-search " +
    "focus-within:border-border-focus focus-within:border-1",

  outline:
    "border-border-strong bg-transparent " +
    "focus-within:border-border-focus focus-within:border-1",

 luxury: `
  rounded-full
  border-border-strong

  bg-surface-search

  shadow-memora-search

  hover:bg-surface-search
  hover:border-border-focus

  focus-within:bg-surface-search
  focus-within:border-border-focus

  [&_input]:placeholder:text-text-secondary
  [&_input]:placeholder:opacity-100
  [&_input]:font-medium
`,
};

const shapeClasses = {
  rounded: "rounded-lg",
  pill: "rounded-full",
  square: "rounded-none",
};

const sizeClasses = {
  sm: "h-10 px-2",
  md: "h-12 px-3",
  lg: "h-14 px-4",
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
  shape = "rounded",
  size = "md",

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

  const baseClasses =
    "flex w-full items-center gap-2 border " +
    "text-text-primary transition-colors " +
    "focus-within:ring-2 focus-within:ring-border-focus/30";

  return (
    <form
      action={action}
      method={method}
      onSubmit={onSubmit}
      role="search"
      aria-label={label}
      dir={dir}
      className={`
        ${baseClasses}
        ${variantClasses[variant] ?? variantClasses.default}
        ${shapeClasses[shape] ?? shapeClasses.rounded}
        ${sizeClasses[size] ?? sizeClasses.md}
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
          min-w-0 flex-1 bg-transparent
          text-sm sm:text-base text-text-primary outline-none
          placeholder:text-text-muted
          disabled:cursor-not-allowed
          ${inputClassName}
        `}
      />

<button
  type="submit"
  disabled={disabled}
  aria-label={submitLabel}
  className={`
    grid size-9 shrink-0 place-items-center
    rounded-md text-text-primary

    transition-[color,transform] duration-200 ease-out

    enabled:cursor-pointer
    enabled:hover:text-brand-ink
    motion-safe:enabled:hover:scale-105

    focus-visible:outline-1
    focus-visible:outline-offset-1
    focus-visible:outline-border-focus

    disabled:cursor-not-allowed

    ${buttonClassName}
  `}
>
      <FiSearch size={20} aria-hidden="true" />
      </button>
    </form>
  );
}
