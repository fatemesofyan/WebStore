import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function DirectContact() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex min-w-0 flex-row items-center justify-start gap-2">
        <FaMapMarkerAlt className="flex w-6 shrink-0 items-center justify-end" />

        <p className="min-w-0 break-words text-sm font-normal leading-7 text-text-secondary sm:text-base">
          تهران، اشرفی اصفهانی
        </p>
      </div>

      <div className="flex min-w-0 flex-row items-center justify-start gap-2">
        <FaPhone className="flex w-6 shrink-0 items-center justify-end" />

        <a
          href="tel:0215531000"
          className="min-w-0 break-all text-sm font-normal leading-7 text-text-secondary hover:scale-105 hover:text-brand-primary sm:text-base"
        >
          021-5531000
        </a>
      </div>

      <div className="flex min-w-0 flex-row items-center justify-start gap-2">
        <FaEnvelope className="flex w-6 shrink-0 items-center justify-end" />

        <a
          href="mailto:info@faraz.io"
          className="min-w-0 break-all text-sm font-normal leading-7 text-text-secondary hover:scale-105 hover:text-brand-primary sm:text-base"
        >
          info@faraz.io
        </a>
      </div>
    </div>
  );
}
