import { Link } from "@tanstack/react-router";
import { Leaf, Menu } from "lucide-react";
import { tickerPrices } from "@/lib/gff-data";

export function PriceTicker() {
  const items = [...tickerPrices, ...tickerPrices];
  return (
    <div className="w-full bg-ink py-2.5 overflow-hidden border-b border-white/10">
      <div className="flex whitespace-nowrap gap-10 animate-ticker">
        {items.map((t, i) => (
          <div key={i} className="flex gap-3 items-center text-[11px] font-mono uppercase tracking-widest text-white/70 shrink-0">
            <span>{t.crop}</span>
            <span className="text-white">{t.price}</span>
            <span className={t.up ? "text-accent" : "text-red-400"}>{t.change}</span>
            <span className="text-white/20">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  return (
    <header className={`sticky top-0 z-50 w-full ${transparent ? "bg-background/60" : "bg-background/85"} backdrop-blur-xl border-b border-border`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative size-8 rounded-lg bg-primary grid place-items-center shadow-glow">
            <Leaf className="size-4 text-accent" />
            <span className="absolute inset-0 rounded-lg ring-2 ring-accent/40 animate-pulse-ring" />
          </span>
          <span className="font-bold text-lg tracking-tight">
            <span className="text-primary">GFF</span>
            <span className="text-muted-foreground font-normal text-sm ml-1 hidden sm:inline">Get From Farmer</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <Link to="/marketplace" className="text-foreground/70 hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>Marketplace</Link>
          <Link to="/dashboard" className="text-foreground/70 hover:text-primary transition-colors" activeProps={{ className: "text-primary" }}>Farmer Dashboard</Link>
          <Link to="/#demand" className="text-foreground/70 hover:text-primary transition-colors">Demand Board</Link>
          <Link to="/#ai" className="text-foreground/70 hover:text-primary transition-colors">AI Insights</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden sm:inline-flex text-sm font-mono px-3 py-1.5 rounded-md border border-border hover:bg-secondary transition-colors">
            Log in
          </Link>
          <Link to="/register" className="text-sm font-semibold px-4 py-1.5 rounded-md bg-primary text-primary-foreground shadow-glow hover:opacity-95 transition">
            Get started
          </Link>
          <button className="md:hidden p-2 rounded-md hover:bg-secondary" aria-label="Menu">
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-secondary border-t border-border py-14 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="size-7 rounded-lg bg-primary grid place-items-center">
                <Leaf className="size-3.5 text-accent" />
              </span>
              <span className="font-bold text-primary">GFF</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Building the digital backbone for a sustainable, direct-to-consumer agriculture future.
            </p>
          </div>
          {[
            { h: "Network", items: ["Farmers", "Restaurants", "Retail", "Logistics"] },
            { h: "Platform", items: ["AI Prediction", "Marketplace", "Traceability QR", "Tamil Voice AI"] },
            { h: "Trust", items: ["Escrow Safety", "Privacy", "Terms", "Press"] },
          ].map((g) => (
            <div key={g.h} className="space-y-3">
              <h5 className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{g.h}</h5>
              <ul className="text-sm space-y-2">
                {g.items.map((i) => (
                  <li key={i}><a href="#" className="text-foreground/80 hover:text-primary transition-colors">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
          <span>© 2026 GFF Agri-Systems</span>
          <span>EST · LAT 20.5937 · LON 78.9629 · India</span>
        </div>
      </div>
    </footer>
  );
}