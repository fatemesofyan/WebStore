import FooterLinkGroup from "./FooterLinkGroup";
import Link from "next/link";
import { ROUTES } from "@/config/routes";

export default function AboutUs() {
  const linkClass =
    "text-sm text-text-muted transition-all duration-300 ease-out hover:text-brand-ink hover:scale-105 origin-right";

  return (
    <FooterLinkGroup title="درباره ما">
      <a href="#" className={linkClass}>
        درباره ما
      </a>
      <a href="#" className={linkClass}>
        تماس با ما
      </a>
      <a href="#" className={linkClass}>
        داستان ممورا
      </a>
      <Link href={ROUTES.PRODUCTS} className={linkClass}>
        مشاهده محصولات
      </Link>
    </FooterLinkGroup>
  );
}
