import Layout from "@/components/Layout";
import ConcertCard from "@/components/ConcertCard";
import { CURRENT_USER, getConcerts } from "@/lib/mockData";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const concerts = getConcerts();
  const journal = concerts.filter(concert => concert.user.id === CURRENT_USER.id);
  const activity = concerts.filter(concert => concert.user.id !== CURRENT_USER.id);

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
      <section className="mt-7" aria-labelledby="friend-activity">
        <h2 id="friend-activity" className="text-2xl font-bold">Friends’ activity</h2>
        <p className="mb-3 text-sm text-muted-foreground">Sample activity</p>
        <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
          {activity.map(concert => (
            <li key={concert.id}>
              <Link href={`/concert/${concert.id}`} className="block rounded-3xl px-4 py-3 hover:bg-primary/10">
                <p><span className="text-secondary">@{concert.user.username}</span> saw <strong>{concert.artist}</strong></p>
                <p className="mt-1 text-sm text-muted-foreground">{concert.venue} · {concert.city}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
