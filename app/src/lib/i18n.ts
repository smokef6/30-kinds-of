import { getLocales } from 'expo-localization';
import { createContext, createElement, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { storage } from './storage';

export type Locale = 'de' | 'en';

const de = {
  'tabs.week': 'Meine Woche',
  'tabs.groups': 'Challenges',
  'tabs.history': 'Verlauf',
  'tabs.settings': 'Einstellungen',

  'common.cancel': 'Abbrechen',
  'common.save': 'Speichern',
  'common.error': 'Fehler',
  'common.retry': 'Erneut versuchen',
  'common.loading': 'Lädt …',

  'setup.title': 'Server nicht konfiguriert',
  'setup.body':
    'Lege eine Datei .env.local mit EXPO_PUBLIC_SUPABASE_URL und EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY an (siehe README) und starte die App neu.',

  'onboarding.title': 'Willkommen bei der 30-Sorten-Challenge!',
  'onboarding.body':
    'Sammle jede Woche möglichst viele verschiedene Obst- und Gemüsesorten. 20 Sorten sind das Ziel, 30 das Optimum. Jeden Sonntag um Mitternacht (Berliner Zeit) startet eine neue Runde.',
  'onboarding.nameLabel': 'Wie sollen dich deine Mitspieler sehen?',
  'onboarding.namePlaceholder': 'Spitzname',
  'onboarding.start': 'Los geht’s',

  'week.title': 'Meine Woche',
  'week.endsIn': 'Endet in {d} T {h} Std {m} Min',
  'week.of': 'von {goal}',
  'week.fruit': 'Obst',
  'week.vegetable': 'Gemüse',
  'week.search': 'Sorte suchen …',
  'week.selected': 'Diese Woche gegessen',
  'week.nothingYet': 'Noch nichts eingetragen – tippe unten auf eine Sorte.',
  'week.addCustom': '„{name}“ als eigene Sorte hinzufügen',
  'week.toNext': 'Noch {n} bis {tier}',
  'week.goalReached': 'Ziel erreicht! 🎉',
  'week.optimumReached': 'Optimum erreicht! Weiter so! 🌈',
  'week.streak': '{n} Wochen-Serie',
  'week.noResults': 'Keine Sorte gefunden.',

  'tier.seedling': 'Keimling',
  'tier.sprout': 'Spross',
  'tier.bronze': 'Bronze',
  'tier.gold': 'Gold',
  'tier.diamond': 'Diamant',

  'groups.title': 'Challenges',
  'groups.empty': 'Du bist noch in keiner Challenge. Erstelle eine und lade Freunde mit dem Code ein – oder tritt mit einem Code bei.',
  'groups.create': 'Challenge erstellen',
  'groups.join': 'Mit Code beitreten',
  'groups.namePlaceholder': 'Name der Challenge',
  'groups.codePlaceholder': 'Einladungscode (6 Zeichen)',
  'groups.members': '{n} Mitspieler',
  'groups.yourRank': 'Dein Platz: {rank}',
  'groups.invalidCode': 'Keine Challenge mit diesem Code gefunden.',

  'group.inviteCode': 'Einladungscode',
  'group.copy': 'Kopieren',
  'group.copied': 'Kopiert!',
  'group.share': 'Teilen',
  'group.shareMessage':
    'Mach mit bei meiner Obst- & Gemüse-Challenge „{name}“! Öffne die 30-Sorten-App und tritt mit dem Code {code} bei. 🥕🍓',
  'group.leaderboard': 'Rangliste',
  'group.leave': 'Challenge verlassen',
  'group.leaveConfirm': 'Willst du „{name}“ wirklich verlassen?',
  'group.you': 'du',
  'group.thisWeek': 'Diese Woche',
  'group.finished': 'Beendet',
  'group.winner': 'Sieger der Woche',

  'history.title': 'Verlauf',
  'history.streak': 'Wochen-Serie',
  'history.best': 'Beste Woche',
  'history.goalWeeks': 'Ziel erreicht',
  'history.optimumWeeks': 'Optimum erreicht',
  'history.average': 'Ø pro Woche',
  'history.weeks': 'Wochen',
  'history.empty': 'Noch keine Wochen abgeschlossen.',
  'history.topItems': 'Deine Favoriten',
  'history.running': 'läuft',

  'settings.title': 'Einstellungen',
  'settings.name': 'Spitzname',
  'settings.language': 'Sprache',
  'settings.languageSystem': 'System',
  'settings.reminders': 'Erinnerungen',
  'settings.remindersBody': 'Mittwoch 19:00 Halbzeit-Check und Sonntag 17:00 letzte Chance.',
  'settings.remindersDenied': 'Benachrichtigungen sind in den Systemeinstellungen deaktiviert.',
  'settings.account': 'Konto',
  'settings.accountBody':
    'Dein Konto ist an dieses Gerät gebunden. Wenn du die App löschst, gehen deine Daten verloren.',
  'settings.saved': 'Gespeichert',

  'notify.midweekTitle': 'Halbzeit! 🥦',
  'notify.midweekBody': 'Wie viele Sorten hast du schon? Trag ein, was du gegessen hast.',
  'notify.sundayTitle': 'Letzte Chance! 🍓',
  'notify.sundayBody': 'Heute um Mitternacht endet die Woche. Hol dir noch ein paar Sorten!',
} as const;

export type TranslationKey = keyof typeof de;

const en: Record<TranslationKey, string> = {
  'tabs.week': 'My week',
  'tabs.groups': 'Challenges',
  'tabs.history': 'History',
  'tabs.settings': 'Settings',

  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.error': 'Error',
  'common.retry': 'Retry',
  'common.loading': 'Loading …',

  'setup.title': 'Server not configured',
  'setup.body':
    'Create a .env.local file with EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY (see README) and restart the app.',

  'onboarding.title': 'Welcome to the 30 varieties challenge!',
  'onboarding.body':
    'Collect as many different fruits and vegetables as you can each week. 20 varieties is the goal, 30 the optimum. A new round starts every Sunday at midnight (Berlin time).',
  'onboarding.nameLabel': 'How should other players see you?',
  'onboarding.namePlaceholder': 'Nickname',
  'onboarding.start': 'Let’s go',

  'week.title': 'My week',
  'week.endsIn': 'Ends in {d}d {h}h {m}m',
  'week.of': 'of {goal}',
  'week.fruit': 'Fruit',
  'week.vegetable': 'Vegetables',
  'week.search': 'Search variety …',
  'week.selected': 'Eaten this week',
  'week.nothingYet': 'Nothing logged yet – tap a variety below.',
  'week.addCustom': 'Add “{name}” as custom variety',
  'week.toNext': '{n} more to {tier}',
  'week.goalReached': 'Goal reached! 🎉',
  'week.optimumReached': 'Optimum reached! Keep going! 🌈',
  'week.streak': '{n} week streak',
  'week.noResults': 'No variety found.',

  'tier.seedling': 'Seedling',
  'tier.sprout': 'Sprout',
  'tier.bronze': 'Bronze',
  'tier.gold': 'Gold',
  'tier.diamond': 'Diamond',

  'groups.title': 'Challenges',
  'groups.empty': 'You are not in a challenge yet. Create one and invite friends with the code – or join with a code.',
  'groups.create': 'Create challenge',
  'groups.join': 'Join with code',
  'groups.namePlaceholder': 'Challenge name',
  'groups.codePlaceholder': 'Invite code (6 characters)',
  'groups.members': '{n} players',
  'groups.yourRank': 'Your rank: {rank}',
  'groups.invalidCode': 'No challenge found for this code.',

  'group.inviteCode': 'Invite code',
  'group.copy': 'Copy',
  'group.copied': 'Copied!',
  'group.share': 'Share',
  'group.shareMessage':
    'Join my fruit & veg challenge “{name}”! Open the 30 varieties app and join with code {code}. 🥕🍓',
  'group.leaderboard': 'Leaderboard',
  'group.leave': 'Leave challenge',
  'group.leaveConfirm': 'Do you really want to leave “{name}”?',
  'group.you': 'you',
  'group.thisWeek': 'This week',
  'group.finished': 'Finished',
  'group.winner': 'Winner of the week',

  'history.title': 'History',
  'history.streak': 'Week streak',
  'history.best': 'Best week',
  'history.goalWeeks': 'Goal reached',
  'history.optimumWeeks': 'Optimum reached',
  'history.average': 'Avg per week',
  'history.weeks': 'Weeks',
  'history.empty': 'No finished weeks yet.',
  'history.topItems': 'Your favourites',
  'history.running': 'running',

  'settings.title': 'Settings',
  'settings.name': 'Nickname',
  'settings.language': 'Language',
  'settings.languageSystem': 'System',
  'settings.reminders': 'Reminders',
  'settings.remindersBody': 'Wednesday 7 pm half-time check and Sunday 5 pm last call.',
  'settings.remindersDenied': 'Notifications are disabled in the system settings.',
  'settings.account': 'Account',
  'settings.accountBody': 'Your account is bound to this device. If you delete the app, your data is lost.',
  'settings.saved': 'Saved',

  'notify.midweekTitle': 'Half-time! 🥦',
  'notify.midweekBody': 'How many varieties do you have? Log what you have eaten.',
  'notify.sundayTitle': 'Last call! 🍓',
  'notify.sundayBody': 'The week ends tonight at midnight. Grab a few more varieties!',
};

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { de, en };

export function translate(locale: Locale, key: TranslationKey, params?: Record<string, string | number>): string {
  let text = dictionaries[locale][key];
  if (params) {
    for (const [name, value] of Object.entries(params)) text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

export type LocalePreference = Locale | 'system';

const STORAGE_KEY = 'locale';

function systemLocale(): Locale {
  return getLocales()[0]?.languageCode === 'de' ? 'de' : 'en';
}

type I18nValue = {
  locale: Locale;
  preference: LocalePreference;
  setPreference: (pref: LocalePreference) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<LocalePreference>(
    () => (storage.get(STORAGE_KEY) as Locale | null) ?? 'system',
  );
  const locale = preference === 'system' ? systemLocale() : preference;

  const setPreference = useCallback((pref: LocalePreference) => {
    storage.set(STORAGE_KEY, pref === 'system' ? null : pref);
    setPreferenceState(pref);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({ locale, preference, setPreference, t: (key, params) => translate(locale, key, params) }),
    [locale, preference, setPreference],
  );
  return createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
}
