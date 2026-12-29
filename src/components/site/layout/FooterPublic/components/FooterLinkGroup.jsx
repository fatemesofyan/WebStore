export default function FooterLinkGroup({ title, children }) {
  return (
    <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
      <h3 className="relative pr-3 text-sm font-semibold text-text-secondary after:absolute after:right-0 after:top-1/2 after:h-4 after:w-0.5 after:-translate-y-1/2 after:bg-brand-primary">{title}</h3>
      <nav aria-label={title} className="flex flex-col gap-3 font-medium">{children}</nav>
    </div>
  );
}
