
export default function Button({
  as: Component = "button",
  children,
  onClick,
  className = "",
  type = "button",
  variant = "primary",
  shape = "pill",
  ...props
}) {
  const baseClasses = `
    inline-flex items-center justify-center
    gap-2 px-6 py-2
    text-base font-medium
    transition-all duration-300
    cursor-pointer
    disabled:cursor-not-allowed
    disabled:opacity-60
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-border-focus
    motion-reduce:transition-none
  `;

  const variantClasses = {
    primary: `
      bg-brand-primary text-text-inverse
      hover:bg-brand-primary-hover active:bg-brand-primary-active hover:scale-105
    `,

    secondary: `
      bg-surface-card text-brand-ink
      border-2 border-brand-primary
      hover:bg-brand-primary-hover hover:text-text-inverse active:bg-brand-primary-active hover:scale-105
    `,

    outline: `
      bg-transparent text-brand-ink
      border border-brand-primary
      hover:bg-surface-hover active:bg-surface-active hover:scale-105
    `,

    ghost: `
      bg-transparent text-brand-ink
      border border-brand-primary
      hover:bg-brand-primary-hover hover:text-text-inverse active:bg-brand-primary-active hover:scale-105
    `,

    luxury: `
      border border-accent-gold/40

      bg-linear-to-l
      from-brand-primary
      via-brand-primary-hover
      to-brand-primary-active
      hover:scale-105

      text-text-inverse

      shadow-memora-button

      enabled:hover:-translate-y-0.5
      enabled:hover:shadow-memora-button-hover
      enabled:active:translate-y-0
    `,
    category: `
  bg-text-inverse/5
  text-text-inverse
  border border-text-inverse/35

  backdrop-blur-sm
  hover:bg-text-inverse/15
  hover:border-text-inverse/65
`,
  };

  const shapeClasses = {
    rounded: "rounded-md",
    pill: "rounded-full",
    square: "rounded-none",
  };

  const componentProps = {
    ...props,
    className: `
      ${baseClasses}
      ${variantClasses[variant] ?? variantClasses.primary}
      ${shapeClasses[shape] ?? shapeClasses.pill}
      ${className}
    `,
    ...(Component === "button" ? { type } : {}),
    ...(onClick ? { onClick } : {}),
  };

  return <Component {...componentProps}>{children}</Component>;
}