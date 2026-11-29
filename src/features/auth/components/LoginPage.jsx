import Image from "next/image";
import Link from "next/link";
import LoginForm from "./LoginForm";
import SocialLogin from "./SocialLogin";


export default function LoginPage() {
  return (
    <section
      dir="rtl"
      className="
        relative isolate
        flex min-h-dvh items-center
        justify-center overflow-hidden

        px-4 py-12
        sm:px-8
        lg:justify-start lg:px-[10%]
      "
    >
      {/* BACKGROUND */}

      <Image
        src="/images/26.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* SOFT OVERLAY */}

      <div
        className="
          absolute inset-0
          bg-surface-section/10

          lg:bg-linear-to-l
          lg:from-surface-section/35
          lg:to-transparent
        "
      />

      {/* GLASS CARD */}

      <div
        className="
          relative z-10

          w-full max-w-md
          rounded-[32px]

          border border-white/60

          bg-surface-card/55
          backdrop-blur-2xl

          shadow-[0_20px_65px_rgba(104,69,34,0.18)]

          p-6
          sm:p-9
        "
      >
        {/* BRAND */}

        <div className="mb-8 text-center">
          <div
            dir="ltr"
            className="
              font-serif text-3xl
              tracking-[0.22em]
              text-text-primary
              sm:text-4xl
            "
          >
            MEMORA
          </div>

          <p
            dir="ltr"
            className="
              mt-2 text-[10px]
              tracking-[0.25em]
              text-brand-primary
            "
          >
            THE PERFORMANCE HOUSE
          </p>
        </div>

        {/* TITLE */}

        <div className="mb-7 text-center">
          <h1 className="text-2xl font-semibold text-text-primary">
            ورود به حساب کاربری
          </h1>

          <p className="mt-3 text-sm leading-7 text-text-secondary">
            به دنیای رایحه‌ها و خاطره‌های ممورا خوش آمدید.
          </p>
        </div>

        {/* FORM */}

        <LoginForm/>

        <SocialLogin/>

        {/* REGISTER */}

        <div
          className="
            mt-7 rounded-full
            border border-border-strong/15
            bg-surface-card/25
            px-4 py-3
            text-center text-sm
          "
        >
          <span className="text-text-secondary">
            حساب کاربری ندارید؟
          </span>

          <Link
            href="/register"
            className="
              mr-2 font-semibold
              text-brand-primary
              hover:text-brand-primary-active
            "
          >
            ثبت‌نام کنید
          </Link>
        </div>
      </div>
    </section>
  );
}
