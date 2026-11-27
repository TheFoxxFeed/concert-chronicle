import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { messageFor, sharedShowId, social, useSocialSession } from "@/lib/social";
import type { Concert } from "@/lib/mockData";

export default function SharedAttendance({ concert, options }: { concert: Concert; options: readonly string[] }) {
  const session = useSocialSession();
  const userId = session?.user.id;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const show = useQuery({
    queryKey: ["cc-show-id", concert.artist, concert.venue, concert.city, concert.date],
    queryFn: () => sharedShowId(concert),
  });
  const attendance = useQuery({
    queryKey: ["cc-rsvps", show.data, userId],
    enabled: !!show.data && !!userId,
    queryFn: async () => {
      const { data, error } = await social.from("cc_rsvps")
        .select("profile_id,status,visibility,cc_profiles(handle)").eq("show_id", show.data!);
      if (error) throw error;
      return data;
    },
  });

  if (!userId) return <Link href="/friends" className="mt-3 inline-flex min-h-11 items-center text-secondary underline">Sign in to share with friends</Link>;
  const mine = attendance.data?.find(row => row.profile_id === userId);
  const friends = attendance.data?.filter(row => row.profile_id !== userId) ?? [];

  async function save(status: string, visibility: "private" | "followers") {
    const showId = show.data;
    if (!showId || !userId || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const profile = await social.from("cc_profiles").select("id").eq("id", userId).maybeSingle();
      if (profile.error) throw profile.error;
      if (!profile.data) {setMessage("Choose a handle on the Friends page first."); return;}
      const inserted = await social.from("cc_shows").insert({id: showId, artist: concert.artist, venue: concert.venue, city: concert.city || "Unknown City", show_date: concert.date});
      if (inserted.error && inserted.error.code !== "23505") throw inserted.error;
      const fields = { status, visibility, updated_at: new Date().toISOString() };
      const result = mine
        ? await social.from("cc_rsvps").update(fields).eq("show_id", showId).eq("profile_id", userId).select("show_id").single()
        : await social.from("cc_rsvps").insert({ ...fields, show_id: showId });
      if (result.error) throw result.error;
      await attendance.refetch();
      setMessage(visibility === "private" ? "Private RSVP saved to your account." : "RSVP shared with mutual follows.");
    } catch (error) { setMessage(messageFor(error)); }
    finally { setBusy(false); }
  }

  async function remove() {
    setBusy(true);
    setMessage("");
    try {
      const { error } = await social.from("cc_rsvps").delete().eq("show_id", show.data!).eq("profile_id", userId!);
      if (error) throw error;
      await attendance.refetch();
      setMessage("Account RSVP removed.");
    } catch (error) {setMessage(messageFor(error));}
    finally {setBusy(false);}
  }

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      <h3 className="font-bold">Account RSVP</h3>
      {attendance.isError && <p role="alert">Couldn’t load RSVPs. <button type="button" onClick={() => void attendance.refetch()}>Retry</button></p>}
      {attendance.isPending && <p role="status">Loading RSVPs…</p>}
      <div className="flex flex-wrap gap-2">
        {options.map(option => <button key={option} type="button"
          className="min-h-11 rounded-full border border-border px-4 aria-pressed:border-primary aria-pressed:text-primary"
          aria-pressed={mine?.status === option} disabled={busy || !attendance.isSuccess}
          onClick={() => void save(option, mine?.visibility === "followers" ? "followers" : "private")}>{option}</button>)}
      </div>
      {mine && <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={mine.visibility === "followers"} disabled={busy}
            onChange={event => void save(mine.status, event.target.checked ? "followers" : "private")} />
          Share with mutual follows
        </label>
        <button type="button" className="min-h-11 text-secondary" disabled={busy} onClick={() => void remove()}>Remove RSVP</button>
      </div>}
      {message && <p role="status">{message} <Link href="/friends" className="text-secondary underline">Friends</Link></p>}
      {friends.length > 0 && <ul className="space-y-1">{friends.map(friend => {
        const profile = Array.isArray(friend.cc_profiles) ? friend.cc_profiles[0] : friend.cc_profiles;
        return profile ? <li key={friend.profile_id}><span className="text-secondary">@{profile.handle}</span> · {friend.status}</li> : null;
      })}</ul>}
    </div>
  );
}
