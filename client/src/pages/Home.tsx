import Layout from "@/components/Layout";
import ConcertCard from "@/components/ConcertCard";
import { CURRENT_USER, getConcerts } from "@/lib/mockData";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const concerts = getConcerts();
  const journal = concerts.filter(concert => concert.user.id === CURRENT_USER.id);


  return (
    <Layout>
      <header className="gig-hero">
        <div>
          <h1>Your gigs</h1>
          <p>{journal.length} {journal.length === 1 ? "show" : "shows"} in your journal</p>
        </div>
        <Link href="/add" className="gig-cta">
          Log a show <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </header>
      <section className="gig-show-grid" aria-label="Your shows">
        {journal.map((concert, index) => (
          <ConcertCard key={concert.id} concert={concert} index={index} />
        ))}
      </section>
      <section className="mt-7 rounded-3xl border border-border bg-card p-4" aria-labelledby="friend-activity">
        <h2 id="friend-activity" className="text-2xl font-bold">Friends’ activity</h2>
        <Link href="/friends" className="inline-flex min-h-11 items-center text-secondary underline">Open friends feed</Link>
      </section>
    </Layout>
  );
}
