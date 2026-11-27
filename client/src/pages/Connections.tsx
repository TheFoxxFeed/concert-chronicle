import { AudioLines, Instagram, Music2, Ticket, UsersRound } from "lucide-react";
import Layout from "@/components/Layout";

const groups = [
  {
    title: "Setlists and tickets",
    providers: [
      { name: "setlist.fm", description: "Find songs played at a show.", icon: AudioLines },
      { name: "Live Nation", description: "Bring upcoming shows into your journal.", icon: Ticket },
      { name: "Ticketmaster", description: "Bring upcoming shows into your journal.", icon: Ticket },
    ],
  },
  {
    title: "Social",
    providers: [
      { name: "Facebook", description: "Share shows with friends.", icon: UsersRound },
      { name: "Instagram", description: "Share concert photos.", icon: Instagram },
      { name: "TikTok", description: "Share concert clips.", icon: Music2 },
    ],
  },
];

export default function Connections() {
  return (
    <Layout>
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="gig-hero">
          <div>
            <h1>Connections</h1>
            <p>Account connections are unavailable in this preview.</p>
          </div>
        </header>
        {groups.map(({ title, providers }) => (
          <section key={title} aria-label={title}>
            <h2 className="mb-2 text-xl font-bold">{title}</h2>
            <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
              {providers.map(({ name, description, icon: Icon }) => (
                <li key={name} className="flex flex-wrap items-center gap-3 px-4 py-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div className="min-w-32 flex-1">
                    <p className="font-semibold">{name}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                  <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">Planned</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Layout>
  );
}
