import FooterLinkGroup from "./FooterLinkGroup";

export default function CustomerSupport() {
  const linkClass =
    "text-sm text-text-muted transition-all duration-300 ease-out hover:text-brand-ink hover:scale-105 origin-right";

  return (
    <FooterLinkGroup title="خدمات مشتریان">
      <a href="#" className={linkClass}>
        سوالات متداول
      </a>
      <a href="#" className={linkClass}>
        راهنمای خرید
      </a>
      <a href="#" className={linkClass}>
        پشتیبانی
      </a>
      <a href="#" className={linkClass}>
        ارسال و بازگشت کالا
      </a>
    </FooterLinkGroup>
  );
}
