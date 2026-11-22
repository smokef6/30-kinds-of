import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppText, Button, Centered, Input } from '@/components/ui';
import { AppProvider, useApp } from '@/context/app-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { configureNotificationHandler, refreshReminders } from '@/lib/notifications';
import { isSupabaseConfigured } from '@/lib/supabase';

configureNotificationHandler();

export default function RootLayout() {
  const scheme = useColorScheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <SafeAreaProvider>
      <I18nProvider>
        <ThemeProvider value={base}>
          <StatusBar style="auto" />
          {isSupabaseConfigured ? (
            <AppProvider>
              <Gate />
            </AppProvider>
          ) : (
            <NotConfigured />
          )}
        </ThemeProvider>
      </I18nProvider>
    </SafeAreaProvider>
  );
}

function NotConfigured() {
  const { t } = useI18n();
  return (
    <Centered>
      <AppText variant="title">⚙️</AppText>
      <AppText variant="heading">{t('setup.title')}</AppText>
      <AppText style={styles.centerText}>{t('setup.body')}</AppText>
    </Centered>
  );
}

function Gate() {
  const { status, error, profile, reload } = useApp();
  const { t, locale } = useI18n();
  const theme = useTheme();

  useEffect(() => {
    refreshReminders(locale);
  }, [locale]);

  if (status === 'loading' && !profile) {
    return (
      <Centered>
        <ActivityIndicator color={theme.primary} size="large" />
      </Centered>
    );
  }
  if (status === 'error' && !profile) {
    return (
      <Centered>
        <AppText variant="heading">{t('common.error')}</AppText>
        <AppText style={styles.centerText}>{error}</AppText>
        <Button title={t('common.retry')} onPress={reload} />
      </Centered>
    );
  }
  if (!profile) return <Onboarding />;

  return (
    <Stack screenOptions={{ headerTintColor: theme.primary, contentStyle: { backgroundColor: theme.background } }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="group/[id]" options={{ title: '' }} />
    </Stack>
  );
}

function Onboarding() {
  const { saveName } = useApp();
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setSaving(true);
    setError(null);
    try {
      await saveName(name);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Centered>
        <AppText variant="big">🥕🍓🥦</AppText>
        <AppText variant="title" style={styles.centerText}>
          {t('onboarding.title')}
        </AppText>
        <AppText style={styles.centerText}>{t('onboarding.body')}</AppText>
        <AppText variant="heading">{t('onboarding.nameLabel')}</AppText>
        <Input
          value={name}
          onChangeText={setName}
          placeholder={t('onboarding.namePlaceholder')}
          maxLength={30}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => name.trim() && submit()}
          style={styles.fullWidth}
        />
        {error && <AppText color="red">{error}</AppText>}
        <Button title={t('onboarding.start')} onPress={submit} disabled={!name.trim()} loading={saving} style={styles.fullWidth} />
      </Centered>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centerText: { textAlign: 'center' },
  fullWidth: { alignSelf: 'stretch' },
});
