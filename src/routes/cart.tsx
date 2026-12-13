import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";
import { getCartItems, removeFromCart, updateCartItem, clearCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const [items, setItems] = useState(() => getCartItems());

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  const handleQuantityChange = (productId: string, quantity: number) => {
    const nextItems = updateCartItem(productId, quantity);
    setItems(nextItems);
  };

  const handleRemove = (productId: string) => {
    const nextItems = removeFromCart(productId);
    setItems(nextItems);
  };

  const handleClear = () => {
    clearCart();
    setItems([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <PriceTicker />
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Cart</span>
            <h1 className="mt-2 text-4xl font-bold tracking-tight">Your basket</h1>
          </div>
          <Link to="/marketplace" className="text-sm font-semibold text-primary">
            Continue shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1.6fr_0.8fr] gap-8">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
                  <img src={item.image} alt={item.name} className="size-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-xs text-muted-foreground">{item.farm}</p>
                      </div>
                      <button onClick={() => handleRemove(item.id)} className="text-xs text-muted-foreground hover:text-foreground">
                        Remove
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="size-8 rounded-lg border border-border"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="size-8 rounded-lg border border-border"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-2xl border border-border bg-card p-6 h-fit">
              <h2 className="font-bold text-lg">Summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>₹{shipping}</span></div>
                <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{total}</span></div>
              </div>
              <Link to="/checkout" className="mt-6 inline-flex w-full justify-center rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground">
                Proceed to checkout
              </Link>
              <button onClick={handleClear} className="mt-3 w-full rounded-xl border border-border px-4 py-3 text-sm font-semibold">
                Clear cart
              </button>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
