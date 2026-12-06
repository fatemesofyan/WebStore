import { LoginPage } from "@/features/auth";

export const metadata = {
  title: "ورود به حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <LoginPage />;
}