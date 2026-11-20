import DashboardSidebar from "@/components/dashboard/layout/DashboardSidebar/DashboardSidebar";

export const metadata = {
  title: "پنل مدیریت | ممورا",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({ children }) {
  return (
    <div dir="rtl" className="min-h-screen bg-surface-page">

      <DashboardSidebar />

      <main className="min-h-screen lg:mr-64 p-6">
        {children}
      </main>

    </div>
  );
}