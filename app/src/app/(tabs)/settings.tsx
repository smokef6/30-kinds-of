import { useState } from 'react';
import { Platform, StyleSheet, Switch, View } from 'react-native';

import { AppText, Button, Card, Input, Screen, Segmented } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useTheme } from '@/hooks/use-theme';
import { useI18n, type LocalePreference } from '@/lib/i18n';
import { remindersEnabled, setRemindersEnabled } from '@/lib/notifications';

export default function SettingsScreen() {
  const theme = useTheme();
  const { t, locale, preference, setPreference } = useI18n();
  const { profile, saveName } = useApp();
  const [name, setName] = useState(profile?.display_name ?? '');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reminders, setReminders] = useState(remindersEnabled);
  const [remindersDenied, setRemindersDenied] = useState(false);

  const submitName = async () => {
    setError(null);
    try {
      await saveName(name);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const toggleReminders = async (enabled: boolean) => {
    const result = await setRemindersEnabled(enabled, locale);
    setReminders(result);
    setRemindersDenied(enabled && !result);
  };

  return (
    <Screen>
      <AppText variant="title">{t('settings.title')}</AppText>

      <Card>
        <AppText variant="heading">{t('settings.name')}</AppText>
        <Input value={name} onChangeText={setName} maxLength={30} />
        {error && <AppText color={theme.danger}>{error}</AppText>}
        <Button
          title={saved ? `✓ ${t('settings.saved')}` : t('common.save')}
          onPress={submitName}
          disabled={!name.trim() || name.trim() === profile?.display_name}
        />
      </Card>

      <Card>
        <AppText variant="heading">{t('settings.language')}</AppText>
        <Segmented<LocalePreference>
          value={preference}
          onChange={setPreference}
          options={[
            { value: 'system', label: t('settings.languageSystem') },
            { value: 'de', label: 'Deutsch' },
            { value: 'en', label: 'English' },
          ]}
        />
      </Card>

      {Platform.OS !== 'web' && (
        <Card>
          <View style={styles.row}>
            <AppText variant="heading" style={styles.flex}>
              🔔 {t('settings.reminders')}
            </AppText>
            <Switch value={reminders} onValueChange={toggleReminders} trackColor={{ true: theme.primary }} />
          </View>
          <AppText variant="caption">{t('settings.remindersBody')}</AppText>
          {remindersDenied && <AppText color={theme.danger}>{t('settings.remindersDenied')}</AppText>}
        </Card>
      )}

      <Card>
        <AppText variant="heading">{t('settings.account')}</AppText>
        <AppText variant="caption">{t('settings.accountBody')}</AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
});
