import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { messageFor, social, useSocialSession } from "@/lib/social";

export default function Friends() {
  const session = useSocialSession();
  const userId = session?.user.id;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const [target, setTarget] = useState("");
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);

  const profile = useQuery({
    queryKey: ["cc-profile", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await social.from("cc_profiles").select("handle").eq("id", userId!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const feed = useQuery({
    queryKey: ["cc-friends-feed", userId],
    enabled: !!profile.data,
    queryFn: async () => {
      const { data, error } = await social.from("cc_rsvps")
        .select("profile_id,show_id,status,cc_profiles(handle),cc_shows(artist,venue,city,show_date)")
        .neq("profile_id", userId!).order("updated_at", { ascending: false }).limit(40);
      if (error) throw error;
      return data;
    },
  });

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setFeedback("");
    try { await action(); } catch (error) { setFeedback(messageFor(error)); }
    finally { setBusy(false); }
  }

  async function signIn(create: boolean) {
    return run(async () => {
      const credentials = { email: email.trim(), password };
      const result = create
        ? await social.auth.signUp({ ...credentials, options: { emailRedirectTo: location.origin + "/friends" } })
        : await social.auth.signInWithPassword(credentials);
      if (result.error) throw result.error;
      setPassword("");
      if (!result.data.session && create) setFeedback("Check your email to confirm your account. Then return here to sign in.");
    });
  }

  async function saveHandle(event: FormEvent) {
    event.preventDefault();
    await run(async () => {
      const { error } = await social.from("cc_profiles").insert({ handle: handle.trim().toLowerCase() });
      if (error?.code === "23505") {setFeedback("That handle is taken. Try another."); return;}
      if (error) throw error;
      await profile.refetch();
    });
  }

  async function follow(event: FormEvent) {
    event.preventDefault();
    await run(async () => {
      const { data, error } = await social.from("cc_profiles").select("id").eq("handle", target.trim().replace(/^@/, "").toLowerCase()).maybeSingle();
      if (error) throw error;
      if (!data || data.id === userId) {setFeedback("Enter another Concert Chronicle user's handle."); return;}
      const result = await social.from("cc_follows").insert({ following: data.id });
      if (result.error && result.error.code !== "23505") throw result.error;
      setFeedback("Follow saved. Shared RSVPs appear once you follow each other.");
      setTarget("");
      await feed.refetch();
    });
  }

  const field = "min-h-11 w-full rounded-xl border border-border bg-background px-3 text-base";
  return (
    <Layout>
      <div className="mx-auto max-w-xl space-y-4">
        <header className="gig-hero"><div><h1>Friends</h1><p>See the shows your friends are sharing.</p></div></header>
        {session === undefined && <p role="status">Checking your account…</p>}
        {session === null && (
          <form className="space-y-3 rounded-3xl border border-border bg-card p-4" onSubmit={event => {event.preventDefault(); void signIn((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "create");}}>
            <label className="block">Email<input className={field} type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>
            <label className="block">Password<input className={field} type="password" autoComplete="current-password" minLength={8} required value={password} onChange={event => setPassword(event.target.value)} /></label>
            <div className="flex flex-wrap gap-2">
              <button className="gig-cta" disabled={busy}>Sign in</button>
              <button className="min-h-11 rounded-full border border-border px-4 text-secondary" type="submit" value="create" disabled={busy}>Create account</button>
            </div>
          </form>
        )}
        {session && profile.isPending && <p role="status">Loading your profile…</p>}
        {session && profile.isError && <p role="alert">Couldn’t load your profile. <button type="button" onClick={() => void profile.refetch()}>Retry</button></p>}
        {session && profile.isSuccess && !profile.data && (
          <form onSubmit={saveHandle} className="space-y-3 rounded-3xl border border-border bg-card p-4">
            <label className="block">Choose a handle<input className={field} autoCapitalize="none" pattern="[A-Za-z0-9_]{3,24}" required value={handle} onChange={event => setHandle(event.target.value)} /></label>
            <button className="gig-cta" disabled={busy}>Save handle</button>
          </form>
        )}
        {profile.data && (
          <>
            <form onSubmit={follow} className="space-y-3 rounded-3xl border border-border bg-card p-4">
              <p className="text-secondary">@{profile.data.handle}</p>
              <label className="block">Follow a friend by handle<input className={field} autoCapitalize="none" required maxLength={25} value={target} onChange={event => setTarget(event.target.value)} /></label>
              <button className="gig-cta" disabled={busy}>Follow</button>
            </form>
            <section aria-label="Friends’ activity">
              <h2 className="mb-2 text-2xl font-bold">Friends’ activity</h2>
              {feed.isPending && <p>Loading activity…</p>}
              {feed.isError && <p role="alert">Couldn’t load activity. <button type="button" onClick={() => void feed.refetch()}>Retry</button></p>}
              {feed.data?.length === 0 && <p className="text-muted-foreground">No shared RSVPs yet. Follow each other to see shared activity.</p>}
              {feed.data?.map(entry => {
                const person = Array.isArray(entry.cc_profiles) ? entry.cc_profiles[0] : entry.cc_profiles;
                const show = Array.isArray(entry.cc_shows) ? entry.cc_shows[0] : entry.cc_shows;
                if (!show || !person) return null;
                return <Link key={entry.profile_id + entry.show_id} href={"/show/" + entry.show_id}
                  className="mb-2 block rounded-2xl border border-border bg-card px-4 py-3">
                  <p><strong className="text-secondary">@{person.handle}</strong> · {entry.status}</p>
                  <p>{show.artist} · {show.venue}</p>
                  <p className="text-sm text-muted-foreground">{show.show_date}</p>
                </Link>;
              })}
            </section>
          </>
        )}
        {feedback && <p role="status">{feedback}</p>}
        {session && <button type="button" className="min-h-11 text-secondary" disabled={busy} onClick={() => void run(async () => {
          const { error } = await social.auth.signOut(); if (error) throw error;
        })}>Sign out</button>}
      </div>
    </Layout>
  );
}
