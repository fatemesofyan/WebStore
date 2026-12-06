import DashboardHeader from "./DashboardHeader/DashboardHeader";
import DashboardSidebar from "./DashboardSidebar/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div dir="rtl" className="min-h-dvh bg-surface-section">
      <div className="grid min-h-dvh lg:grid-cols-[260px_minmax(0,1fr)]">
        <DashboardSidebar />

        <div className="flex min-h-dvh min-w-0 flex-col">
          <DashboardHeader />

          <main className="min-w-0 flex-1 p-3 sm:p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
