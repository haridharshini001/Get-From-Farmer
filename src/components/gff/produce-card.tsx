import { QrCode } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { addToCart } from "@/lib/cart";
import type { Produce } from "@/lib/gff-data";

export function ProduceCard({ p, eager = false }: { p: Produce; eager?: boolean }) {
  const handleAddToCart = () => {
    addToCart(p, 1);
  };

  return (
    <article className="group bg-card rounded-2xl ring-1 ring-border overflow-hidden transition-all hover:ring-primary/30 hover:-translate-y-1 hover:shadow-card duration-300">
      <div className="relative aspect-square bg-secondary overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          loading={eager ? "eager" : "lazy"}
          width={768}
          height={768}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {p.badge && (
          <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider shadow">
            {p.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 size-10 bg-background/90 backdrop-blur rounded-lg grid place-items-center ring-1 ring-border" title={`${p.traceability}% traceable`}>
          <QrCode className="size-5 text-primary" />
        </div>
        <span className="absolute bottom-3 right-3 text-[10px] font-mono bg-ink/80 text-white px-2 py-1 rounded">
          {p.traceability}% TRACE
        </span>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-1.5">
          <h4 className="font-semibold text-base leading-tight">{p.name}</h4>
          <span className="text-sm font-bold text-primary whitespace-nowrap">₹{p.price}/{p.unit}</span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">{p.farm} · {p.distanceKm}km</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={handleAddToCart} className="py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">
            Add to cart
          </button>
          <Link to="/cart" className="py-2 border border-border text-xs font-bold rounded-lg text-center hover:bg-secondary transition-colors">
            View cart
          </Link>
        </div>
      </div>
    </article>
  );
}