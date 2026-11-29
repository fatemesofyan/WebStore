import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

export default function SocialLogin() {
  const buttonClass = `
    grid size-12 place-items-center
    rounded-full

    bg-surface-card/50
    backdrop-blur-md

    border border-border-strong/20

    shadow-[0_4px_12px_rgba(104,69,34,0.08)]

    transition-all duration-300

    enabled:hover:bg-surface-card/90
    enabled:hover:scale-105

    disabled:cursor-not-allowed
  `;

  return (
    <div>
      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-border-strong/20" />

        <span className="text-sm text-text-secondary">
          یا ورود با
        </span>

        <div className="h-px flex-1 bg-border-strong/20" />
      </div>

      <div className="flex justify-center gap-5">
        <button
          type="button"
          className={buttonClass}
          aria-label="ورود با گوگل"
          disabled
        >
          <FcGoogle size={24} />
        </button>

        <button
          type="button"
          className={buttonClass}
          aria-label="ورود با اپل"
          disabled
        >
          <FaApple size={24} />
        </button>
      </div>
    </div>
  );
}