import { useShopping } from "@/features/shopping/components/ShoppingProvider";
import Link from "next/link";
import NavIcon from "../NavIcon";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import SearchBox from "@/components/ui/SearchBox/SearchBox";
import { ROUTES } from "@/config/routes";
const iconClass = `
  relative grid size-11 shrink-0 place-items-center
   text-text-primary transition-colors

  transition-all duration-300 ease-out

  hover:text-brand-ink
  motion-safe:hover:scale-105
  hover:drop-shadow-memora-nav

  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-border-focus
`;

export default function DesktopNavActions() {
  const { summary, favoriteCount } = useShopping();
  const cartCount = summary.count;
  return (
    <div
      className="flex flex-row-reverse min-w-0 items-center justify-end gap-1 text-text-primary"
    >
      <ProfileMenu className={iconClass} />

      <Link
        href={ROUTES.FAVORITES}
        aria-label={`علاقه‌مندی‌ها، ${favoriteCount} محصول`}
        className={iconClass}
      >
        <NavIcon name="heart" />
        {favoriteCount > 0 && <span className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-brand-primary px-1 text-[10px] leading-4 text-text-inverse">{favoriteCount > 99 ? "۹۹+" : favoriteCount.toLocaleString("fa-IR")}</span>}
      </Link>

      <Link
        href={ROUTES.CART}
        aria-label={`سبد خرید، ${cartCount} کالا`}
        className={iconClass}
      >
        <NavIcon name="bag" />

        {cartCount > 0 && (
          <span
            className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-brand-primary px-1 text-[10px] leading-4 text-text-inverse"
          >
            {cartCount > 99
              ? "۹۹+"
              : cartCount.toLocaleString("fa-IR")}
          </span>
        )}
      </Link>

      <SearchBox
        action={ROUTES.SEARCH}
        placeholder="جست‌وجو ..."
        label="جست‌وجو"
        variant="luxury"
        required
        className="mx-auto min-w-0 max-w-48 xl:max-w-56"
      />
    </div>
  );
}
