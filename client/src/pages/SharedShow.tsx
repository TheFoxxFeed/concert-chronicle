import { Link, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/Layout";
import SharedAttendance from "@/components/SharedAttendance";
import { CURRENT_USER } from "@/lib/mockData";
import { social, useSocialSession } from "@/lib/social";

export default function SharedShow() {
  const [, params] = useRoute("/show/:id");
  const session = useSocialSession();
  const show = useQuery({
    queryKey: ["cc-shared-show", params?.id, session?.user.id],
    enabled: !!session && !!params?.id,
    queryFn: async () => {
      const { data, error } = await social.from("cc_shows").select("id,artist,venue,city,show_date").eq("id", params!.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  return <Layout>
    <div className="mx-auto max-w-xl space-y-4">
      <Link href="/friends" className="inline-flex min-h-11 items-center text-secondary">← Friends</Link>
      {session === null && <p>Sign in from the Friends page to open this show.</p>}
      {(session === undefined || (session && show.isPending)) && <p role="status">Loading show…</p>}
      {show.isError && <p role="alert">Couldn’t load this show. <button type="button" onClick={() => void show.refetch()}>Retry</button></p>}
      {show.isSuccess && !show.data && <p>This show couldn’t be found.</p>}
      {show.data && <section className="rounded-3xl border border-border bg-card p-4">
        <h1 className="text-4xl font-bold">{show.data.artist}</h1>
        <p className="text-muted-foreground">{show.data.venue} · {show.data.city} · {show.data.show_date}</p>
        <SharedAttendance key={show.data.id} concert={{
          id: show.data.id, artist: show.data.artist, venue: show.data.venue,
          city: show.data.city, date: show.data.show_date, image: "", photos: [], user: CURRENT_USER,
        }} options={show.data.show_date < new Date().toLocaleDateString("en-CA") ? ["Was there"] : ["Going", "Interested"]} />
      </section>}
    </div>
  </Layout>;
}
