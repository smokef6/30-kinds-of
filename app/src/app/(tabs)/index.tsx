import { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { ProgressRing } from '@/components/progress-ring';
import { CropIcon } from '@/components/crop-icon';
import { AppText, Button, Card, Input, Screen, Segmented } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/hooks/use-theme';
import {
  CATALOG,
  displayName,
  itemIdForCustomName,
  normalizeName,
  searchCatalog,
  type CatalogItem,
  type Category,
} from '@/lib/catalog';
import { useI18n } from '@/lib/i18n';
import { GOAL_MIN, GOAL_OPTIMUM, nextTier, tierFor } from '@/lib/stats';
import { msUntilWeekEnd, splitDuration } from '@/lib/week';

function useCountdown() {
  const [ms, setMs] = useState(() => msUntilWeekEnd());
  useEffect(() => {
    const id = setInterval(() => setMs(msUntilWeekEnd()), 30_000);
    return () => clearInterval(id);
  }, []);
  return splitDuration(ms);
}

export default function WeekScreen() {
  const theme = useTheme();
  const { t, locale } = useI18n();
  const { weekEntries, toggleItem, stats, milestone, dismissMilestone, error } = useApp();
  const [category, setCategory] = useState<Category>('fruit');
  const [query, setQuery] = useState('');
  const countdown = useCountdown();

  const count = weekEntries.length;
  const tier = tierFor(count);
  const upcoming = nextTier(count);
  const selectedIds = useMemo(() => new Set(weekEntries.map((e) => e.item_id)), [weekEntries]);
  const fruitCount = weekEntries.filter((e) => e.category === 'fruit').length;

  const normalizedQuery = normalizeName(query);
  const items = useMemo(() => {
    const byName = (a: CatalogItem, b: CatalogItem) => a[locale].localeCompare(b[locale], locale);
    if (!normalizedQuery) return CATALOG.filter((item) => item.category === category).sort(byName);
    // While searching, show matches from both categories, the active one first.
    return searchCatalog(normalizedQuery).sort(
      (a, b) => Number(b.category === category) - Number(a.category === category) || byName(a, b),
    );
  }, [category, locale, normalizedQuery]);

  const onChangeQuery = (text: string) => {
    setQuery(text);
    const matches = searchCatalog(text);
    if (matches.length > 0 && !matches.some((item) => item.category === category)) setCategory(matches[0].category);
  };

  const scrollRef = useRef<ScrollViewInstance>(null);
  const searchY = useRef(0);
  const scrollToSearch = () => {
    // Wait for the keyboard to open, then move the search field to the top so results stay visible.
    setTimeout(() => scrollRef.current?.scrollTo({ y: Math.max(0, searchY.current - Spacing.sm), animated: true }), 250);
  };

  const customId = query.trim() ? itemIdForCustomName(query) : null;
  const canAddCustom = customId !== null && customId.startsWith('custom:') && normalizedQuery.length > 1 && !selectedIds.has(customId);

  const addCustom = () => {
    if (!customId) return;
    toggleItem({ item_id: customId, item_name: query.trim().slice(0, 40), category });
    setQuery('');
  };

  let status: string;
  if (count >= GOAL_OPTIMUM) status = t('week.optimumReached');
  else if (count >= GOAL_MIN) status = t('week.goalReached');
  else status = upcoming ? t('week.toNext', { n: upcoming.min - count, tier: `${upcoming.emoji} ${t(`tier.${upcoming.id}`)}` }) : '';

  return (
    <Screen scrollRef={scrollRef}>
      <AppText variant="title">{t('week.title')}</AppText>

      <Card style={styles.center}>
        <ProgressRing count={count} caption={t('week.of', { goal: GOAL_OPTIMUM })} />
        <View style={[styles.tierBadge, { backgroundColor: theme.primarySoft }]}>
          <AppText variant="heading">
            {tier.emoji} {t(`tier.${tier.id}`)}
          </AppText>
        </View>
        <AppText style={styles.textCenter}>{status}</AppText>
        {count >= GOAL_OPTIMUM && upcoming && (
          <AppText variant="caption">{t('week.toNext', { n: upcoming.min - count, tier: `${upcoming.emoji} ${t(`tier.${upcoming.id}`)}` })}</AppText>
        )}
        <View style={styles.row}>
          <AppText color={theme.fruit}>
            🍎 {t('week.fruit')}: {fruitCount}
          </AppText>
          <AppText color={theme.vegetable}>
            🥦 {t('week.vegetable')}: {count - fruitCount}
          </AppText>
        </View>
        <View style={styles.row}>
          <AppText variant="caption">⏳ {t('week.endsIn', { d: countdown.days, h: countdown.hours, m: countdown.minutes })}</AppText>
          {stats.streak > 0 && <AppText variant="caption">🔥 {t('week.streak', { n: stats.streak })}</AppText>}
        </View>
      </Card>

      {error && <AppText color={theme.danger}>{error}</AppText>}

      <View style={styles.section}>
        <AppText variant="heading">{t('week.selected')}</AppText>
        {weekEntries.length === 0 ? (
          <AppText variant="caption">{t('week.nothingYet')}</AppText>
        ) : (
          <View style={styles.wrap}>
            {weekEntries.map((entry) => {
              const { emoji, name } = displayName(entry, locale);
              const soft = entry.category === 'fruit' ? theme.fruitSoft : theme.vegetableSoft;
              return (
                <Pressable
                  key={entry.item_id}
                  onPress={() => toggleItem(entry)}
                  accessibilityLabel={`${name} ✕`}
                  style={[styles.chip, { backgroundColor: soft }]}>
                  <View style={styles.chipContent}>
                    <CropIcon itemId={entry.item_id} fallbackEmoji={emoji} size={18} />
                    <AppText>{name} ✕</AppText>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      <View style={styles.section} onLayout={(e) => (searchY.current = e.nativeEvent.layout.y)}>
        <Segmented
          value={category}
          onChange={setCategory}
          options={[
            { value: 'fruit', label: `🍎 ${t('week.fruit')}`, color: theme.fruit },
            { value: 'vegetable', label: `🥦 ${t('week.vegetable')}`, color: theme.vegetable },
          ]}
        />
        <Input
          value={query}
          onChangeText={onChangeQuery}
          onFocus={scrollToSearch}
          placeholder={t('week.search')}
          autoCorrect={false}
          returnKeyType="done"
        />
      </View>
      {canAddCustom && <Button variant="secondary" title={`➕ ${t('week.addCustom', { name: query.trim() })}`} onPress={addCustom} />}
      {items.length === 0 && !canAddCustom && <AppText variant="caption">{t('week.noResults')}</AppText>}

      <View style={styles.grid}>
        {items.map((item) => {
          const selected = selectedIds.has(item.id);
          const accent = item.category === 'fruit' ? theme.fruit : theme.vegetable;
          const accentSoft = item.category === 'fruit' ? theme.fruitSoft : theme.vegetableSoft;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: selected }}
              onPress={() => {
                toggleItem({ item_id: item.id, item_name: null, category: item.category });
                setQuery('');
              }}
              style={({ pressed }) => [
                styles.tile,
                {
                  backgroundColor: selected ? accentSoft : theme.card,
                  borderColor: selected ? accent : theme.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}>
              <View pointerEvents="none" style={styles.tileIcon}>
                <CropIcon itemId={item.id} fallbackEmoji={item.emoji} size={56} />
              </View>
              <View style={styles.tileLabel}>
                <AppText
                  variant="caption"
                  color={theme.text}
                  numberOfLines={2}
                  style={[styles.textCenter, styles.tileLabelText]}>
                  {item[locale]}
                </AppText>
              </View>
              {selected && <AppText style={[styles.check, { color: accent }]}>✓</AppText>}
            </Pressable>
          );
        })}
      </View>

      <Modal transparent visible={milestone !== null} animationType="fade" onRequestClose={dismissMilestone}>
        <Pressable style={styles.backdrop} onPress={dismissMilestone}>
          <Card style={styles.celebration}>
            <AppText style={styles.celebrationEmoji}>{milestone === 'optimum' ? '🥇🌈' : '🥉🎉'}</AppText>
            <AppText variant="title" style={styles.textCenter}>
              {milestone === 'optimum' ? t('week.optimumReached') : t('week.goalReached')}
            </AppText>
            <Button title="OK" onPress={dismissMilestone} />
          </Card>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  textCenter: { textAlign: 'center' },
  tierBadge: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs, borderRadius: Radius.pill },
  row: { flexDirection: 'row', gap: Spacing.lg, flexWrap: 'wrap', justifyContent: 'center' },
  section: { gap: Spacing.sm },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: { paddingHorizontal: Spacing.md, paddingVertical: 6, borderRadius: Radius.pill },
  chipContent: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  tile: {
    width: '31.5%',
    minHeight: 160,
    borderWidth: 2,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.xs,
    gap: 2,
  },
  tileIcon: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  tileLabel: { position: 'absolute', right: Spacing.xs, bottom: Spacing.xs, left: Spacing.xs, height: 32, justifyContent: 'flex-end' },
  tileLabelText: { lineHeight: 16 },
  check: { position: 'absolute', top: 4, right: 8, fontWeight: '800', fontSize: 16 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: Spacing.xl },
  celebration: { alignItems: 'stretch' },
  celebrationEmoji: { fontSize: 64, textAlign: 'center' },
});
