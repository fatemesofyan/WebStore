import { LoginPage } from "@/features/auth";

export const metadata = {
  title: "ورود به حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  return <LoginPage returnTo={typeof params?.returnTo === "string" ? params.returnTo : undefined} />;
}