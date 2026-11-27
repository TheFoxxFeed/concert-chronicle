import { useState } from "react";
import { Check, CalendarCheck, LockKeyhole, Sparkles } from "lucide-react";
import type { Concert } from "@/lib/mockData";

import SharedAttendance from "./SharedAttendance";
import { useSocialSession } from "@/lib/social";

const options = ["Going", "Interested", "Was there"] as const;
type Attendance = typeof options[number];

export default function ShowAttendance({ concert }: { concert: Concert }) {
  const session = useSocialSession();
  const key = "giglog-rsvp:" + concert.id;
  const [choice, setChoice] = useState<Attendance | null>(() => {
    try {
      const saved = localStorage.getItem(key);
      return options.find(option => option === saved) ?? null;
    } catch {
      return null;
    }
  });
  const [message, setMessage] = useState("");
  const past = concert.date < new Date().toLocaleDateString("en-CA");
  const available: readonly Attendance[] = past ? ["Was there"] : ["Going", "Interested"];

  function select(option: Attendance) {
    const next = choice === option ? null : option;
    try {
      if (next) localStorage.setItem(key, next);
      else localStorage.removeItem(key);
      setChoice(next);
      setMessage(next ? "Saved on this device." : "Response removed.");
    } catch {
      setMessage("Your browser couldn't save this response.");
    }
  }

  return (
    <section className="mb-6 rounded-3xl border border-border bg-card p-4 sm:p-6">
      <div className="flex items-center gap-2">
        <CalendarCheck size={20} aria-hidden="true" className="text-secondary" />
        <h2 className="text-2xl font-bold">{past ? "Who was there?" : "Who's going?"}</h2>
      </div>
      {!session && <>
      <div className="mt-4 flex flex-wrap gap-2">
        {available.map(option => (
          <button key={option} type="button" aria-pressed={choice === option} onClick={() => select(option)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 font-semibold text-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
            {choice === option ? <Check size={17} aria-hidden="true" /> : <Sparkles size={17} aria-hidden="true" />}
            {option}
          </button>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <LockKeyhole size={14} aria-hidden="true" /> Your response is private and saved on this device.
      </p>
      <p role="status" className="mt-1 text-sm text-muted-foreground">{message}</p>
      </>}
      <SharedAttendance concert={concert} options={available} />
      {concert.eventUrl && (
        <a className="mt-2 inline-flex min-h-11 items-center text-secondary underline" href={concert.eventUrl} target="_blank" rel="noreferrer">
          Open event listing
        </a>
      )}
    </section>
  );
}
