import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";
import { getCartItems, clearCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const items = getCartItems();
  const [paymentMethod, setPaymentMethod] = useState("card");

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  const handlePay = () => {
    clearCart();
    navigate({ to: "/payment-success" });
  };

  return (
    <div className="min-h-screen bg-background">
      <PriceTicker />
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-8">
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Checkout</span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Complete your order</h1>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-bold text-lg">Delivery address</h2>
            <div className="mt-4 space-y-4">
              <input className="w-full rounded-xl border border-border px-4 py-3" placeholder="Full name" />
              <input className="w-full rounded-xl border border-border px-4 py-3" placeholder="Phone number" />
              <input className="w-full rounded-xl border border-border px-4 py-3" placeholder="Address line 1" />
              <input className="w-full rounded-xl border border-border px-4 py-3" placeholder="City" />
              <input className="w-full rounded-xl border border-border px-4 py-3" placeholder="Pincode" />
            </div>

            <h2 className="mt-8 font-bold text-lg">Payment</h2>
            <div className="mt-4 grid gap-3">
              <button onClick={() => setPaymentMethod("card")} className={`rounded-xl border px-4 py-3 text-left ${paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border"}`}>
                Credit / Debit card
              </button>
              <button onClick={() => setPaymentMethod("upi")} className={`rounded-xl border px-4 py-3 text-left ${paymentMethod === "upi" ? "border-primary bg-primary/5" : "border-border"}`}>
                UPI / Wallet
              </button>
            </div>
          </section>

          <aside className="rounded-2xl border border-border bg-card p-6 h-fit">
            <h2 className="font-bold text-lg">Order summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-border"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
              <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{total}</span></div>
            </div>
            <button onClick={handlePay} className="mt-6 inline-flex w-full justify-center rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground">
              Pay ₹{total}
            </button>
            <Link to="/cart" className="mt-3 inline-flex w-full justify-center rounded-xl border border-border px-4 py-3 text-sm font-semibold">
              Back to cart
            </Link>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
