import Logo from "../../../../branding/Logo";

export default function BrandInfo() {
  return (
 <div className="flex w-full max-w-xs max-sm:mx-auto max-sm:items-center max-sm:text-center flex-col md:max-2xl:self-start">
  <div className="flex w-full items-center justify-end max-sm:justify-center gap-2 pb-1 " dir="ltr">
    <h2 className="text-xl font-serif font-bold text-brand-primary m-0">
       MEMORA
    </h2>
    <Logo />
  </div>

  <p className="font-normal text-text-secondary max-w-80 text-base leading-7 pb-1">
    ممورا، فروشگاه اینترنتی عطر و ادکلن؛ روایت شما در یک رایحه.
  </p>

</div>
  );
}
