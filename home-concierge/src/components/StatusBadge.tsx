import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Radius, Spacing } from '../theme/tokens';

type BadgeTone = 'navy' | 'gold' | 'success' | 'warning' | 'danger' | 'neutral';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  style?: ViewStyle;
}

const TONE_MAP: Record<BadgeTone, { bg: string; text: string }> = {
  navy: { bg: Colors.navy800, text: Colors.warmWhite },
  gold: { bg: Colors.gold100, text: Colors.gold600 },
  success: { bg: Colors.successBg, text: Colors.successText },
  warning: { bg: Colors.warningBg, text: Colors.warningText },
  danger: { bg: Colors.dangerBg, text: Colors.dangerText },
  neutral: { bg: Colors.warmSand, text: Colors.textSecondary },
};

export function StatusBadge({ label, tone = 'neutral', style }: StatusBadgeProps) {
  const palette = TONE_MAP[tone];
  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }, style]}>
      <Text style={[styles.text, { color: palette.text }]} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
