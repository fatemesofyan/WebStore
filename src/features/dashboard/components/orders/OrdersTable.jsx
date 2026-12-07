import Link from "next/link";

import DataTable from "@/components/ui/DataTable/DataTable";

const orders = [
  {
    id: 1,
    orderNumber: "MEM-1001",
    customer: "علی محمدی",
    date: "۱۴۰۵/۰۸/۲۹",
    amount: 2450000,
    status: "تکمیل شده",
  },
  {
    id: 2,
    orderNumber: "MEM-1002",
    customer: "سارا احمدی",
    date: "۱۴۰۵/۰۸/۳۰",
    amount: 1850000,
    status: "در انتظار پرداخت",
  },
];

const columns = [
  {
    key: "orderNumber",
    title: "شماره سفارش",
    className: "font-semibold text-text-primary",
  },
  {
    key: "customer",
    title: "مشتری",
  },
  {
    key: "date",
    title: "تاریخ",
    align: "center",
  },
  {
    key: "amount",
    title: "مبلغ",
    render: (value) => `${value.toLocaleString("fa-IR")} تومان`,
  },
  {
    key: "status",
    title: "وضعیت",
    align: "center",
    render: (value) => (
      <span
        className={`rounded-full px-3 py-1 text-xs ${
          value === "تکمیل شده"
            ? "bg-status-success-soft text-status-success"
            : value === "در انتظار پرداخت"
              ? "bg-status-warning-soft text-status-warning"
              : "bg-status-neutral-soft text-status-neutral"
        }`}
      >
        {value}
      </span>
    ),
  },
];

export default function OrdersTable() {
  return (
    <DataTable
      title="آخرین سفارش‌ها"
      description="مدیریت و بررسی سفارش‌های فروشگاه"
      columns={columns}
      data={orders}
      rowKey="id"
      headerAction={
        <Link
          href="/dashboard/orders/new"
          className="rounded-md bg-brand-primary px-4 py-2.5 text-xs text-text-inverse transition-colors hover:bg-brand-primary-hover active:bg-brand-primary-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus motion-reduce:transition-none"
        >
          سفارش جدید
        </Link>
      }
      renderActions={(row) => (
        <Link
          href={`/dashboard/orders/${row.id}`}
          className="text-xs text-brand-ink hover:text-brand-primary-active"
        >
          مشاهده جزئیات
        </Link>
      )}
    />
  );
}