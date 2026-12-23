// Household queue: one profile sends a title to another ("Mom sent you
// this"). Rows live in profile_shares, scoped to the account by RLS. The TV
// apps send ("Send to…"); the website shows what was sent (Home's "Sent to
// you" row).
import { supabase } from './supabase';
import { getActiveProfileId } from './activeProfile';
import { enrichMediaRecords } from './supabaseData';

// Titles other profiles sent to the active one, newest first, with their
// catalog details and who sent them.
export async function fetchSharedWithMe(profiles = []) {
  const me = getActiveProfileId();
  if (!me) return [];
  const { data, error } = await supabase
    .from('profile_shares')
    .select('id, from_profile, media_type, media_id, note, created_at, seen_at')
    .eq('to_profile', me)
    .order('created_at', { ascending: false })
    .limit(40);
  if (error || !data?.length) return [];
  const names = new Map(profiles.map((profile) => [profile.id, profile.name]));
  const enriched = await enrichMediaRecords(data);
  return enriched.map((row, index) => {
    const from = names.get(data[index].from_profile) || 'Someone';
    return {
      ...row,
      id: Number(row.media_id),
      _shareId: data[index].id,
      _badge: data[index].seen_at ? null : 'New',
      _subtitle: `From ${from}`,
      _reason: data[index].note ? `${from}: “${data[index].note}”` : `${from} thinks you'd like this`,
    };
  });
}

export async function markSharesSeen(ids) {
  if (!ids.length) return;
  await supabase.from('profile_shares').update({ seen_at: new Date().toISOString() }).in('id', ids).is('seen_at', null);
}
