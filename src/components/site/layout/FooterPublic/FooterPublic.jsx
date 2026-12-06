import Copyright from "./components/Copyright";
import BrandInfo from "./components/BrandInfo";
import CustomerSupport from "./components/CustomerSupport";
import AboutUs from "./components/AboutUs";
import Legal from "./components/Legal";
import AIResources from "./components/AIResources";
import TrustBadges from "./components/TrustBadges";
import SubscribeForm from "./components/SubscribeForm";

export default function FooterPublic() {
  return (
    <footer
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-border-subtle
        bg-surface-section
        pt-12
      "
    >
      {/* =========================
          TOP LIGHT
      ========================== */}

      <div
        className="
          absolute
          inset-x-0
          top-0
          h-px
          bg-linear-to-l
          from-transparent
          via-brand-primary/60
          to-transparent
        "
      />


      {/* =========================
          FOOTER CONTENT
      ========================== */}

      <div className="relative z-10">
        <div
          className="
            mx-auto
            flex
            max-w-360
            flex-col
            items-center
            gap-10
            px-5
            pb-10

            sm:px-8

            md:gap-12

            lg:flex-row
            lg:items-start
            lg:justify-between
            lg:gap-8
            lg:px-10
          "
        >
          <BrandInfo />

          <div
            className="
              grid
              w-full
              grid-cols-2
              items-start
              justify-items-center
              gap-x-6
              gap-y-10

              min-[700px]:grid-cols-4
              min-[700px]:gap-x-8

              lg:contents

              *:min-w-0
            "
          >
            <AboutUs />
            <CustomerSupport />
            <Legal />
            <AIResources />
          </div>

          <SubscribeForm />
        </div>

        <TrustBadges />

        <Copyright />
      </div>
    </footer>
  );
}
