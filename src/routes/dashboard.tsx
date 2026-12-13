import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, TrendingUp, Package, Truck, IndianRupee, Plus, ScanLine, Mic, CloudRain, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";
import { collection, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { demands as fallbackDemands, produce as fallbackProduce, type Produce, type Demand } from "@/lib/gff-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Farmer Dashboard · GFF – Get From Farmer" },
      { name: "description", content: "Manage listings, track orders, view AI insights and demand forecasts in one place." },
      { property: "og:title", content: "Farmer Dashboard · GFF" },
      { property: "og:description", content: "AI insights, listings, orders and payouts for farmers." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [products, setProducts] = useState<Produce[]>([]);
  const [liveDemands, setLiveDemands] = useState<Demand[]>([]);
  const [displayName, setDisplayName] = useState("Guest");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setDisplayName(user?.displayName?.trim() || "Guest");
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsSnapshot, demandsSnapshot] = await Promise.all([
          getDocs(collection(db, "products")),
          getDocs(collection(db, "demands")),
        ]);

        console.log("Firestore products snapshot size:", productsSnapshot.size);
        productsSnapshot.docs.forEach((doc) => {
          console.log("Dashboard product doc:", doc.id, doc.data());
        });

        console.log("Firestore demands snapshot size:", demandsSnapshot.size);
        demandsSnapshot.docs.forEach((doc) => {
          console.log("Demand doc:", doc.id, doc.data());
        });

        const loadedProducts = productsSnapshot.empty
          ? fallbackProduce.map((product) => ({ ...product }))
          : productsSnapshot.docs.map((doc) => {
              const data = doc.data();
              return {
                id: doc.id,
                name: data.name ?? "Unnamed produce",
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

        const loadedDemands = demandsSnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            buyer: data.buyer ?? "Unknown buyer",
            buyerType: data.buyerType as Demand["buyerType"],
            city: data.city ?? "",
            items: data.items ?? [],
            profit: data.profit as Demand["profit"],
          } as Demand;
        });

        setProducts(loadedProducts);
        setLiveDemands(loadedDemands);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
        setProducts(fallbackProduce);
        setLiveDemands(fallbackDemands);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <PriceTicker />
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-6 py-10">
        <DashHeader />
        <Stats />
        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Listings products={products} />
            <RevenueChart />
          </div>
          <aside className="space-y-6">
            <AIInsightCard />
            <ProfitCalculator />
            <QuickActions />
            <WeatherCard />
          </aside>
        </div>
        <DemandFeed demands={liveDemands} />
      </main>
      <SiteFooter />
    </div>
  );
}

function DashHeader() {
  const [displayName, setDisplayName] = useState("Guest");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setDisplayName(user?.displayName?.trim() || "Guest");
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Farmer dashboard</span>
        <h1 className="mt-1 text-3xl md:text-4xl font-bold tracking-tight">வணக்கம், {displayName}.</h1>
        <p className="text-sm text-muted-foreground mt-1">Periyakulam Estates · 12.4 acres · Plot 3-A active</p>
      </div>
      <div className="flex gap-2">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-glow hover:opacity-95 transition">
          <Plus className="size-4" /> Add listing
        </button>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border text-sm font-bold hover:bg-secondary transition">
          <ScanLine className="size-4" /> Scan crop
        </button>
      </div>
    </div>
  );
}

