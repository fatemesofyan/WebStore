import Link from "next/link";
import FooterLinkGroup from "./FooterLinkGroup";

const linkClass =
  "text-sm text-text-muted transition-all duration-300 ease-out hover:text-brand-ink hover:scale-105 origin-right";

export default function FooterNavigationGroup({ title, links }) {
  return (
    <FooterLinkGroup title={title}>
      {links.map(({ label, href }) => (
        <Link key={href} href={href} className={linkClass}>{label}</Link>
      ))}
    </FooterLinkGroup>
  );
}
