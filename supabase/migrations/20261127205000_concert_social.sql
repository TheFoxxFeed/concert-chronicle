create table public.cc_profiles (
  id uuid primary key references auth.users on delete cascade default auth.uid(),
  handle text unique not null check (handle ~ '^[a-z0-9_]{3,24}$')
);
create table public.cc_follows (
  follower uuid not null references public.cc_profiles on delete cascade default auth.uid(),
  following uuid not null references public.cc_profiles on delete cascade,
  primary key (follower, following),
  check (follower <> following)
);
create table public.cc_shows (
  id text primary key check (id ~ '^[a-z0-9-]{1,80}$'),
  artist text not null check (char_length(artist) between 1 and 160),
  venue text not null check (char_length(venue) between 1 and 160),
  city text not null check (char_length(city) between 1 and 160),
  show_date date not null
);
create table public.cc_rsvps (
  profile_id uuid not null default auth.uid() references public.cc_profiles on delete cascade,
  show_id text not null references public.cc_shows on delete cascade,
  status text not null check (status in ('Going', 'Interested', 'Was there')),
  visibility text not null default 'private' check (visibility in ('private', 'followers')),
  updated_at timestamptz not null default now(),
  primary key (profile_id, show_id)
);
create index cc_rsvp_recent on public.cc_rsvps (updated_at desc);
create index cc_rsvp_show on public.cc_rsvps (show_id);
alter table public.cc_profiles enable row level security;
alter table public.cc_follows enable row level security;
alter table public.cc_shows enable row level security;
alter table public.cc_rsvps enable row level security;
revoke all on public.cc_profiles, public.cc_follows, public.cc_shows, public.cc_rsvps from anon, authenticated;
grant select, insert on public.cc_profiles, public.cc_shows to authenticated;
grant select, insert, delete on public.cc_follows to authenticated;
grant select, insert, delete on public.cc_rsvps to authenticated;
grant update (status, visibility, updated_at) on public.cc_rsvps to authenticated;
create policy profile_directory on public.cc_profiles for select to authenticated using (true);
create policy profile_create on public.cc_profiles for insert to authenticated with check (id = auth.uid());
create policy follows_read on public.cc_follows for select to authenticated using (follower = auth.uid());
create policy follows_insert on public.cc_follows for insert to authenticated with check (follower = auth.uid());
create policy follows_delete on public.cc_follows for delete to authenticated using (follower = auth.uid());
create policy shows_read on public.cc_shows for select to authenticated using (true);
create policy shows_insert on public.cc_shows for insert to authenticated with check (
  id ~ '^[0-9a-f]{64}$' and exists (select 1 from public.cc_profiles where id = auth.uid())
);
create policy rsvp_read on public.cc_rsvps for select to authenticated using (
  profile_id = auth.uid() or (
    visibility = 'followers' and exists (
      select 1 from public.cc_follows where follower = auth.uid() and following = profile_id
    )
  )
);
create policy rsvp_insert on public.cc_rsvps for insert to authenticated with check (profile_id = auth.uid());
create policy rsvp_update on public.cc_rsvps for update to authenticated using (profile_id = auth.uid()) with check (profile_id = auth.uid());
create policy rsvp_delete on public.cc_rsvps for delete to authenticated using (profile_id = auth.uid());
