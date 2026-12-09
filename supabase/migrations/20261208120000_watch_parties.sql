-- Watch parties (the player's "Watch together", src/utils/watchParty.js):
-- everyone watching one title together shares a private Realtime channel,
-- "party:{uuid}". Play, pause, jumps and episode changes are broadcast on it,
-- and presence says who's there. Nothing is stored: the uuid in the party's
-- link is the invitation, so any signed-in binge. user who has the link can
-- join (accounts are invite-only). Visitors who aren't signed in can't, and
-- no other channel name is opened up.
--
-- Skipped on a Postgres without Supabase's realtime schema.
do $$
begin
  if to_regclass('realtime.messages') is null then
    return;
  end if;

  execute 'drop policy if exists watch_party_receive on realtime.messages';
  execute $policy$
    create policy watch_party_receive on realtime.messages
      for select to authenticated
      using (
        realtime.messages.extension in ('broadcast', 'presence')
        and realtime.topic() ~ '^party:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      )
  $policy$;

  execute 'drop policy if exists watch_party_send on realtime.messages';
  execute $policy$
    create policy watch_party_send on realtime.messages
      for insert to authenticated
      with check (
        realtime.messages.extension in ('broadcast', 'presence')
        and realtime.topic() ~ '^party:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      )
  $policy$;
end
$$;
