import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/Card';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Shadows, Spacing } from '../../src/theme/tokens';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const {
    user,
    properties,
    activeProperty,
    setActivePropertyId,
    healthReports,
    requests,
  } = useApp();
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const latestReport =
    healthReports.find((r) => r.id === activeProperty.latestInspectionId) ??
    healthReports.find((r) => r.propertyId === activeProperty.id) ??
    healthReports[0];

  const pendingApprovals = requests.filter((r) => r.status === 'Awaiting Approval');
  const firstName = user.name.split(' ')[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Greeting & Property Switcher */}
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Welcome back, {firstName}</Text>
            <Pressable
              onPress={() => setSwitcherOpen(true)}
              style={({ pressed }) => [styles.switcherPill, pressed && { opacity: 0.75 }]}
            >
              <Ionicons name="location-sharp" size={14} color={Colors.gold500} />
              <Text style={styles.switcherText} numberOfLines={1}>
                {activeProperty.name}
              </Text>
              <Ionicons name="chevron-down" size={14} color={Colors.navy700} />
            </Pressable>
          </View>

          <Pressable
            onPress={() => router.push('/settings')}
            style={styles.avatarBtn}
          >
            <Text style={styles.avatarInitials}>
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </Text>
          </Pressable>
        </View>

        {/* Prominent Hero Property Photo */}
        <Pressable
          onPress={() => router.push(`/property/${activeProperty.id}`)}
          style={[styles.heroCard, Shadows.elevated]}
        >
          <Image source={activeProperty.image} style={styles.heroImage} resizeMode="cover" />
          <LinearGradient
            colors={['rgba(10,21,38,0.08)', 'rgba(10,21,38,0.82)']}
            style={styles.heroGradient}
          >
            <View style={styles.heroTopBadges}>
              <StatusBadge label={activeProperty.status} tone="gold" />
              <View style={styles.telemetryPill}>
                <Ionicons name="shield-checkmark" size={12} color={Colors.warmWhite} />
                <Text style={styles.telemetryText}>
                  {activeProperty.alarmArmed ? 'Armed' : 'Disarmed'} • {activeProperty.temperatureF}°F
                </Text>
              </View>
            </View>

            <View>
              <Text style={styles.heroName}>{activeProperty.name}</Text>
              <View style={styles.heroSubRow}>
                <Text style={styles.heroLocation}>{activeProperty.cityState}</Text>
                <View style={styles.heroDetailLink}>
                  <Text style={styles.heroDetailLinkText}>Property Details</Text>
                  <Ionicons name="arrow-forward" size={13} color={Colors.gold400} />
                </View>
              </View>
            </View>
          </LinearGradient>
        </Pressable>

        {/* Pending Approval Alert */}
        {pendingApprovals.length > 0 && (
          <Pressable
            onPress={() => router.push(`/request/${pendingApprovals[0].id}`)}
            style={styles.alertBanner}
          >
            <View style={styles.alertIconWrap}>
              <Ionicons name="alert-circle" size={20} color={Colors.warningText} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.alertTitle}>
                {pendingApprovals.length} Repair {pendingApprovals.length === 1 ? 'Approval' : 'Approvals'} Needed
              </Text>
              <Text style={styles.alertSub} numberOfLines={1}>
                {pendingApprovals[0].title} • ${pendingApprovals[0].estimatedCost}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.warningText} />
          </Pressable>
        )}

        {/* Next Scheduled Visit */}
        <Card style={styles.sectionCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardTitleWrap}>
              <View style={styles.iconCircleNavy}>
                <Ionicons name="calendar-outline" size={16} color={Colors.gold400} />
              </View>
              <Text style={styles.cardTitle}>Next Scheduled Visit</Text>
            </View>
            <StatusBadge label={activeProperty.nextVisit.date} tone="navy" />
          </View>
          <Text style={styles.visitPurpose}>{activeProperty.nextVisit.purpose}</Text>
          <View style={styles.visitMetaRow}>
            <Text style={styles.visitMeta}>
              <Ionicons name="time-outline" size={13} color={Colors.textMuted} />{' '}
              {activeProperty.nextVisit.window}
            </Text>
            <Text style={styles.visitMeta}>
              <Ionicons name="person-outline" size={13} color={Colors.textMuted} />{' '}
              {activeProperty.nextVisit.visitor}
            </Text>
          </View>
        </Card>

        {/* Latest Inspection */}
        {latestReport && (
          <Pressable onPress={() => router.push(`/report/${latestReport.id}`)}>
            <Card style={styles.sectionCard}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.cardTitleWrap}>
                  <View style={styles.iconCircleGold}>
                    <Ionicons name="clipboard-outline" size={16} color={Colors.gold600} />
                  </View>
                  <Text style={styles.cardTitle}>Latest Inspection</Text>
                </View>
                <View style={styles.scoreBadge}>
                  <Text style={styles.scoreText}>{latestReport.overallScore}/100</Text>
                </View>
              </View>
              <Text style={styles.reportTitle}>{latestReport.title}</Text>
              <Text style={styles.reportSummary} numberOfLines={2}>
                {latestReport.summary}
              </Text>
              <View style={styles.reportFooter}>
                <Text style={styles.reportDate}>
                  {latestReport.date} • {latestReport.inspector}
                </Text>
                <Text style={styles.viewLink}>View Full Report →</Text>
              </View>
            </Card>
          </Pressable>
        )}

        {/* Quick Actions */}
        <Text style={styles.sectionHeading}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          <Pressable
            onPress={() => router.push('/request/new')}
            style={({ pressed }) => [styles.quickItem, Shadows.card, pressed && { opacity: 0.85 }]}
          >
            <View style={[styles.quickIcon, { backgroundColor: Colors.navy800 }]}>
              <Ionicons name="hammer-outline" size={20} color={Colors.gold400} />
            </View>
            <Text style={styles.quickLabel}>Request Maintenance</Text>
            <Text style={styles.quickHint}>Submit & attach photos</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/(tabs)/reports')}
            style={({ pressed }) => [styles.quickItem, Shadows.card, pressed && { opacity: 0.85 }]}
          >
            <View style={[styles.quickIcon, { backgroundColor: Colors.gold100 }]}>
              <Ionicons name="shield-checkmark-outline" size={20} color={Colors.gold600} />
            </View>
            <Text style={styles.quickLabel}>Health Reports</Text>
            <Text style={styles.quickHint}>Seasonal readiness</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/trusted-pros')}
            style={({ pressed }) => [styles.quickItem, Shadows.card, pressed && { opacity: 0.85 }]}
          >
            <View style={[styles.quickIcon, { backgroundColor: Colors.navy100 }]}>
              <Ionicons name="people-outline" size={20} color={Colors.navy800} />
            </View>
            <Text style={styles.quickLabel}>Trusted Pros</Text>
            <Text style={styles.quickHint}>Your preferred roster</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/permissions')}
            style={({ pressed }) => [styles.quickItem, Shadows.card, pressed && { opacity: 0.85 }]}
          >
            <View style={[styles.quickIcon, { backgroundColor: Colors.successBg }]}>
              <Ionicons name="key-outline" size={20} color={Colors.successText} />
            </View>
            <Text style={styles.quickLabel}>Permission Center</Text>
            <Text style={styles.quickHint}>Limits & manager access</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Property Switcher Modal */}
      <Modal visible={switcherOpen} transparent animationType="fade" onRequestClose={() => setSwitcherOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setSwitcherOpen(false)}>
          <View style={[styles.modalSheet, Shadows.elevated]}>
            <Text style={styles.modalTitle}>Select Residence</Text>
            {properties.map((prop) => {
              const selected = prop.id === activeProperty.id;
              return (
                <Pressable
                  key={prop.id}
                  onPress={() => {
                    setActivePropertyId(prop.id);
                    setSwitcherOpen(false);
                  }}
                  style={[styles.modalRow, selected && styles.modalRowSelected]}
                >
                  <Image source={prop.image} style={styles.modalThumb} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.modalPropName}>{prop.name}</Text>
                    <Text style={styles.modalPropCity}>{prop.cityState}</Text>
                  </View>
                  {selected && <Ionicons name="checkmark-circle" size={22} color={Colors.gold500} />}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.warmWhite,
  },
  scroll: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  switcherPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    gap: 6,
  },
  switcherText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.navy800,
    maxWidth: 210,
  },
  avatarBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.navy800,
    borderWidth: 1.5,
    borderColor: Colors.gold500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: Colors.warmWhite,
    fontSize: 14,
    fontWeight: '700',
  },
  heroCard: {
    height: 248,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    backgroundColor: Colors.navy800,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
    padding: Spacing.lg,
    justifyContent: 'space-between',
  },
  heroTopBadges: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  telemetryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15, 30, 54, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  telemetryText: {
    color: Colors.warmWhite,
    fontSize: 11,
    fontWeight: '600',
  },
  heroName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.warmWhite,
    letterSpacing: -0.3,
  },
  heroSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  heroLocation: {
    fontSize: 13,
    color: Colors.navy100,
    fontWeight: '500',
  },
  heroDetailLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroDetailLinkText: {
    fontSize: 13,
    color: Colors.gold400,
    fontWeight: '600',
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: '#F2DAB0',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  alertIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FBE6C2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.warningText,
  },
  alertSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  sectionCard: {
    marginBottom: Spacing.lg,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  cardTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconCircleNavy: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.navy800,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleGold: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.gold100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.navy800,
  },
  visitPurpose: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  visitMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  visitMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  scoreBadge: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.successText,
  },
  reportTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  reportSummary: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  reportDate: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  viewLink: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gold600,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navy800,
    marginBottom: Spacing.md,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickItem: {
    width: '47.8%',
    backgroundColor: Colors.cardWhite,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  quickLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.navy800,
  },
  quickHint: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 21, 38, 0.5)',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  modalSheet: {
    backgroundColor: Colors.warmWhite,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navy800,
    marginBottom: Spacing.md,
  },
  modalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  modalRowSelected: {
    borderColor: Colors.gold500,
    backgroundColor: Colors.gold100,
  },
  modalThumb: {
    width: 52,
    height: 52,
    borderRadius: Radius.sm,
  },
  modalPropName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.navy800,
  },
  modalPropCity: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
