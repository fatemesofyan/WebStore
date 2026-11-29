import "./globals.css";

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
      <body >{children}</body>
    </html>
  );
}