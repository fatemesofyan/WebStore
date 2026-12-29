import Copyright from "./components/Copyright";
import BrandInfo from "./components/BrandInfo";
import FooterNavigationGroup from "./components/FooterNavigationGroup";
import { footerNavigation } from "./footerNavigation";
import TrustBadges from "./components/TrustBadges";
import SubscribeForm from "./components/SubscribeForm";
import SocialLinks from "./components/SocialLinks";

export default function FooterPublic() {
  return (
    <footer
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-border-subtle
        bg-surface-footer
        pt-7 sm:pt-12
      "
    >
      {/* TOP LIGHT */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          h-px
          bg-linear-to-l
          from-transparent
          via-brand-primary
          to-transparent
        "
      />

      {/* FOOTER CONTENT */}
      <div className="relative z-10">
        <div
          dir="rtl"
          className="
            mx-auto
            grid
            w-full
            max-w-360
            grid-cols-1
            items-start
            gap-y-5 sm:gap-y-10
            px-5
            pb-5 sm:pb-10

            sm:px-8
            lg:px-8

            xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]
            xl:gap-x-8

            2xl:gap-x-10
            2xl:px-10

            [&>*]:min-w-0
          "
        >
          {/* BRAND INFO - RIGHT */}
          <div
            className="
              order-1
              w-full
              min-w-0
            "
          >
            <BrandInfo />
          </div>

          {/* SUBSCRIBE - LEFT */}
          <div
            className="
              order-2
              flex
              w-full
              min-w-0
              flex-col
              gap-3 sm:gap-6

              xl:order-3
            "
          >
            <SocialLinks />
            <SubscribeForm />

          </div>

          {/* FOOTER LINKS - CENTER */}
          <div
            className="
              order-3
              grid
              w-full
              min-w-0
              grid-cols-2
              items-start
              gap-x-4 sm:gap-x-6
              gap-y-6 sm:gap-y-8

              sm:grid-cols-2

              lg:grid-cols-3
              lg:gap-x-8

              xl:order-2

              [&>*]:min-w-0
            "
          >
            {footerNavigation.map(group => <FooterNavigationGroup key={group.title} {...group} />)}
          </div>
        </div>

        {/* TRUST BADGES */}
        <TrustBadges />

        {/* COPYRIGHT */}
        <Copyright />
      </div>
    </footer>
  );
}