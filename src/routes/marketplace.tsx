import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";
import { ProduceCard } from "@/components/gff/produce-card";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { produce as fallbackProduce, type Produce } from "@/lib/gff-data";

const categories = ["All", "Vegetables", "Fruits", "Spices", "Grains"] as const;

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Marketplace · GFF – Get From Farmer" },
      { name: "description", content: "Browse verified produce from audited farms. Filter by category, location and traceability score." },
      { property: "og:title", content: "Marketplace · GFF" },
      { property: "og:description", content: "Direct-from-farm fresh produce, traceable with QR." },
    ],
  }),
  component: MarketplacePage,
});

function MarketplacePage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [q, setQ] = useState("");
  const [products, setProducts] = useState<Produce[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        console.log("Firestore products snapshot size:", snapshot.size);
        snapshot.docs.forEach((doc) => {
          console.log("Product doc:", doc.id, doc.data());
        });

        const mappedProducts = snapshot.empty
          ? fallbackProduce.map((product) => ({ ...product }))
          : snapshot.docs.map((doc) => {
              const data = doc.data();
              return {
                id: doc.id,
                name: data.name ?? "Unnamed product",
                farm: data.farm ?? "Unknown farm",
                location: data.location ?? "",
                distanceKm: Number(data.distanceKm ?? 0),
                unit: data.unit ?? "kg",
                price: Number(data.price ?? 0),
                image: data.image ?? "",
                category: data.category as Produce["category"],
                traceability: Number(data.traceability ?? 0),
                badge: data.badge,
              } as Produce;
            });

        setProducts(mappedProducts);
      } catch (error) {
        console.error("Failed to load Firestore products:", error);
        setProducts(fallbackProduce);
      }
    };

    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = cat === "All" || p.category === cat;
      const matchesQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.farm.toLowerCase().includes(q.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [cat, q, products]);

  return (
    <div className="min-h-screen bg-background">
      <PriceTicker />
      <SiteHeader />
      <header className="border-b border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Marketplace</span>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">Fresh produce, fully traceable.</h1>
          <p className="mt-3 text-muted-foreground max-w-xl">Every item is QR-traceable to its farm. Filter by category, search by crop or farm.</p>

          <div className="mt-8 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search 'tomato', 'Salem Organic'…"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
              />
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border text-sm font-medium hover:bg-secondary transition-colors">
              <SlidersHorizontal className="size-4" /> Filters
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border text-sm font-medium hover:bg-secondary transition-colors">
              <MapPin className="size-4" /> Near me
            </button>
          </div>

          <div className="mt-6 flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  cat === c
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="text-foreground font-bold">{filtered.length}</span> of {products.length} listings
          </p>
          <select className="text-sm bg-card border border-border rounded-lg px-3 py-1.5 font-medium">
            <option>Sort: Closest to me</option>
            <option>Price: Low to high</option>
            <option>Price: High to low</option>
            <option>Traceability score</option>
          </select>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">No produce matches your filters.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p, i) => <ProduceCard key={p.id} p={p} eager={i < 4} />)}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
}