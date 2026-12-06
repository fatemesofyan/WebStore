import { DashboardLayout } from "@/features/dashboard";

export const metadata = {
  title: "پنل مدیریت",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardRouteLayout({ children }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
