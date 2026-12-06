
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
    focus-visible:outline-accent-gold
    motion-reduce:transition-none
  `;

  const variantClasses = {
    primary: `
      bg-brand-primary text-white
      hover:bg-brand-primary hover:scale-105"
    `,

    secondary: `
      bg-surface-card text-brand-primary
      border-2 border-brand-primary
      hover:bg-brand-primary hover:text-white hover:scale-105"
    `,

    outline: `
      bg-transparent text-brand-primary
      border border-brand-primary
      hover:bg-surface-hover hover:scale-105"
    `,

    ghost: `
      bg-transparent text-brand-primary
      border border-brand-primary
      hover:bg-brand-primary hover:text-white hover:scale-105"
    `,

    luxury: `
      border border-accent-gold/40

      bg-linear-to-l
      from-accent-gold-hover
      via-brand-primary-hover
      to-brand-primary-active
hover:scale-105

      text-white

      shadow-[0_8px_22px_rgba(104,69,34,0.20)]

      enabled:hover:-translate-y-0.5
      enabled:hover:shadow-[0_12px_26px_rgba(104,69,34,0.28)]
      enabled:active:translate-y-0
    `,
    category: `
  bg-white/5
  text-white
  border border-white/35

  backdrop-blur-sm
  hover:bg-white/15
  hover:border-white/65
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