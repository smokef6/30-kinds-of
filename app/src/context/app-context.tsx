import * as Haptics from 'expo-haptics';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';

import * as api from '@/lib/api';
import type { Category } from '@/lib/catalog';
import { GOAL_MIN, GOAL_OPTIMUM, summarize, type WeekCount } from '@/lib/stats';
import { weekStartOf } from '@/lib/week';

type Status = 'loading' | 'ready' | 'error';

export type Milestone = 'goal' | 'optimum' | null;

type AppValue = {
  status: Status;
  error: string | null;
  userId: string | null;
  profile: api.Profile | null;
  currentWeek: string;
  entries: api.Entry[];
  weekEntries: api.Entry[];
  weekCounts: WeekCount[];
  stats: ReturnType<typeof summarize>;
  milestone: Milestone;
  dismissMilestone: () => void;
  reload: () => Promise<void>;
  saveName: (name: string) => Promise<void>;
  toggleItem: (item: { item_id: string; item_name: string | null; category: Category }) => Promise<void>;
};

const AppContext = createContext<AppValue | null>(null);

function haptic(kind: 'select' | 'success') {
  if (Platform.OS === 'web') return;
  if (kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  else Haptics.selectionAsync();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<api.Profile | null>(null);
  const [entries, setEntries] = useState<api.Entry[]>([]);
  const [currentWeek, setCurrentWeek] = useState(() => weekStartOf());
  const [milestone, setMilestone] = useState<Milestone>(null);
  const pending = useRef(new Set<string>());

  const load = useCallback(
    () =>
      api.ensureSession().then(
        async (id) => {
          const [loadedProfile, loadedEntries] = await Promise.all([api.fetchProfile(id), api.fetchMyEntries(id)]);
          setUserId(id);
          setProfile(loadedProfile);
          setEntries(loadedEntries);
          setStatus('ready');
        },
      ).catch((e: unknown) => {
        setError(e instanceof Error ? e.message : String(e));
        setStatus('error');
      }),
    [],
  );

  const reload = useCallback(async () => {
    setStatus('loading');
    setError(null);
    await load();
  }, [load]);

  useEffect(() => {
    load();
  }, [load]);

  // Detect the Sunday-midnight rollover while the app is open or resumed.
  useEffect(() => {
    const tick = () => setCurrentWeek(weekStartOf());
    const interval = setInterval(tick, 30_000);
    const sub = AppState.addEventListener('change', (state) => state === 'active' && tick());
    return () => {
      clearInterval(interval);
      sub.remove();
    };
  }, []);

  const weekEntries = useMemo(() => entries.filter((e) => e.week_start === currentWeek), [entries, currentWeek]);

  const weekCounts = useMemo<WeekCount[]>(() => {
    const counts = new Map<string, number>();
    for (const e of entries) counts.set(e.week_start, (counts.get(e.week_start) ?? 0) + 1);
    return [...counts].map(([week_start, count]) => ({ week_start, count })).sort((a, b) => b.week_start.localeCompare(a.week_start));
  }, [entries]);

  const stats = useMemo(() => summarize(weekCounts, currentWeek), [weekCounts, currentWeek]);

  const saveName = useCallback(
    async (name: string) => {
      if (!userId) return;
      setProfile(await api.saveProfile(userId, name));
    },
    [userId],
  );

  const toggleItem = useCallback<AppValue['toggleItem']>(
    async (item) => {
      if (!userId || pending.current.has(item.item_id)) return;
      pending.current.add(item.item_id);
      const week = weekStartOf();
      const existing = entries.find((e) => e.week_start === week && e.item_id === item.item_id);
      const before = entries.filter((e) => e.week_start === week).length;
      try {
        if (existing) {
          setEntries((prev) => prev.filter((e) => e !== existing));
          haptic('select');
          await api.removeEntry(userId, week, item.item_id);
        } else {
          const optimistic: api.Entry = {
            ...item,
            user_id: userId,
            week_start: week,
            created_at: new Date().toISOString(),
          };
          setEntries((prev) => [optimistic, ...prev]);
          const after = before + 1;
          if (after === GOAL_MIN || after === GOAL_OPTIMUM) {
            haptic('success');
            setMilestone(after === GOAL_MIN ? 'goal' : 'optimum');
          } else {
            haptic('select');
          }
          const saved = await api.addEntry(item);
          setEntries((prev) => [saved, ...prev.filter((e) => e !== optimistic)]);
        }
      } catch (e) {
        // Server rejected the change (e.g. the week just ended): resync.
        setError(e instanceof Error ? e.message : String(e));
        setEntries(await api.fetchMyEntries(userId).catch(() => entries));
      } finally {
        pending.current.delete(item.item_id);
      }
    },
    [userId, entries],
  );

  const value = useMemo<AppValue>(
    () => ({
      status,
      error,
      userId,
      profile,
      currentWeek,
      entries,
      weekEntries,
      weekCounts,
      stats,
      milestone,
      dismissMilestone: () => setMilestone(null),
      reload,
      saveName,
      toggleItem,
    }),
    [status, error, userId, profile, currentWeek, entries, weekEntries, weekCounts, stats, milestone, reload, saveName, toggleItem],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppValue {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
