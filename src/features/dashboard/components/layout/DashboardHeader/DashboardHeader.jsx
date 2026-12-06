import SearchBox from "@/components/ui/SearchBox/SearchBox";

import {
  FiBell,
  FiChevronDown,
} from "react-icons/fi";

export default function DashboardHeader({
  userName = "مدیر ممورا",
  userRole = "مدیر فروشگاه",
}) {
  return (
    <header
     className="
    sticky top-2 z-30
    mx-2
    mt-2
    w-auto
    border border-border-default
    bg-surface-elevated
    rounded-lg
  "
    >
      <div
        className="
          flex min-h-18
          items-center justify-between
          gap-4
          px-4 sm:px-6 lg:px-8
        "
      >
        {/* SEARCH */}

        <div className="min-w-0 flex-1">
          <SearchBox
            placeholder="جست‌وجو در پنل مدیریت..."
            label="جست‌وجو در پنل مدیریت"
            variant="outline"
            shape="rounded"
            size="md"
            className="w-full max-w-xl"
          />
        </div>

        {/* ACTIONS */}

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">

          {/* NOTIFICATIONS */}

          <button
            type="button"
            aria-label="اعلان‌ها"
            className="
              relative grid size-10
              shrink-0 place-items-center
              rounded-full
              text-text-secondary
              transition-colors
              hover:bg-surface-section
              hover:text-brand-primary
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-brand-primary
            "
          >
            <FiBell className="size-5" />

            {/* Notification Indicator */}

            <span
              className="
                absolute right-2 top-2
                size-2
                rounded-full
                bg-accent-gold
                ring-2 ring-surface-elevated
              "
            />
          </button>

          {/* DIVIDER */}

          <div className="hidden h-8 w-px bg-border-default sm:block" />

          {/* PROFILE */}

          <div
            className="
              flex items-center gap-2.5
              sm:gap-3
            "
          >
            {/* AVATAR */}

            <div
              className="
                grid size-10
                shrink-0 place-items-center
                rounded-full
                border border-border-default
                bg-brand-primary-soft
                text-sm font-bold
                text-brand-primary
              "
            >
              م
            </div>

            {/* USER INFORMATION */}

            <div className="hidden text-start sm:block">
              <p className="text-sm font-semibold text-text-primary">
                {userName}
              </p>

              <p className="mt-0.5 text-xs text-text-muted">
                {userRole}
              </p>
            </div>

            <FiChevronDown
              aria-hidden="true"
              className="
                hidden size-4
                text-text-muted
                sm:block
              "
            />
          </div>

        </div>
      </div>
    </header>
  );
}