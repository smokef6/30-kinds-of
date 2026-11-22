import { fireEvent, render, screen } from '@testing-library/react-native';

import WeekScreen from '@/app/(tabs)/index';
import HistoryScreen from '@/app/(tabs)/history';
import SettingsScreen from '@/app/(tabs)/settings';
import { I18nProvider } from '@/lib/i18n';

jest.mock('expo-sqlite/localStorage/install', () => {
  const store = new Map<string, string>();
  (globalThis as any).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
  };
  return {};
});
jest.mock('expo-notifications', () => ({}));
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageCode: 'de' }] }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, SafeAreaProvider: View };
});

const mockToggle = jest.fn();
jest.mock('@/context/app-context', () => {
  const week = '2026-11-16';
  const entries = [
    { user_id: 'u', week_start: week, item_id: 'apple', item_name: null, category: 'fruit', created_at: '' },
    { user_id: 'u', week_start: week, item_id: 'custom:mispel', item_name: 'Mispel X', category: 'fruit', created_at: '' },
  ];
  const counts = [
    { week_start: week, count: 2 },
    { week_start: '2026-11-09', count: 24 },
  ];
  return {
    useApp: () => ({
      weekEntries: entries,
      entries,
      weekCounts: counts,
      currentWeek: week,
      stats: jest.requireActual('@/lib/stats').summarize(counts, week),
      toggleItem: mockToggle,
      milestone: null,
      dismissMilestone: jest.fn(),
      error: null,
      profile: { id: 'u', display_name: 'Anna' },
      saveName: jest.fn(),
    }),
  };
});

const wrap = async (ui: React.ReactElement) => await render(<I18nProvider>{ui}</I18nProvider>);

test('week screen renders and toggles', async () => {
  await wrap(<WeekScreen />);
  expect(screen.getByText('2')).toBeTruthy();
  expect(screen.getAllByTestId('crop-icon-apple')).toHaveLength(2);
  expect(screen.getByText('🍌')).toBeTruthy();
  expect(screen.getByText(/Mispel X/)).toBeTruthy();
  await fireEvent.press(screen.getByText('Banane'));
  expect(mockToggle).toHaveBeenCalledWith({ item_id: 'banana', item_name: null, category: 'fruit' });
  await fireEvent.press(screen.getByText(/Gemüse$/));
  expect(screen.getByText('Pastinake')).toBeTruthy();
  await fireEvent.changeText(screen.getByPlaceholderText(/^Sorte suchen/), 'Drachenkopf');
  await fireEvent.press(screen.getByText(/Drachenkopf/));
  expect(mockToggle).toHaveBeenLastCalledWith({ item_id: 'custom:drachenkopf', item_name: 'Drachenkopf', category: 'vegetable' });
  await fireEvent.changeText(screen.getByPlaceholderText(/^Sorte suchen/), 'Heidelbeeren');
  await fireEvent.press(screen.getByText('Heidelbeere'));
  expect(mockToggle).toHaveBeenLastCalledWith({ item_id: 'blueberry', item_name: null, category: 'fruit' });
  expect(screen.getByPlaceholderText(/^Sorte suchen/).props.value).toBe('');
});

test('history and settings render', async () => {
  await wrap(<HistoryScreen />);
  expect(screen.getByText('Verlauf')).toBeTruthy();
  expect(screen.getByText(/Wochen-Serie/)).toBeTruthy();
  await wrap(<SettingsScreen />);
  expect(screen.getByDisplayValue('Anna')).toBeTruthy();
});
