import * as Clipboard from 'expo-clipboard';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, Share, StyleSheet, View } from 'react-native';

import { AppText, Button, Card, ProgressBar, Screen } from '@/components/ui';
import { CropIcon } from '@/components/crop-icon';
import { Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/hooks/use-theme';
import * as api from '@/lib/api';
import { displayName } from '@/lib/catalog';
import { useI18n } from '@/lib/i18n';
import { GOAL_MIN, GOAL_OPTIMUM, tierFor } from '@/lib/stats';
import { supabase } from '@/lib/supabase';
import { addWeeks, weekLabel } from '@/lib/week';

const MEDALS = ['🥇', '🥈', '🥉'];
const MAX_WEEKS_BACK = 12;

export default function GroupScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { t, locale } = useI18n();
  const { userId, currentWeek } = useApp();
  const [weeksBack, setWeeksBack] = useState(0);
  const week = addWeeks(currentWeek, -weeksBack);
  const [group, setGroup] = useState<api.Group | null>(null);
  const [rows, setRows] = useState<api.LeaderboardRow[] | null>(null);
  const [entries, setEntries] = useState<api.Entry[]>([]);
  const [expanded, setExpanded] = useState<string | null>(userId);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reloadTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(
    () =>
      Promise.all([api.fetchGroup(id), api.fetchLeaderboard(id, week)])
        .then(async ([loadedGroup, leaderboard]) => {
          const loadedEntries = await api.fetchEntriesOf(leaderboard.map((r) => r.user_id), week);
          setGroup(loadedGroup);
          setRows(leaderboard);
          setEntries(loadedEntries);
          setError(null);
        })
        .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e))),
    [id, week],
  );

  useEffect(() => {
    load();
  }, [load]);

  // Live updates while the screen is open.
  useEffect(() => {
    const scheduleReload = () => {
      if (reloadTimer.current) clearTimeout(reloadTimer.current);
      reloadTimer.current = setTimeout(load, 400);
    };
    const channel = supabase
      .channel(`group-${id}-${week}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'entries', filter: `week_start=eq.${week}` }, scheduleReload)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'group_members', filter: `group_id=eq.${id}` }, scheduleReload)
      .subscribe();
    return () => {
      if (reloadTimer.current) clearTimeout(reloadTimer.current);
      supabase.removeChannel(channel);
    };
  }, [id, week, load]);

  const entriesByUser = useMemo(() => {
    const map = new Map<string, api.Entry[]>();
    for (const entry of entries) map.set(entry.user_id, [...(map.get(entry.user_id) ?? []), entry]);
    return map;
  }, [entries]);

  const isCurrent = weeksBack === 0;

  const copyCode = async () => {
    if (!group) return;
    await Clipboard.setStringAsync(group.invite_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const share = () => {
    if (!group) return;
    Share.share({ message: t('group.shareMessage', { name: group.name, code: group.invite_code }) });
  };

  const leave = () => {
    if (!group) return;
    Alert.alert(t('group.leave'), t('group.leaveConfirm', { name: group.name }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('group.leave'),
        style: 'destructive',
        onPress: async () => {
          await api.leaveGroup(group.id);
          router.back();
        },
      },
    ]);
  };

  if (!rows && !error) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.primary} />
      </View>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: group?.name ?? '' }} />
      {error && <AppText color={theme.danger}>{error}</AppText>}

      {group && (
        <Card>
          <AppText variant="caption">{t('group.inviteCode')}</AppText>
          <AppText variant="big" style={styles.code}>
            {group.invite_code}
          </AppText>
          <View style={styles.row}>
            <Button title={copied ? t('group.copied') : `📋 ${t('group.copy')}`} variant="secondary" onPress={copyCode} style={styles.flex} />
            <Button title={`📤 ${t('group.share')}`} onPress={share} style={styles.flex} />
          </View>
        </Card>
      )}

      <View style={styles.weekNav}>
        <Pressable
          accessibilityLabel="previous week"
          disabled={weeksBack >= MAX_WEEKS_BACK}
          onPress={() => setWeeksBack(weeksBack + 1)}
          style={styles.navButton}>
          <AppText variant="title" color={theme.primary}>
            ‹
          </AppText>
        </Pressable>
        <View style={styles.weekTitle}>
          <AppText variant="heading">{isCurrent ? t('group.thisWeek') : weekLabel(week, locale)}</AppText>
          <AppText variant="caption">{isCurrent ? weekLabel(week, locale) : t('group.finished')}</AppText>
        </View>
        <Pressable
          accessibilityLabel="next week"
          disabled={isCurrent}
          onPress={() => setWeeksBack(weeksBack - 1)}
          style={[styles.navButton, { opacity: isCurrent ? 0.2 : 1 }]}>
          <AppText variant="title" color={theme.primary}>
            ›
          </AppText>
        </Pressable>
      </View>

      {!isCurrent && rows && rows[0] && rows[0].item_count > 0 && (
        <Card style={[styles.winner, { backgroundColor: theme.primarySoft }]}>
          <AppText style={styles.winnerEmoji}>👑</AppText>
          <View>
            <AppText variant="caption">{t('group.winner')}</AppText>
            <AppText variant="heading">
              {rows[0].display_name} · {rows[0].item_count}
            </AppText>
          </View>
        </Card>
      )}

      <AppText variant="heading">{t('group.leaderboard')}</AppText>
      {rows?.map((row, index) => {
        const isMe = row.user_id === userId;
        const tier = tierFor(row.item_count);
        const color = row.item_count >= GOAL_OPTIMUM ? theme.gold : row.item_count >= GOAL_MIN ? theme.bronze : theme.primary;
        const open = expanded === row.user_id;
        const items = entriesByUser.get(row.user_id) ?? [];
        return (
          <Pressable key={row.user_id} onPress={() => setExpanded(open ? null : row.user_id)}>
            <Card style={isMe && { borderColor: theme.primary, borderWidth: 2 }}>
              <View style={styles.rowCenter}>
                <AppText style={styles.rank}>{MEDALS[index] ?? `${index + 1}.`}</AppText>
                <View style={styles.flex}>
                  <AppText variant="heading" numberOfLines={1}>
                    {row.display_name}
                    {isMe ? ` (${t('group.you')})` : ''}
                  </AppText>
                  <AppText variant="caption">
                    {tier.emoji} {t(`tier.${tier.id}`)} · 🍎 {row.fruit_count} · 🥦 {row.vegetable_count}
                  </AppText>
                </View>
                <AppText variant="title">{row.item_count}</AppText>
              </View>
              <ProgressBar value={row.item_count} max={GOAL_OPTIMUM} color={color} />
              {open && items.length > 0 && (
                <View style={styles.wrap}>
                  {items.map((entry) => {
                    const { emoji, name } = displayName(entry, locale);
                    return (
                      <View
                        key={entry.item_id}
                        style={[
                          styles.chip,
                          { backgroundColor: entry.category === 'fruit' ? theme.fruitSoft : theme.vegetableSoft },
                        ]}>
                        <CropIcon itemId={entry.item_id} fallbackEmoji={emoji} size={16} />
                        <AppText variant="caption" color={theme.text}>
                          {name}
                        </AppText>
                      </View>
                    );
                  })}
                </View>
              )}
            </Card>
          </Pressable>
        );
      })}

      {group && <Button title={t('group.leave')} variant="danger" onPress={leave} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1 },
  row: { flexDirection: 'row', gap: Spacing.sm },
  rowCenter: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  code: { letterSpacing: 8, textAlign: 'center' },
  weekNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navButton: { paddingHorizontal: Spacing.lg },
  weekTitle: { alignItems: 'center' },
  winner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  winnerEmoji: { fontSize: 36 },
  rank: { fontSize: 26, width: 40, textAlign: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
});
