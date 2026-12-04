import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/Card';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Spacing } from '../../src/theme/tokens';

export default function ConciergeHubScreen() {
  const router = useRouter();
  const { contractors, permissions, user } = useApp();
  const trustedCount = contractors.filter((c) => c.isTrusted).length;

  const menuItems = [
    {
      title: 'Trusted Professionals',
      subtitle: 'Your preferred plumbers, HVAC, electricians, roofers & cleaners',
      badge: `${trustedCount} Preferred`,
      icon: 'people-outline' as const,
      route: '/trusted-pros' as const,
      accentBg: Colors.navy800,
      accentColor: Colors.gold400,
    },
    {
      title: 'Permission Center',
      subtitle: 'Property-manager access, repair approval limits & notifications',
      badge: `$${permissions.approvalLimitUsd} Limit`,
      icon: 'key-outline' as const,
      route: '/permissions' as const,
      accentBg: Colors.gold100,
      accentColor: Colors.gold600,
    },
    {
      title: 'Contractor Directory',
      subtitle: 'Browse vetted local service providers & add to your roster',
      badge: `${contractors.length} Local Pros`,
      icon: 'search-outline' as const,
      route: '/directory' as const,
      accentBg: Colors.navy100,
      accentColor: Colors.navy800,
    },
    {
      title: 'Profile & Settings',
      subtitle: 'Account details, security preferences & membership',
      badge: user.membershipTier,
      icon: 'settings-outline' as const,
      route: '/settings' as const,
      accentBg: Colors.warmSand,
      accentColor: Colors.navy800,
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Concierge & Controls" subtitle="Contractors, permissions & account" />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.summaryBanner}>
          <Text style={styles.bannerEyebrow}>HOMEOWNER CONTROL</Text>
          <Text style={styles.bannerTitle}>
            Repairs over ${permissions.approvalLimitUsd} require your approval
          </Text>
          <Text style={styles.bannerSub}>
            {permissions.requireTrustedProsOnly
              ? 'Locked to your Trusted Professionals roster'
              : 'Open to vetted directory contractors'}
          </Text>
        </Card>

        {menuItems.map((item) => (
          <Pressable key={item.title} onPress={() => router.push(item.route)}>
            <Card style={styles.menuCard}>
              <View style={styles.row}>
                <View style={[styles.iconBox, { backgroundColor: item.accentBg }]}>
                  <Ionicons name={item.icon} size={22} color={item.accentColor} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <StatusBadge label={item.badge} tone="gold" />
                  </View>
                  <Text style={styles.menuSub}>{item.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
              </View>
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  summaryBanner: {
    backgroundColor: Colors.navy800,
    marginBottom: Spacing.lg,
  },
  bannerEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.gold400,
    letterSpacing: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.warmWhite,
    marginTop: 6,
  },
  bannerSub: {
    fontSize: 13,
    color: Colors.navy100,
    marginTop: 4,
  },
  menuCard: {
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navy800,
    flexShrink: 1,
  },
  menuSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 3,
    lineHeight: 18,
  },
});
