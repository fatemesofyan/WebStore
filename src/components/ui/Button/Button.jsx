// Category and newsletter retain their established visual treatments.
const legacyBaseClasses = `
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

const baseClasses = `
  inline-flex min-h-11 items-center justify-center
  gap-2 rounded-md px-6 py-2
  text-base font-medium
  transition-colors duration-200
  cursor-pointer disabled:cursor-not-allowed disabled:opacity-60
  focus-visible:outline-2 focus-visible:outline-offset-2
  motion-reduce:transition-none
`;

const variants = {
  primary: `
    border border-transparent bg-brand-primary text-text-inverse
    hover:bg-brand-primary-hover active:bg-brand-primary-active
  `,
  outline: `
    border border-brand-primary bg-transparent text-brand-ink
    hover:bg-surface-hover active:bg-surface-active
  `,
  subtle: `
    border border-border-default bg-surface-card text-text-primary
    hover:bg-surface-hover active:bg-surface-active
  `,
  finder: `
    border border-accent-gold/75 bg-accent-gold-muted
    text-brand-primary-active hover:bg-brand-primary-soft
    active:bg-brand-primary-subtle
    lg:bg-brand-primary-active lg:text-text-inverse
    lg:hover:bg-brand-primary-hover lg:active:bg-brand-primary-active
    focus-visible:outline-accent-on-dark
  `,
  category: `
    rounded-md bg-text-inverse/5 text-text-inverse
    border border-text-inverse/35 backdrop-blur-sm
    hover:bg-text-inverse/15 hover:border-text-inverse/65
  `,
  newsletter: `
    rounded-full bg-brand-primary text-text-inverse
    hover:bg-brand-primary-hover active:bg-brand-primary-active hover:scale-105
  `,
};

export default function Button({
  as: Component = "button",
  children,
  className = "",
  type = "button",
  variant = "primary",
  ...props
}) {
  const preserveStyle = variant === "category" || variant === "newsletter";

  return (
    <Component
      {...props}
      {...(Component === "button" ? { type, autoComplete: props.autoComplete ?? "off" } : {})}
      className={`
        ${preserveStyle ? legacyBaseClasses : baseClasses}
        ${variants[variant] ?? variants.primary}
        ${!preserveStyle && variant !== "finder" ? "focus-visible:outline-border-focus" : ""}
        ${className}
      `}
    >
      {children}
    </Component>
  );
}
