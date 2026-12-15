import Image from "next/image";

export default function TrustBadges() {
  const badgeClass = `
    flex
    size-16
    sm:size-24
    items-center
    justify-center
    rounded-xl
    border
    border-border-default
    bg-surface-card
    p-2
    shadow-memora-sm
    transition-all
    duration-200
    hover:-translate-y-1
    hover:border-brand-primary/40
    hover:shadow-memora-md
  `;

  return (
 <div
    className="
      relative
      mx-4
      flex
      flex-wrap
      items-center
      justify-center
      gap-3
      pt-7 sm:pt-14
      pb-4 sm:pb-8
      sm:mx-8 sm:gap-4
      lg:mx-20

      before:absolute
      before:top-2 sm:before:top-5
      before:left-0
      before:right-0
      before:border-t
      before:border-border-default
    "
  >
      <div className={badgeClass}>
        <Image
          src="/images/enamadIcon1.png"
          alt="نماد اعتماد الکترونیکی"
          width={72}
          height={72}
          className="h-full w-full object-contain"
        />
      </div>

      <div className={badgeClass}>
        <Image
          src="/images/etehadiekeshvari1.png"
          alt="نماد اتحادیه کشوری"
          width={72}
          height={72}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}