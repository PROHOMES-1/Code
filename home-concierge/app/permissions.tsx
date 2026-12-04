import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../src/components/Card';
import { ScreenHeader } from '../src/components/ScreenHeader';
import { StatusBadge } from '../src/components/StatusBadge';
import { useApp } from '../src/context/AppContext';
import { Colors, Radius, Spacing } from '../src/theme/tokens';
import { ManagerAccessLevel } from '../src/types';

const ACCESS_LEVELS: { level: ManagerAccessLevel; desc: string }[] = [
  { level: 'View & Coordinate', desc: 'Can schedule inspections & request quotes; all repairs require approval.' },
  { level: 'Minor Repairs Only', desc: 'Can dispatch trusted pros up to your spending limit.' },
  { level: 'Full Emergency Access', desc: 'Can authorize urgent mitigation if you are unreachable.' },
];

const LIMIT_OPTIONS = [0, 250, 500, 1000, 2500];

export default function PermissionCenterScreen() {
  const { permissions, updatePermissions } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Permission Center"
        subtitle="Manager access, limits & notifications"
        showBack
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Property Manager Access */}
        <Card style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.sectionTitle}>Property Manager Access</Text>
              <Text style={styles.sub}>{permissions.managerName}</Text>
            </View>
            <StatusBadge label={permissions.accessLevel} tone="gold" />
          </View>

          <View style={{ marginTop: Spacing.md, gap: Spacing.sm }}>
            {ACCESS_LEVELS.map((item) => {
              const selected = permissions.accessLevel === item.level;
              return (
                <Pressable
                  key={item.level}
                  onPress={() => updatePermissions({ accessLevel: item.level })}
                  style={[styles.optionBox, selected && styles.optionBoxActive]}
                >
                  <Text style={styles.optionTitle}>{item.level}</Text>
                  <Text style={styles.optionDesc}>{item.desc}</Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        {/* Repair Approval Limit */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Repair Approval Limit</Text>
          <Text style={styles.sub}>
            Any maintenance estimate above{' '}
            <Text style={{ fontWeight: '700', color: Colors.navy800 }}>
              ${permissions.approvalLimitUsd}
            </Text>{' '}
            pauses for your explicit approval.
          </Text>

          <View style={styles.limitRow}>
            {LIMIT_OPTIONS.map((amt) => {
              const active = permissions.approvalLimitUsd === amt;
              return (
                <Pressable
                  key={amt}
                  onPress={() => updatePermissions({ approvalLimitUsd: amt })}
                  style={[styles.limitChip, active && styles.limitChipActive]}
                >
                  <Text style={[styles.limitText, active && styles.limitTextActive]}>
                    {amt === 0 ? '$0' : `$${amt}`}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        {/* Contractor & Smart Access Controls */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Contractor & Property Controls</Text>

          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Trusted Professionals Only</Text>
              <Text style={styles.switchSub}>Require manager to dispatch only your preferred pros</Text>
            </View>
            <Switch
              value={permissions.requireTrustedProsOnly}
              onValueChange={(v) => updatePermissions({ requireTrustedProsOnly: v })}
              trackColor={{ false: Colors.borderWarm, true: Colors.navy800 }}
              thumbColor={Colors.warmWhite}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Temporary Smart-Lock Codes</Text>
              <Text style={styles.switchSub}>Allow manager to issue time-boxed entry PINs</Text>
            </View>
            <Switch
              value={permissions.allowSmartLockAccess}
              onValueChange={(v) => updatePermissions({ allowSmartLockAccess: v })}
              trackColor={{ false: Colors.borderWarm, true: Colors.navy800 }}
              thumbColor={Colors.warmWhite}
            />
          </View>

          <View style={[styles.switchRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Exterior Camera Access</Text>
              <Text style={styles.switchSub}>Share driveway & perimeter feeds during storms</Text>
            </View>
            <Switch
              value={permissions.allowCameraAccess}
              onValueChange={(v) => updatePermissions({ allowCameraAccess: v })}
              trackColor={{ false: Colors.borderWarm, true: Colors.navy800 }}
              thumbColor={Colors.warmWhite}
            />
          </View>
        </Card>

        {/* Notification Preferences */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Notification Preferences</Text>

          {[
            { key: 'notifyApprovalRequests' as const, label: 'Repair Approval Requests', sub: 'Instant alert when a quote exceeds your limit' },
            { key: 'notifyUrgentAlerts' as const, label: 'Urgent Sensor & Weather Alerts', sub: 'Freeze, leak, or alarm triggers' },
            { key: 'notifyInspectionReports' as const, label: 'Health Inspection Reports', sub: 'Notify when new photos & scores publish' },
            { key: 'notifyVisitReminders' as const, label: 'Scheduled Visit Reminders', sub: '24-hour notice before manager or pro arrival' },
            { key: 'notifyWeeklyDigest' as const, label: 'Weekly Portfolio Digest', sub: 'Sunday summary across all residences' },
          ].map((item, idx, arr) => (
            <View
              key={item.key}
              style={[styles.switchRow, idx === arr.length - 1 && { borderBottomWidth: 0 }]}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.switchTitle}>{item.label}</Text>
                <Text style={styles.switchSub}>{item.sub}</Text>
              </View>
              <Switch
                value={permissions[item.key]}
                onValueChange={(v) => updatePermissions({ [item.key]: v })}
                trackColor={{ false: Colors.borderWarm, true: Colors.gold500 }}
                thumbColor={Colors.warmWhite}
              />
            </View>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  card: { marginBottom: Spacing.lg },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy800 },
  sub: { fontSize: 13, color: Colors.textSecondary, marginTop: 4, lineHeight: 19 },
  optionBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    backgroundColor: Colors.warmWhite,
  },
  optionBoxActive: {
    borderColor: Colors.gold500,
    backgroundColor: Colors.gold100,
  },
  optionTitle: { fontSize: 14, fontWeight: '700', color: Colors.navy800 },
  optionDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  limitRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginTop: Spacing.md },
  limitChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 9,
    borderRadius: Radius.md,
    backgroundColor: Colors.warmSand,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
  },
  limitChipActive: { backgroundColor: Colors.navy800, borderColor: Colors.navy800 },
  limitText: { fontSize: 13, fontWeight: '700', color: Colors.navy800 },
  limitTextActive: { color: Colors.warmWhite },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  switchTitle: { fontSize: 14, fontWeight: '600', color: Colors.navy800 },
  switchSub: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
});
