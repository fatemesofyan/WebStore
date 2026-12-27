import StorefrontLayout from "@/components/site/layout/StorefrontLayout";

export const metadata = {
  title: "حساب کاربری",
  robots: { index: false, follow: false },
};

export default function CustomerLayout({ children }) {
  return <StorefrontLayout>{children}</StorefrontLayout>;
}
