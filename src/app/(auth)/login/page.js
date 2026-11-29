import LoginPage from "@/features/auth/components/LoginPage";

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