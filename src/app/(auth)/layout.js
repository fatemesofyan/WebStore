import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { ROUTES } from "@/config/routes";

export const metadata = { robots: { index: false, follow: false } };

export default function AuthLayout({ children }) {
  return (
    <main dir="rtl" className="relative isolate flex min-h-dvh items-center justify-center bg-surface-page px-4 py-3 sm:px-8 sm:py-4 lg:justify-start lg:px-[10%]">
      <Image src="/images/26.png" alt="" fill preload sizes="100vw" className="-z-20 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-surface-page/40 lg:bg-surface-page/10" />
      <div className="w-full max-w-[460px] rounded-2xl border border-surface-card/70 bg-surface-page/40 p-4 shadow-memora-auth backdrop-blur-[2px] sm:p-6">
        <Link href={ROUTES.HOME} className="inline-flex min-h-8 items-center gap-2 text-sm text-text-secondary hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-border-focus">
          <FiArrowRight aria-hidden="true" size={17} /> بازگشت به فروشگاه
        </Link>
        <Link href={ROUTES.HOME} className="mx-auto mb-3 mt-0 block w-fit text-center focus-visible:outline-2 focus-visible:outline-border-focus" aria-label="ممورا، صفحه اصلی">
          <span dir="ltr" className="block font-serif text-3xl tracking-[0.22em] text-text-primary sm:text-[32px]">MEMORA</span>
          <span dir="ltr" className="mt-1 block text-[10px] tracking-[0.22em] text-brand-ink">THE FRAGRANCE HOUSE</span>
        </Link>
        {children}
      </div>
    </main>
  );
}
