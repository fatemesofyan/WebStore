"use client";

import { useState } from "react";
import Link from "next/link";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import { useShopping } from "@/features/shopping/components/ShoppingProvider";
import { ShoppingPageState, StorageNotice } from "@/features/shopping/components/ShoppingPageState";
import { ROUTES } from "@/config/routes";
import CartLine from "./CartLine";
import CartSummary from "./CartSummary";

export default function CartPage() {
  const { status } = useAuth();
  const { ready, unavailable, persistent, summary, changeQuantity, removeFromCart } = useShopping();
  const [message, setMessage] = useState("");
  function handle(result, successMessage) { setMessage(result.success ? successMessage : result.message); }
  return <section aria-labelledby="cart-title" className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div><h1 id="cart-title" className="text-xl font-bold text-text-primary sm:text-3xl">سبد خرید</h1>{ready && <p className="mt-2 text-sm text-text-secondary">{summary.count.toLocaleString("fa-IR")} کالا در سبد خرید شما</p>}</div>
      <Link href={ROUTES.PRODUCTS} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"><FiArrowRight aria-hidden="true" /> ادامه خرید</Link>
    </header>
    <StorageNotice persistent={persistent} />
    <p role="status" className="sr-only">{message}</p>
    <ShoppingPageState ready={ready} unavailable={unavailable} empty={!summary.lines.length} Icon={FiShoppingBag} title="سبد خرید شما خالی است" description="رایحه دلخواه خود را پیدا کنید و با انتخاب حجم، به سبد خرید اضافه کنید." />
    {ready && summary.lines.length > 0 && <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-7">
      <ul className="min-w-0 space-y-3" aria-label="کالاهای سبد خرید">
        {summary.lines.map(line => <CartLine key={line.key} line={line} onQuantity={quantity => handle(changeQuantity(line.productId, line.variantId, quantity), "تعداد کالا تغییر کرد.")} onRemove={() => handle(removeFromCart(line.productId, line.variantId), "کالا از سبد خرید حذف شد.")} />)}
      </ul>
      <CartSummary summary={summary} guest={status === "guest"} />
    </div>}
  </section>;
}
