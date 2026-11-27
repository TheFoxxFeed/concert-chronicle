drop policy follows_read on public.cc_follows;
create policy follows_read on public.cc_follows for select to authenticated
  using (follower = auth.uid() or following = auth.uid());
drop policy rsvp_read on public.cc_rsvps;
create policy rsvp_read on public.cc_rsvps for select to authenticated using (
  profile_id = auth.uid() or (
    visibility = 'followers'
    and exists (select 1 from public.cc_follows f where f.follower = auth.uid() and f.following = profile_id)
    and exists (select 1 from public.cc_follows f where f.following = auth.uid() and f.follower = profile_id)
  )
);
