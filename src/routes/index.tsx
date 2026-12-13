import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mic, Sparkles, CloudRain, TrendingUp, ScanLine, MapPin, Plus, Activity } from "lucide-react";
import heroFields from "@/assets/hero-fields.jpg";
import farmerPortrait from "@/assets/farmer-portrait.jpg";
import { SiteHeader, SiteFooter, PriceTicker } from "@/components/gff/site-chrome";
import { ProduceCard } from "@/components/gff/produce-card";
import { produce, demands } from "@/lib/gff-data";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GFF – Get From Farmer | AI-Powered AgriTech Marketplace" },
      { name: "description", content: "Connecting farmers directly with consumers, restaurants and retail. AI crop prediction, demand board, traceability QR and Tamil voice assistant." },
      { property: "og:title", content: "GFF – Get From Farmer" },
      { property: "og:description", content: "Direct from farmer to table. AI-led marketplace, demand board and traceability for India." },
    ],
  }),
  component: Index,
});

function Index() {

   useEffect(() => {
  const testFirestore = async () => {
    const snapshot = await getDocs(
      collection(db, "products")
    );

    snapshot.forEach((doc) => {
      console.log(doc.id, doc.data());
    });
  };

  testFirestore();
}, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PriceTicker />
      <SiteHeader transparent />
      <Hero />
      <TrustStrip />
      <DemandBoard />
      <WeatherStrip />
      <AIInsights />
      <Marketplace />
      <FarmerSpotlight />
      <CTA />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-ink text-white -mt-16 pt-16 flex flex-col justify-center">
      <div className="absolute inset-0">
        <img src={heroFields} alt="Aerial view of farmland at sunrise" width={1920} height={1080} className="w-full h-full object-cover opacity-65" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 animate-fade-up">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-pulse-ring" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest">Live field intelligence active</span>
        </div>

        <h1 className="font-bold text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight max-w-4xl text-balance animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Cultivate the future of{" "}
          <span className="italic font-normal text-accent" style={{ fontFamily: "'Instrument Serif', serif" }}>direct commerce.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-white/75 max-w-xl leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Source premium produce directly from audited farms. AI-driven logistics, real-time market pricing, and farm-to-fork traceability — built for India.
        </p>

        <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <Link to="/dashboard" className="inline-flex items-center gap-2 pl-4 pr-3 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-glow">
            Join as Farmer
            <span className="size-7 rounded-lg bg-accent-foreground/10 grid place-items-center"><ArrowRight className="size-4" /></span>
          </Link>
          <Link to="/marketplace" className="inline-flex items-center px-5 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl transition-colors">
            Buy Fresh Produce
          </Link>
          <button className="inline-flex items-center gap-2 px-4 py-3 bg-transparent border border-white/15 hover:border-accent/60 text-white/90 font-medium rounded-xl transition-colors group">
            <Mic className="size-4 text-accent" />
            <span className="text-sm">இந்த சீசன்ல என்ன போடலாம்?</span>
            <span className="text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent px-2 py-0.5 rounded">Tamil AI</span>
          </button>
        </div>

        {/* Floating HUD cards */}
        <div className="hidden xl:flex absolute right-12 bottom-12 gap-4 max-w-lg">
          <HudCard label="Soil moisture" value="82%" detail="Zone 4 · Optimal" tone="accent" />
          <HudCard label="Yield forecast" value="+14%" detail="vs last season" tone="white" />
        </div>
      </div>
    </section>
  );
}

