import HeaderPublic from "@/components/site/layout/HeaderPublic/HeaderPublic";
import FooterPublic from "@/components/site/layout/FooterPublic/FooterPublic";

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">

      <HeaderPublic />

      <main className="flex-1">
        {children}
      </main>

      <FooterPublic />

    </div>
  );
}