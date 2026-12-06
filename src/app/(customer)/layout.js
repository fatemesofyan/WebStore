import HeaderPublic from "@/components/site/layout/HeaderPublic/HeaderPublic";
import FooterPublic from "@/components/site/layout/FooterPublic/FooterPublic";

export const metadata = {
  title: "حساب کاربری",

  robots: {
    index: false,
    follow: false,
  },
};

export default function CustomerLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <HeaderPublic />

      <main className="flex-1">
        {children}
      </main>

      <FooterPublic />
    </div>
  );
}