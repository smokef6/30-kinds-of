import { supabase } from './supabase';
import type { Category } from './catalog';
import { addWeeks, weekStartOf } from './week';

export type Profile = { id: string; display_name: string };

export type Entry = {
  user_id: string;
  week_start: string;
  item_id: string;
  item_name: string | null;
  category: Category;
  created_at: string;
};

export type GroupSummary = {
  id: string;
  name: string;
  invite_code: string;
  member_count: number;
  my_rank: number | null;
  leader_count: number | null;
};

export type LeaderboardRow = {
  user_id: string;
  display_name: string;
  item_count: number;
  fruit_count: number;
  vegetable_count: number;
  last_entry_at: string | null;
};

export type Group = { id: string; name: string; invite_code: string; created_by: string | null };

const ENTRY_COLUMNS = 'user_id, week_start, item_id, item_name, category, created_at';
const HISTORY_WEEKS = 52;

function unwrap<T>({ data, error }: { data: T | null; error: { message: string } | null }): T {
  if (error) throw new Error(error.message);
  return data as T;
}

export async function ensureSession(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  if (data.session) return data.session.user.id;
  const result = await supabase.auth.signInAnonymously();
  if (result.error || !result.data.user) throw new Error(result.error?.message ?? 'Sign-in failed');
  return result.data.user.id;
}

export async function fetchProfile(userId: string): Promise<Profile | null> {
  return unwrap(await supabase.from('profiles').select('id, display_name').eq('id', userId).maybeSingle());
}

export async function saveProfile(userId: string, displayName: string): Promise<Profile> {
  return unwrap(
    await supabase
      .from('profiles')
      .upsert({ id: userId, display_name: displayName.trim() })
      .select('id, display_name')
      .single(),
  );
}

export async function fetchMyEntries(userId: string): Promise<Entry[]> {
  const since = addWeeks(weekStartOf(), -HISTORY_WEEKS);
  return unwrap(
    await supabase
      .from('entries')
      .select(ENTRY_COLUMNS)
      .eq('user_id', userId)
      .gte('week_start', since)
      .order('created_at', { ascending: false }),
  );
}

/** The server assigns user and week, so the Berlin week boundary is authoritative. */
export async function addEntry(entry: { item_id: string; item_name: string | null; category: Category }): Promise<Entry> {
  return unwrap(await supabase.from('entries').insert(entry).select(ENTRY_COLUMNS).single());
}

export async function removeEntry(userId: string, weekStart: string, itemId: string): Promise<void> {
  unwrap(
    await supabase
      .from('entries')
      .delete()
      .eq('user_id', userId)
      .eq('week_start', weekStart)
      .eq('item_id', itemId),
  );
}

export async function fetchMyGroups(): Promise<GroupSummary[]> {
  return unwrap(await supabase.rpc('my_groups'));
}

export async function createGroup(name: string): Promise<Group> {
  return unwrap(await supabase.rpc('create_group', { p_name: name.trim() }));
}

export async function joinGroup(code: string): Promise<Group> {
  return unwrap(await supabase.rpc('join_group', { p_code: code.trim().toUpperCase() }));
}

export async function leaveGroup(groupId: string): Promise<void> {
  unwrap(await supabase.rpc('leave_group', { p_group: groupId }));
}

export async function fetchGroup(groupId: string): Promise<Group | null> {
  return unwrap(
    await supabase.from('groups').select('id, name, invite_code, created_by').eq('id', groupId).maybeSingle(),
  );
}

export async function fetchLeaderboard(groupId: string, weekStart: string): Promise<LeaderboardRow[]> {
  return unwrap(await supabase.rpc('group_leaderboard', { p_group: groupId, p_week: weekStart }));
}

export async function fetchEntriesOf(userIds: string[], weekStart: string): Promise<Entry[]> {
  if (userIds.length === 0) return [];
  return unwrap(
    await supabase
      .from('entries')
      .select(ENTRY_COLUMNS)
      .in('user_id', userIds)
      .eq('week_start', weekStart)
      .order('created_at', { ascending: true }),
  );
}
