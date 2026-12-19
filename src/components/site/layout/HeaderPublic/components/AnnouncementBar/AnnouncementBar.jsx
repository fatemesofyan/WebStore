import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ROUTES } from "@/config/routes";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-brand-primary-hover text-text-inverse">
      <Link
        href={ROUTES.PRODUCTS}
        className="mx-auto flex min-h-10 max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium leading-5 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-text-inverse sm:min-h-12 sm:text-sm"
      >
        <span>رایحه‌ای برای هر لحظه؛ مجموعه عطرهای ممورا</span>
        <FiArrowLeft aria-hidden="true" className="size-4 shrink-0" />
      </Link>
    </div>
  );
}
