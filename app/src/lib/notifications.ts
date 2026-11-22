import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import { translate, type Locale } from './i18n';
import { storage } from './storage';

const STORAGE_KEY = 'reminders';
const CHANNEL_ID = 'reminders';

// expo-notifications weekdays: 1 = Sunday … 7 = Saturday (device local time).
const REMINDERS = [
  { weekday: 4, hour: 19, minute: 0, title: 'notify.midweekTitle', body: 'notify.midweekBody' },
  { weekday: 1, hour: 17, minute: 0, title: 'notify.sundayTitle', body: 'notify.sundayBody' },
] as const;

export function remindersEnabled(): boolean {
  return storage.get(STORAGE_KEY) === 'on';
}

async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, { name: 'Reminders', importance: AndroidImportance.DEFAULT });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

async function schedule(locale: Locale) {
  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const reminder of REMINDERS) {
    await Notifications.scheduleNotificationAsync({
      content: { title: translate(locale, reminder.title), body: translate(locale, reminder.body) },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday: reminder.weekday,
        hour: reminder.hour,
        minute: reminder.minute,
        channelId: CHANNEL_ID,
      },
    });
  }
}

/** Returns the resulting enabled state (false if permission was denied). */
export async function setRemindersEnabled(enabled: boolean, locale: Locale): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  if (!enabled) {
    storage.set(STORAGE_KEY, 'off');
    await Notifications.cancelAllScheduledNotificationsAsync();
    return false;
  }
  if (!(await ensurePermission())) {
    storage.set(STORAGE_KEY, 'off');
    return false;
  }
  storage.set(STORAGE_KEY, 'on');
  await schedule(locale);
  return true;
}

/** Re-schedules with the current language; called on app start and language change. */
export async function refreshReminders(locale: Locale) {
  if (Platform.OS === 'web' || !remindersEnabled()) return;
  const { granted } = await Notifications.getPermissionsAsync();
  if (granted) await schedule(locale);
}

export function configureNotificationHandler() {
  if (Platform.OS === 'web') return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}