function HudCard({ label, value, detail, tone }: { label: string; value: string; detail: string; tone: "accent" | "white" }) {
  return (
    <div className="w-56 p-5 rounded-2xl bg-ink/70 backdrop-blur-xl border border-white/10 animate-drift">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</span>
        <Activity className={`size-3 ${tone === "accent" ? "text-accent" : "text-white"}`} />
      </div>
      <div className={`text-3xl font-bold mb-1 ${tone === "accent" ? "text-accent" : "text-white"}`}>{value}</div>
      <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full ${tone === "accent" ? "bg-accent" : "bg-white"} w-[78%]`} />
      </div>
      <p className="mt-3 text-xs text-white/60">{detail}</p>
    </div>
  );
}

function TrustStrip() {
  const stats = [
    { n: "42,000+", l: "Verified farmers" },
    { n: "1.2M kg", l: "Produce moved monthly" },
    { n: "98%", l: "On-time delivery" },
    { n: "12 states", l: "Active network" },
  ];
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.l} className="text-center md:text-left">
            <div className="text-2xl md:text-3xl font-bold text-primary tracking-tight">{s.n}</div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DemandBoard() {
  const cols = [
    { title: "Top Restaurants", filter: "Restaurant" as const },
    { title: "Retail Chains", filter: "Retail" as const },
  ];
  return (
    <section id="demand" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Live · updated 12s ago</span>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight text-balance">Live Demand Board</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">Real-time procurement requests from top-tier culinary partners, urban retail hubs and food processors.</p>
          </div>
          <Link to="/dashboard" className="text-sm font-bold text-primary inline-flex items-center gap-1 hover:gap-2 transition-all">
            Open dashboard <ArrowRight className="size-4" />
          </Link>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {cols.map((c) => (
            <div key={c.title} className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase">{c.title}</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              {demands.filter((d) => d.buyerType === c.filter).map((d) => (
                <DemandCard key={d.id} d={d} />
              ))}
            </div>
          ))}

          {/* AI Insight */}
          <div className="relative p-8 bg-gradient-dawn rounded-3xl overflow-hidden text-white">
            <div className="absolute -top-10 -right-10 size-48 rounded-full bg-accent/20 blur-3xl animate-shimmer" />
            <div className="relative space-y-6">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-accent" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-accent">AI Opportunity</span>
              </div>
              <h3 className="text-2xl font-bold leading-tight">
                Unmet demand for <span className="text-accent underline decoration-accent/30 underline-offset-4">Japanese Ginger</span> detected in North-West sector.
              </h3>
              <p className="text-white/75 text-sm leading-relaxed">
                Potential ROI increase of <span className="text-accent font-bold">22%</span> if planted by Mar 15. Soil profile matches 3 of your active plots.
              </p>
              <button className="w-full py-3 bg-white text-primary text-sm font-bold rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors">
                Analyze soil suitability
              </button>
            </div>
          </div>

          {/* Processor column on third row */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-widest text-primary uppercase">Food Processors</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {demands.filter((d) => d.buyerType === "Processor").map((d) => (
                <DemandCard key={d.id} d={d} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemandCard({ d }: { d: (typeof demands)[number] }) {
  const profitTone =
    d.profit === "High" ? "bg-accent/20 text-primary" : d.profit === "Medium" ? "bg-secondary text-muted-foreground" : "bg-secondary text-muted-foreground";
  return (
    <div className="group p-5 bg-card rounded-2xl ring-1 ring-border hover:ring-primary/30 hover:-translate-y-0.5 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-semibold">{d.buyer}</h4>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="size-3" />{d.city}</p>
        </div>
        <span className={`px-2 py-1 ${profitTone} text-[10px] font-bold rounded uppercase tracking-tighter`}>{d.profit} profit</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {d.items.map((i) => (
          <span key={i.name} className="px-2.5 py-1 bg-secondary text-foreground/80 text-xs rounded-full font-medium">
            {i.name} · <span className="text-primary">{i.qty}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function WeatherStrip() {
  return (
    <section className="max-w-7xl mx-auto px-6 -mt-6">
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
        <div className="flex items-start md:items-center gap-3">
          <span className="size-10 rounded-xl bg-amber-100 grid place-items-center text-amber-700 shrink-0">
            <CloudRain className="size-5" />
          </span>
          <div>
            <h4 className="font-bold text-amber-900 text-sm">Extreme weather alert · Nashik Zone B</h4>
            <p className="text-sm text-amber-800/80 mt-0.5">Heavy precipitation forecast Oct 12-14. Advance harvest recommended for leafy greens within 12h.</p>
          </div>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-amber-900 bg-amber-200/60 hover:bg-amber-200 px-4 py-2 rounded-lg shrink-0">
          View action plan
        </button>
      </div>
    </section>
  );
}

function AIInsights() {
  const features = [
    { icon: Sparkles, label: "AI Crop Prediction", body: "94% match: Maize for your soil profile + monsoon window.", tone: "94%" },
    { icon: TrendingUp, label: "Price Forecast", body: "Cabbage prices up 22% in Chennai next week. Hold inventory.", tone: "+22%" },
    { icon: ScanLine, label: "Disease Detection", body: "Snap a leaf photo. Identify pests and get organic treatment.", tone: "1-tap" },
  ];
  return (
    <section id="ai" className="py-24 bg-ink text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full bg-primary/30 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Precision farming engine</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight text-balance">Six AI models. One field.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={f.label} className="group p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-accent/40 hover:bg-white/[0.08] transition-all duration-300 animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-center justify-between mb-6">
                <span className="size-12 rounded-2xl bg-accent/15 border border-accent/30 grid place-items-center text-accent">
                  <f.icon className="size-5" />
                </span>
                <span className="text-2xl font-bold text-accent font-mono">{f.tone}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{f.label}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{f.body}</p>
              <div className="mt-6 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-leaf w-3/4 group-hover:w-full transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marketplace() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Trending now</span>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">Verified producers</h2>
            <p className="mt-3 text-muted-foreground max-w-xl">Scan the QR on any product to trace its journey from farm to fork.</p>
          </div>
          <Link to="/marketplace" className="hidden md:inline-flex text-sm font-bold text-primary items-center gap-1 hover:gap-2 transition-all">
            Browse marketplace <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {produce.slice(0, 4).map((p) => <ProduceCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function FarmerSpotlight() {
  return (
    <section className="py-24 bg-secondary/40 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-border">
            <img src={farmerPortrait} alt="Farmer Arul Kumar" width={1024} height={1280} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 md:-right-12 p-6 bg-accent rounded-2xl shadow-glow max-w-xs">
            <p className="text-base font-medium leading-snug text-accent-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
              "AI crop prediction helped me <em>double</em> my revenue in one season by switching to high-demand export greens."
            </p>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-accent-foreground/70">— Arul Kumar · Farmer Partner</p>
          </div>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary">Why farmers choose GFF</span>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold leading-tight tracking-tight text-balance">Direct trade that honors the source.</h2>
          <div className="mt-10 space-y-8">
            {[
              { n: "01", h: "Zero middlemen", b: "List your produce, set your price, sell directly to verified buyers." },
              { n: "02", h: "AI that pays back", b: "Yield prediction, best-selling-time, profit calculator — in Tamil, English, Hindi." },
              { n: "03", h: "Escrow-protected payments", b: "UPI, Google Pay, Razorpay. Funds released only after buyer confirmation." },
            ].map((f) => (
              <div key={f.n} className="flex gap-5">
                <span className="font-mono text-xs text-accent-foreground bg-accent rounded-md px-2 py-1 h-fit">{f.n}</span>
                <div>
                  <h4 className="font-bold text-lg">{f.h}</h4>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{f.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-dawn p-12 md:p-16 text-white text-center">
          <div className="absolute -top-20 -right-20 size-72 rounded-full bg-accent/20 blur-3xl animate-shimmer" />
          <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-leaf/20 blur-3xl animate-shimmer" style={{ animationDelay: "1s" }} />
          <div className="relative">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              Your harvest. <span className="italic font-normal text-accent" style={{ fontFamily: "'Instrument Serif', serif" }}>Their table.</span>
            </h2>
            <p className="mt-5 text-white/70 max-w-lg mx-auto">
              Join 42,000+ farmers and 8,000+ buyers already moving fresh produce on GFF.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:scale-[1.02] transition-transform shadow-glow">
                <Plus className="size-4" /> Join as Farmer
              </Link>
              <Link to="/marketplace" className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl font-bold">
                Buy Fresh Produce
              </Link>
              <Link to="/login" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-xl font-bold">Login</Link>
              <Link to="/register" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-xl font-bold">Register</Link>
              <button className="inline-flex items-center gap-2 px-4 py-3">Tamil AI</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
