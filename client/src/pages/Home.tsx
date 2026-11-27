import Layout from "@/components/Layout";
import ConcertCard from "@/components/ConcertCard";
import { getConcerts } from "@/lib/mockData";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const concerts = getConcerts();

  return (
    <Layout>
      <header className="gig-hero">
        <div>
          <h1>Your gigs</h1>
          <p>{concerts.length} {concerts.length === 1 ? "show" : "shows"} in your journal</p>
        </div>
        <Link href="/add" className="gig-cta">
          Log a show <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </header>
      <section className="gig-show-grid" aria-label="Your shows">
        {concerts.map((concert, index) => (
          <ConcertCard key={concert.id} concert={concert} index={index} />
        ))}
      </section>
    </Layout>
  );
}
