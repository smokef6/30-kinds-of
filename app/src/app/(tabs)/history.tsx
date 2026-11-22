import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Card, ProgressBar, Screen } from '@/components/ui';
import { CropIcon } from '@/components/crop-icon';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/hooks/use-theme';
import { displayName } from '@/lib/catalog';
import { useI18n } from '@/lib/i18n';
import { GOAL_MIN, GOAL_OPTIMUM, tierFor } from '@/lib/stats';
import { weekLabel } from '@/lib/week';

export default function HistoryScreen() {
  const theme = useTheme();
  const { t, locale } = useI18n();
  const { stats, weekCounts, entries, currentWeek } = useApp();

  const favourites = useMemo(() => {
    const counts = new Map<string, { entry: (typeof entries)[number]; n: number }>();
    for (const entry of entries) {
      const current = counts.get(entry.item_id);
      counts.set(entry.item_id, { entry, n: (current?.n ?? 0) + 1 });
    }
    return [...counts.values()].sort((a, b) => b.n - a.n).slice(0, 10);
  }, [entries]);

  const tiles = [
    { emoji: '🔥', label: t('history.streak'), value: stats.streak },
    { emoji: '🏅', label: t('history.best'), value: stats.bestWeek },
    { emoji: '🥉', label: t('history.goalWeeks'), value: stats.weeksGoalReached },
    { emoji: '🥇', label: t('history.optimumWeeks'), value: stats.weeksOptimumReached },
    { emoji: '📊', label: t('history.average'), value: stats.averagePastWeeks },
  ];

  return (
    <Screen>
      <AppText variant="title">{t('history.title')}</AppText>

      <View style={styles.tiles}>
        {tiles.map((tile) => (
          <Card key={tile.label} style={styles.tile}>
            <AppText style={styles.tileEmoji}>{tile.emoji}</AppText>
            <AppText variant="title">{tile.value}</AppText>
            <AppText variant="caption" style={styles.textCenter}>
              {tile.label}
            </AppText>
          </Card>
        ))}
      </View>

      <AppText variant="heading">{t('history.weeks')}</AppText>
      {weekCounts.length === 0 && <AppText variant="caption">{t('history.empty')}</AppText>}
      {weekCounts.map((week) => {
        const tier = tierFor(week.count);
        const color = week.count >= GOAL_OPTIMUM ? theme.gold : week.count >= GOAL_MIN ? theme.bronze : theme.primary;
        return (
          <Card key={week.week_start}>
            <View style={styles.row}>
              <AppText variant="heading" style={styles.flex}>
                {weekLabel(week.week_start, locale)}
                {week.week_start === currentWeek ? ` · ${t('history.running')}` : ''}
              </AppText>
              <AppText variant="heading">
                {tier.emoji} {week.count}
              </AppText>
            </View>
            <ProgressBar value={week.count} max={GOAL_OPTIMUM} color={color} />
          </Card>
        );
      })}

      {favourites.length > 0 && (
        <>
          <AppText variant="heading">{t('history.topItems')}</AppText>
          <Card>
            {favourites.map(({ entry, n }) => {
              const { emoji, name } = displayName(entry, locale);
              return (
                <View key={entry.item_id} style={styles.row}>
                  <CropIcon itemId={entry.item_id} fallbackEmoji={emoji} size={18} />
                  <AppText style={styles.flex}>{name}</AppText>
                  <AppText variant="caption">{n}×</AppText>
                </View>
              );
            })}
          </Card>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  textCenter: { textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  tile: { width: '31.5%', alignItems: 'center', gap: 2, padding: Spacing.md },
  tileEmoji: { fontSize: 24 },
});
