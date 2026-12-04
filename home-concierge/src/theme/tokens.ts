export const Colors = {
  // Core Brand Palette: Refined Navy, Warm White, Muted Gold
  navy900: '#0A1526',
  navy800: '#0F1E36',
  navy700: '#1B2E4B',
  navy600: '#273E63',
  navy100: '#E8EDF4',

  warmWhite: '#FAF8F5',
  cardWhite: '#FFFFFF',
  warmSand: '#F2EFE9',
  borderWarm: '#E6E0D6',
  borderSubtle: '#EFECE6',

  gold600: '#9E7B3E',
  gold500: '#B89352',
  gold400: '#D4B475',
  gold100: '#F6EEDB',

  // Typography
  textPrimary: '#111C2D',
  textSecondary: '#4E5B6E',
  textMuted: '#7B8696',
  textInverse: '#FAF8F5',

  // Semantic Status
  successText: '#235B45',
  successBg: '#E7F3ED',
  warningText: '#9A6216',
  warningBg: '#FDF3E1',
  dangerText: '#9C332B',
  dangerBg: '#FBECEB',
  infoText: '#1F497D',
  infoBg: '#EAF1FA',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#0F1E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  elevated: {
    shadowColor: '#0F1E36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
} as const;
