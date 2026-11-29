import OrdersTable from "@/features/dashboard/components/order/OrdersTable";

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