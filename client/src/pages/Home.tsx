import { useState } from "react";
import Layout from "@/components/Layout";
import ConcertCard from "@/components/ConcertCard";
import { getConcerts } from "@/lib/mockData";
import { Plus, Filter } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const [concerts] = useState(getConcerts());

  return (
    <Layout>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 mb-2">
            YOUR GIGS
          </h1>
          <p className="text-muted-foreground">Welcome back, <span className="text-primary font-bold">@neon_rider</span>. You've tracked 42 shows.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded bg-card border border-border hover:border-primary/50 transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <Link href="/add">
            <a className="flex items-center gap-2 px-4 py-2 rounded bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)] hover:shadow-[0_0_25px_rgba(217,70,239,0.5)]">
              <Plus className="w-4 h-4" />
              <span>Log Show</span>
            </a>
          </Link>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Shows", value: "42", color: "text-primary" },
          { label: "Venues", value: "18", color: "text-secondary" },
          { label: "Artists", value: "35", color: "text-white" },
          { label: "This Year", value: "6", color: "text-accent-foreground" }
        ].map((stat, i) => (
          <div key={i} className="bg-card/50 border border-border p-4 rounded-lg backdrop-blur-sm">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">{stat.label}</p>
            <p className={`text-3xl font-display font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {concerts.map((concert, index) => (
          <ConcertCard key={concert.id} concert={concert} index={index} />
        ))}
      </div>
    </Layout>
  );
}