function Stats() {
  const items = [
    { icon: IndianRupee, label: "Revenue (this month)", value: "₹3,42,800", delta: "+18.4%", up: true },
    { icon: Package, label: "Orders", value: "127", delta: "+12", up: true },
    { icon: TrendingUp, label: "Active listings", value: "9", delta: "+2", up: true },
    { icon: Truck, label: "Pending deliveries", value: "14", delta: "-3", up: false },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it, i) => (
        <div key={it.label} className="p-5 bg-card rounded-2xl ring-1 ring-border hover:shadow-card transition-all animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="flex items-center justify-between">
            <span className="size-9 rounded-lg bg-accent/15 text-primary grid place-items-center">
              <it.icon className="size-4" />
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${it.up ? "bg-accent/20 text-primary" : "bg-destructive/10 text-destructive"}`}>
              {it.delta}
            </span>
          </div>
          <div className="mt-4 text-2xl font-bold tracking-tight">{it.value}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{it.label}</div>
        </div>
      ))}
    </div>
  );
}

function Listings({ products }: { products: Produce[] }) {
  return (
    <div className="bg-card rounded-2xl ring-1 ring-border overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-border">
        <div>
          <h3 className="font-bold">Active listings</h3>
          <p className="text-xs text-muted-foreground">{products.length} total · {Math.max(1, Math.round(products.length / 3))} selling fast</p>
        </div>
        <button className="text-xs font-bold text-primary">View all</button>
      </div>
      <div className="divide-y divide-border">
        {products.slice(0, 5).map((p) => (
          <div key={p.id} className="flex items-center gap-4 p-4 hover:bg-secondary/40 transition-colors">
            <img src={p.image} alt="" width={64} height={64} loading="lazy" className="size-14 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{p.name}</div>
              <div className="text-xs text-muted-foreground">₹{p.price}/{p.unit} · {p.traceability}% trace</div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs">
              <div className="w-20 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-leaf" style={{ width: `${Math.min(100, p.traceability)}%` }} />
              </div>
            </div>
            <button className="text-muted-foreground hover:text-foreground p-1"><MoreHorizontal className="size-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueChart() {
  const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  const heights = [38, 52, 45, 68, 60, 78, 72, 92];
  return (
    <div className="bg-card rounded-2xl ring-1 ring-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold">Revenue trend</h3>
          <p className="text-xs text-muted-foreground">Last 8 months · ₹</p>
        </div>
        <div className="flex gap-1 text-[10px] font-mono">
          {["8M", "1Y", "All"].map((t, i) => (
            <button key={t} className={`px-2 py-1 rounded ${i === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-3 h-56 items-end">
        {months.map((m, i) => (
          <div key={m} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div
              className="w-full bg-gradient-leaf rounded-t-md relative overflow-hidden hover:opacity-90 transition-opacity"
              style={{
                height: `${heights[i] * 2}px`,
                animation: `gff-grow 0.8s ${i * 0.06}s cubic-bezier(0.19,1,0.22,1) both`,
                transformOrigin: "bottom",
              }}
            />
            <span className="text-[10px] font-mono text-muted-foreground">{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIInsightCard() {
  return (
    <div className="relative p-6 rounded-2xl bg-gradient-dawn text-white overflow-hidden">
      <div className="absolute -top-16 -right-10 size-40 rounded-full bg-accent/30 blur-3xl animate-shimmer" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="size-4 text-accent" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent">AI suggestion</span>
        </div>
        <p className="text-base leading-snug">
          <span className="font-bold">Hold</span> your tomato stock 4 more days. Chennai prices forecast to rise <span className="text-accent font-bold">+22%</span> by Tue.
        </p>
        <button className="mt-5 w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1">
          See full forecast <ArrowUpRight className="size-3" />
        </button>
      </div>
    </div>
  );
}

function ProfitCalculator() {
  return (
    <div className="p-6 rounded-2xl bg-card ring-1 ring-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-sm">AI Profit Calculator</h3>
        <span className="text-[10px] font-mono text-accent bg-accent/15 px-1.5 py-0.5 rounded">LIVE</span>
      </div>
      <div className="space-y-3 text-sm">
        {[
          { l: "Seed + inputs", v: "₹42,000" },
          { l: "Labour", v: "₹68,000" },
          { l: "Transport", v: "₹14,500" },
        ].map((r) => (
          <div key={r.l} className="flex justify-between">
            <span className="text-muted-foreground">{r.l}</span>
            <span className="font-mono">{r.v}</span>
          </div>
        ))}
        <div className="h-px bg-border my-2" />
        <div className="flex justify-between font-bold">
          <span>Est. revenue</span>
          <span className="text-primary">₹3,80,000</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>Net profit</span>
          <span className="text-2xl text-gradient-leaf">₹2,55,500</span>
        </div>
        <div className="flex justify-between items-center text-xs pt-2">
          <span className="text-muted-foreground">ROI · Risk</span>
          <span className="flex gap-2">
            <span className="px-2 py-0.5 rounded bg-accent/20 text-primary font-bold">202%</span>
            <span className="px-2 py-0.5 rounded bg-secondary text-foreground/70 font-bold">LOW</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function QuickActions() {
  const items = [
    { icon: Mic, label: "Tamil voice assistant", sub: "Ask anything" },
    { icon: ScanLine, label: "Disease detection", sub: "Snap a leaf" },
    { icon: Sparkles, label: "Crop recommendation", sub: "By soil + weather" },
  ];
  return (
    <div className="p-6 rounded-2xl bg-card ring-1 ring-border">
      <h3 className="font-bold text-sm mb-4">Quick AI tools</h3>
      <div className="space-y-2">
        {items.map((it) => (
          <button key={it.label} className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors text-left">
            <span className="size-9 rounded-lg bg-primary/10 text-primary grid place-items-center"><it.icon className="size-4" /></span>
            <span className="flex-1">
              <span className="block text-sm font-semibold">{it.label}</span>
              <span className="block text-xs text-muted-foreground">{it.sub}</span>
            </span>
            <ArrowUpRight className="size-4 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}

function WeatherCard() {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 ring-1 ring-amber-200/50">
      <div className="flex items-center gap-2 mb-2">
        <CloudRain className="size-4 text-amber-700" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-900">Weather alert</span>
      </div>
      <p className="text-sm text-amber-900 font-medium leading-snug">
        Heavy rain forecast in Periyakulam for the next 36 hours. Cover open-air drying yards.
      </p>
    </div>
  );
}

function DemandFeed({ demands }: { demands: Demand[] }) {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Live demand · matched to your farm</h2>
          <p className="text-sm text-muted-foreground">Ranked by AI based on your active crops and location.</p>
        </div>
        <button className="text-sm font-bold text-primary">All demand →</button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {demands.slice(0, 6).map((d) => (
          <div key={d.id} className="p-5 bg-card rounded-2xl ring-1 ring-border hover:ring-primary/30 transition-all hover:-translate-y-0.5 duration-300">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{d.buyerType}</div>
                <div className="font-bold mt-0.5">{d.buyer}</div>
                <div className="text-xs text-muted-foreground">{d.city}</div>
              </div>
              <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${d.profit === "High" ? "bg-accent/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                {d.profit}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {d.items.map((i) => (
                <span key={i.name} className="px-2 py-0.5 text-xs bg-secondary rounded-full">
                  {i.name} <span className="text-primary font-bold">{i.qty}</span>
                </span>
              ))}
            </div>
            <button className="mt-4 w-full py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg">
              Submit bid
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}