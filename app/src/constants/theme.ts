export const Colors = {
  light: {
    text: '#1B2A1F',
    textSecondary: '#5E6B61',
    background: '#F6F8F3',
    card: '#FFFFFF',
    border: '#E2E8DD',
    primary: '#2E9D4F',
    primarySoft: '#DDF3E2',
    fruit: '#E8613C',
    fruitSoft: '#FDE5DD',
    vegetable: '#3E9B3A',
    vegetableSoft: '#E1F2DF',
    bronze: '#C8823A',
    gold: '#E2B007',
    track: '#E7ECE3',
    danger: '#C93C3C',
    onPrimary: '#FFFFFF',
  },
  dark: {
    text: '#EEF3EC',
    textSecondary: '#A3B0A6',
    background: '#0F1511',
    card: '#19211B',
    border: '#2A352C',
    primary: '#4CC46D',
    primarySoft: '#1F3A26',
    fruit: '#FF8A65',
    fruitSoft: '#3D2620',
    vegetable: '#6CCB66',
    vegetableSoft: '#223621',
    bronze: '#D9964F',
    gold: '#F2C94C',
    track: '#2A352C',
    danger: '#FF6B6B',
    onPrimary: '#0F1511',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
} as const;
