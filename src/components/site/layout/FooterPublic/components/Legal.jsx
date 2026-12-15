import FooterLinkGroup from "./FooterLinkGroup";

export default function Legal() {
  const linkClass =
    "text-sm text-text-muted transition-all duration-300 ease-out hover:text-brand-ink hover:scale-105 origin-right";

  return (
    <FooterLinkGroup title="قوانین و مقررات">
      <a href="#" className={linkClass}>
        شرایط استفاده
      </a>
      <a href="#" className={linkClass}>
        حریم خصوصی
      </a>
      <a href="#" className={linkClass}>
        شرایط بازگشت کالا
      </a>
    </FooterLinkGroup>
  );
}
