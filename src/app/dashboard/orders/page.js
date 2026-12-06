import { OrdersTable } from "@/features/dashboard";

export const metadata = {
  title: "مدیریت سفارش‌ها",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrdersPage() {
  return (
    <div>
      <OrdersTable/>
    </div>
  );
}