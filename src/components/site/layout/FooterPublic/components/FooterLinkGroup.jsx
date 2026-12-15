import { FiChevronDown } from "react-icons/fi";

export default function FooterLinkGroup({ title, children }) {
  const links = <nav aria-label={title} className="font-medium flex flex-col gap-3">{children}</nav>;
  return (
    <>
      <details className="group border-b border-border-default sm:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-text-primary focus-visible:outline-2 focus-visible:outline-border-focus [&::-webkit-details-marker]:hidden">
          {title}
          <FiChevronDown size={18} aria-hidden="true" className="shrink-0 text-brand-ink transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className="pb-4 [&_a]:py-1">{links}</div>
      </details>
      <div className="hidden flex-col gap-4 sm:flex">
        <h3 className="relative pr-3 text-sm font-semibold text-text-secondary after:absolute after:right-0 after:top-1/2 after:h-4 after:w-0.5 after:-translate-y-1/2 after:bg-brand-primary">{title}</h3>
        {links}
      </div>
    </>
  );
}
