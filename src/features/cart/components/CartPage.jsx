export const metadata = {
  title: "سبد خرید | ممورا",
  description: "مشاهده و مدیریت سبد خرید",
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold">
        سبد خرید
      </h1>

      <p className="mt-4 text-text-muted">
        سبد خرید شما خالی است.
      </p>
    </div>
  );
}