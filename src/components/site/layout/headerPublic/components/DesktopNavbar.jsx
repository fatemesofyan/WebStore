import Link from "next/link";
import NavIcon from "./NavIcon";
import SearchBox from "@/components/ui/SearchBox/SearchBox";
import { ROUTES } from "@/config/routes";

const navigation = [
  { label: "خانه", href: "/" },
  { label: "عطر زنانه", href: "/category/women" },
  { label: "عطر مردانه", href: "/category/men" },
  { label: "برندها", href: "/brands" },
];

const iconClass = `
  relative grid size-11 shrink-0 place-items-center
  rounded-full text-text-secondary transition-colors
  hover:text-accent-gold
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-accent-gold
`;
export default function DesktopNavbar({ cartCount = 0 }) {
  return (
<div
  dir="rtl"
  className="
    sticky top-0 z-50
    hidden lg:block
    border-b border-accent-gold-muted/20
    bg-white/25
    backdrop-blur-sm
    backdrop-saturate-150
    shadow-sm
  "
>
      <div
        className="
          mx-auto grid min-h-20
          w-[calc(100%-48px)] max-w-360
          grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          items-center gap-4
        "
      >
        <nav
          aria-label="ناوبری اصلی"
          className="flex items-center gap-3 xl:gap-6"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                whitespace-nowrap py-3 text-xs
                font-medium text-text-primary
                transition-colors hover:text-accent-gold
                xl:text-sm
              "
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
           href={ROUTES.HOME}
          aria-label="ممورا، صفحه اصلی"
          className="flex flex-col items-center py-3"
        >
          <span
            className="
              font-[Georgia,serif] text-[28px]
              leading-none tracking-[0.18em]
              xl:text-[32px]
            "
          >
            MEMORA
          </span>

          <span
            className="
              mt-2 whitespace-nowrap
              font-[Georgia,serif] text-[6px]
              tracking-[0.22em]
            "
          >
            THE PERFORMANCE HOUSE
          </span>
        </Link>

        <div
          dir="ltr"
          className="flex min-w-0 items-center justify-end gap-1"
        >
          <Link
            href={ROUTES.ACCOUNT}
            aria-label="حساب من"
            className={iconClass}
          >
            <NavIcon name="user" />
          </Link>

          <Link
            href={ROUTES.FAVORITES}
            aria-label="علاقه‌مندی‌ها"
            className={iconClass}
          >
            <NavIcon name="heart" />
          </Link>

          <Link
            href={ROUTES.CART}
            aria-label={`سبد خرید، ${cartCount} کالا`}
            className={iconClass}
          >
            <NavIcon name="bag" />

            {cartCount > 0 && (
              <span
                className="
                  absolute right-0 top-0
                  grid min-w-4 place-items-center
                  rounded-full bg-accent-gold px-1
                  text-[10px] leading-4 text-white
                "
              >
                {cartCount > 99
                  ? "۹۹+"
                  : cartCount.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>

<SearchBox
  action="/search"
  placeholder="جست‌وجو ..."
  label="جست‌وجو  "
  variant="gold"
  shape="rounded"
  size="md"
  required
  className="mx-auto max-w-56"
/>
      
        </div>
      </div>
    </div>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// import Link from "next/link";
// import NavIcon from "./NavIcon";
// import SearchBox from "@/components/ui/SearchBox/SearchBox";
// import { ROUTES } from "@/config/routes";

// const navigation = [
//   { label: "خانه", href: "/" },
//   { label: "عطر زنانه", href: "/category/women" },
//   { label: "عطر مردانه", href: "/category/men" },
//   { label: "برندها", href: "/brands" },
// ];

// const iconClass = `
//   relative grid size-11 shrink-0 place-items-center
//   rounded-full text-text-secondary transition-colors
//   hover:text-accent-gold
//   focus-visible:outline-2
//   focus-visible:outline-offset-2
//   focus-visible:outline-accent-gold
// `;

// export default function DesktopNavbar({ cartCount = 0 }) {
//   const pathname = usePathname();

//   const [isScrolled, setIsScrolled] = useState(false);

//   const isHomePage = pathname === ROUTES.HOME;

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 24);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [pathname]);

//   const isTransparent = isHomePage && !isScrolled;

//   return (
//     <div
//       dir="rtl"
//       className={`
//         z-50 hidden w-full lg:block

//         ${isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"}

//         transition-all duration-300 ease-in-out

//         ${
//           isTransparent
//             ? `
//               border-b border-transparent
//               bg-transparent
//               shadow-none
//               backdrop-blur-none
//             `
//             : `
//               border-b border-accent-gold-muted/20
//               bg-white/95
//               shadow-sm
//               backdrop-blur-md
//               backdrop-saturate-150
//             `
//         }
//       `}
//     >
//       <div
//         className="
//           mx-auto grid min-h-20
//           w-[calc(100%-48px)] max-w-360
//           grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
//           items-center gap-4
//         "
//       >
//         {/* NAVIGATION */}

//         <nav
//           aria-label="ناوبری اصلی"
//           className="flex items-center gap-3 xl:gap-6"
//         >
//           {navigation.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               className="
//                 whitespace-nowrap py-3 text-xs
//                 font-medium text-text-primary
//                 transition-colors hover:text-accent-gold
//                 xl:text-sm
//               "
//             >
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         {/* LOGO */}

//         <Link
//           href={ROUTES.HOME}
//           aria-label="ممورا، صفحه اصلی"
//           className="flex flex-col items-center py-3"
//         >
//           <span
//             className="
//               font-[Georgia,serif] text-[28px]
//               leading-none tracking-[0.18em]
//               xl:text-[32px]
//             "
//           >
//             MEMORA
//           </span>

//           <span
//             className="
//               mt-2 whitespace-nowrap
//               font-[Georgia,serif] text-[6px]
//               tracking-[0.22em]
//             "
//           >
//             THE PERFORMANCE HOUSE
//           </span>
//         </Link>

//         {/* ACTIONS */}

//         <div
//           dir="ltr"
//           className="flex min-w-0 items-center justify-end gap-1"
//         >
//           <Link
//             href={ROUTES.ACCOUNT}
//             aria-label="حساب من"
//             className={iconClass}
//           >
//             <NavIcon name="user" />
//           </Link>

//           <Link
//             href={ROUTES.FAVORITES}
//             aria-label="علاقه‌مندی‌ها"
//             className={iconClass}
//           >
//             <NavIcon name="heart" />
//           </Link>

//           <Link
//             href={ROUTES.CART}
//             aria-label={`سبد خرید، ${cartCount} کالا`}
//             className={iconClass}
//           >
//             <NavIcon name="bag" />

//             {cartCount > 0 && (
//               <span
//                 className="
//                   absolute right-0 top-0
//                   grid min-w-4 place-items-center
//                   rounded-full bg-accent-gold px-1
//                   text-[10px] leading-4 text-white
//                 "
//               >
//                 {cartCount > 99
//                   ? "۹۹+"
//                   : cartCount.toLocaleString("fa-IR")}
//               </span>
//             )}
//           </Link>

//           {/* SEARCH */}

//           <SearchBox
//             action="/search"
//             placeholder="جست‌وجو ..."
//             label="جست‌وجو"
//             variant="gold"
//             shape="rounded"
//             size="md"
//             required
//             className="mx-auto max-w-56"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }