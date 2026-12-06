import Logo from "../../../../branding/Logo";
import DirectContact from "./DirectContact";

export default function BrandInfo() {
  return (
 <div className="flex w-full max-w-xs flex-col mt-[-14] md:max-2xl:self-start">
  <div className="flex w-full items-center justify-end gap-2 pb-1 " dir="ltr">
    <h2 className="text-xl font-serif font-bold text-brand-primary m-0">
       MEMORA
    </h2>
    <Logo />
  </div>

  <p className="font-normal text-text-secondary max-w-80 text-base leading-7 pb-1">
    تحلیل بازارهای مالی برای تصمیم‌گیری هوشمندانه‌تر
  </p>

  <DirectContact />
</div>
  );
}
