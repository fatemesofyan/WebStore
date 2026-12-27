import "./globals.css";
import { ShoppingProvider } from "@/features/shopping/components/ShoppingProvider";
import { AuthProvider } from "@/context/AuthContext";
import { DemoAccountProvider } from "@/features/account/components/DemoAccountContext";

export const metadata = {
  title: {
    default: "فروشگاه اینترنتی ممورا",
    template: "%s | ممورا",
  },
  description: "فروشگاه اینترنتی عطر و ادکلن ممورا",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <AuthProvider>
          <ShoppingProvider>
            <DemoAccountProvider>{children}</DemoAccountProvider>
          </ShoppingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
