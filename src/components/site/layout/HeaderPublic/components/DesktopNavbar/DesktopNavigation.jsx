import Link from "next/link";
import { ROUTES } from "@/config/routes";
const navigation = [
  { label: "خانه", href: ROUTES.HOME },
  { label: "عطر زنانه", href: ROUTES.CATEGORY.WOMEN },
  { label: "عطر مردانه", href: ROUTES.CATEGORY.MEN },
  { label: "برندها", href: ROUTES.BRANDS },
];

const navigationLinkClass = `
  relative inline-flex items-center
  whitespace-nowrap py-3

  text-sm font-medium xl:text-base
  text-text-primary

  transition-colors duration-300

  after:absolute
  after:right-0
  after:bottom-1
  after:h-[1.5px]
  after:w-full
  after:origin-right
  after:scale-x-0
  after:bg-brand-primary
  after:content-['']

  after:transition-transform
  after:duration-300
  after:ease-out

  hover:text-brand-ink
  hover:after:scale-x-100

  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-border-focus
`;

export default function DesktopNavigation({ pathname }) {
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="flex min-w-0 items-center gap-2 xl:gap-4"
    >
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`${navigationLinkClass} ${pathname === item.href ? "font-semibold after:scale-x-100" : ""}`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
