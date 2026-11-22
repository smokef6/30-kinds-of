import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText, Button, Card, Input, Screen } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import * as api from '@/lib/api';
import { useI18n } from '@/lib/i18n';

export default function GroupsScreen() {
  const theme = useTheme();
  const { t } = useI18n();
  const [groups, setGroups] = useState<api.GroupSummary[] | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'create' | 'join' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    api
      .fetchMyGroups()
      .then(setGroups)
      .catch((e: Error) => setError(e.message));
  }, []);

  useFocusEffect(load);

  const run = async (kind: 'create' | 'join') => {
    setBusy(kind);
    setError(null);
    try {
      const group = kind === 'create' ? await api.createGroup(name) : await api.joinGroup(code);
      setName('');
      setCode('');
      router.push({ pathname: '/group/[id]', params: { id: group.id } });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      setError(message.includes('invalid invite code') ? t('groups.invalidCode') : message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <Screen>
      <AppText variant="title">{t('groups.title')}</AppText>

      {groups === null && !error && <ActivityIndicator color={theme.primary} />}
      {groups?.length === 0 && <AppText variant="caption">{t('groups.empty')}</AppText>}

      {groups?.map((group) => (
        <Pressable key={group.id} onPress={() => router.push({ pathname: '/group/[id]', params: { id: group.id } })}>
          {({ pressed }) => (
            <Card style={[styles.groupCard, { opacity: pressed ? 0.7 : 1 }]}>
              <AppText style={styles.trophy}>{group.my_rank === 1 && (group.leader_count ?? 0) > 0 ? '👑' : '🏆'}</AppText>
              <View style={styles.flex}>
                <AppText variant="heading">{group.name}</AppText>
                <AppText variant="caption">
                  {t('groups.members', { n: group.member_count })}
                  {group.my_rank ? ` · ${t('groups.yourRank', { rank: group.my_rank })}` : ''}
                </AppText>
              </View>
              <AppText variant="heading" color={theme.textSecondary}>
                ›
              </AppText>
            </Card>
          )}
        </Pressable>
      ))}

      {error && <AppText color={theme.danger}>{error}</AppText>}

      <Card>
        <AppText variant="heading">➕ {t('groups.create')}</AppText>
        <Input value={name} onChangeText={setName} placeholder={t('groups.namePlaceholder')} maxLength={40} />
        <Button title={t('groups.create')} onPress={() => run('create')} disabled={!name.trim()} loading={busy === 'create'} />
      </Card>

      <Card>
        <AppText variant="heading">🔑 {t('groups.join')}</AppText>
        <Input
          value={code}
          onChangeText={(text) => setCode(text.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
          placeholder={t('groups.codePlaceholder')}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={6}
          style={styles.code}
        />
        <Button
          title={t('groups.join')}
          variant="secondary"
          onPress={() => run('join')}
          disabled={code.length !== 6}
          loading={busy === 'join'}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  groupCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  trophy: { fontSize: 30 },
  code: { letterSpacing: 6, fontSize: 22, fontWeight: '700', textAlign: 'center' },
});
