import HeaderPublic from "./HeaderPublic/HeaderPublic";
import FooterPublic from "./FooterPublic/FooterPublic";

export default function StorefrontLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4rem_+_env(safe-area-inset-bottom,0px))] lg:pb-0">
      <HeaderPublic />
      <main className="flex-1">{children}</main>
      <FooterPublic />
    </div>
  );
}
