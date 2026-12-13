import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";

export const Route = createFileRoute("/payment-success")({
  component: PaymentSuccessPage,
});

function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-background">
      <PriceTicker />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="rounded-3xl border border-border bg-card p-10 shadow-card">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-accent/15 text-primary">
            <span className="text-3xl font-bold">✓</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Payment successful</span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">Order confirmed</h1>
          <p className="mt-4 text-muted-foreground">Your produce is on the way and your invoice has been sent to your email.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/marketplace" className="rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground">
              Continue shopping
            </Link>
            <Link to="/dashboard" className="rounded-xl border border-border px-5 py-3 font-bold">
              View dashboard
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
