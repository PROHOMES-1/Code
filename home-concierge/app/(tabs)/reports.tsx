import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/Card';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Spacing } from '../../src/theme/tokens';

export default function ReportsScreen() {
  const router = useRouter();
  const { properties, healthReports, readinessItems, toggleReadinessItem } = useApp();
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');

  const filteredReports =
    selectedPropertyId === 'all'
      ? healthReports
      : healthReports.filter((r) => r.propertyId === selectedPropertyId);

  const filteredReadiness =
    selectedPropertyId === 'all'
      ? readinessItems
      : readinessItems.filter((item) => item.propertyId === selectedPropertyId);

  const completedCount = filteredReadiness.filter((i) => i.completed).length;
  const readinessPct =
    filteredReadiness.length > 0 ? Math.round((completedCount / filteredReadiness.length) * 100) : 100;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Home Health Reports" subtitle="Inspections & seasonal readiness" />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Property Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          <Pressable
            onPress={() => setSelectedPropertyId('all')}
            style={[styles.chip, selectedPropertyId === 'all' && styles.chipActive]}
          >
            <Text style={[styles.chipText, selectedPropertyId === 'all' && styles.chipTextActive]}>
              All Residences
            </Text>
          </Pressable>
          {properties.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => setSelectedPropertyId(p.id)}
              style={[styles.chip, selectedPropertyId === p.id && styles.chipActive]}
            >
              <Text style={[styles.chipText, selectedPropertyId === p.id && styles.chipTextActive]}>
                {p.nickname}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Seasonal Readiness Card */}
        <Card style={styles.sectionCard}>
          <View style={styles.readinessHeader}>
            <View>
              <Text style={styles.sectionTitle}>Seasonal Readiness</Text>
              <Text style={styles.readinessSub}>
                {completedCount} of {filteredReadiness.length} tasks verified
              </Text>
            </View>
            <StatusBadge
              label={`${readinessPct}% Ready`}
              tone={readinessPct === 100 ? 'success' : 'gold'}
            />
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${readinessPct}%` }]} />
          </View>

          {filteredReadiness.map((item) => {
            const prop = properties.find((p) => p.id === item.propertyId);
            return (
              <Pressable
                key={item.id}
                onPress={() => toggleReadinessItem(item.id)}
                style={styles.checkRow}
              >
                <Ionicons
                  name={item.completed ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={item.completed ? Colors.successText : Colors.navy700}
                />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.checkLabel, item.completed && styles.checkDone]}>
                    {item.label}
                  </Text>
                  <Text style={styles.checkMeta}>
                    {prop?.nickname} • {item.season} • Due {item.dueDate}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </Card>

        {/* Inspection History */}
        <Text style={styles.listHeading}>Inspection History</Text>
        {filteredReports.map((report) => {
          const prop = properties.find((p) => p.id === report.propertyId);
          return (
            <Pressable key={report.id} onPress={() => router.push(`/report/${report.id}`)}>
              <Card style={styles.reportCard}>
                <View style={styles.reportTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reportProp}>{prop?.name}</Text>
                    <Text style={styles.reportTitle}>{report.title}</Text>
                  </View>
                  <View style={styles.scorePill}>
                    <Text style={styles.scoreNum}>{report.overallScore}</Text>
                    <Text style={styles.scoreDenom}>/100</Text>
                  </View>
                </View>

                <Text style={styles.reportSummary} numberOfLines={2}>
                  {report.summary}
                </Text>

                {report.photos.length > 0 && (
                  <View style={styles.photoRow}>
                    {report.photos.map((photo, idx) => (
                      <Image key={idx} source={photo} style={styles.thumb} />
                    ))}
                  </View>
                )}

                <View style={styles.reportFooter}>
                  <Text style={styles.metaText}>
                    {report.date} • {report.inspector}
                  </Text>
                  <Text style={styles.linkText}>Open Report →</Text>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  chipsRow: { marginBottom: Spacing.lg, flexGrow: 0 },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    marginRight: Spacing.sm,
  },
  chipActive: {
    backgroundColor: Colors.navy800,
    borderColor: Colors.navy800,
  },
  chipText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  chipTextActive: { color: Colors.warmWhite },
  sectionCard: { marginBottom: Spacing.xl },
  readinessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: Colors.navy800 },
  readinessSub: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warmSand,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold500,
    borderRadius: 4,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  checkLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  checkDone: { textDecorationLine: 'line-through', color: Colors.textMuted },
  checkMeta: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  listHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navy800,
    marginBottom: Spacing.md,
  },
  reportCard: { marginBottom: Spacing.md },
  reportTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  reportProp: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gold600,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  reportTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginTop: 2 },
  scorePill: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.md,
  },
  scoreNum: { fontSize: 17, fontWeight: '800', color: Colors.successText },
  scoreDenom: { fontSize: 11, fontWeight: '600', color: Colors.successText },
  reportSummary: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginTop: Spacing.sm,
  },
  photoRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  thumb: {
    width: 72,
    height: 52,
    borderRadius: Radius.sm,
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
  metaText: { fontSize: 12, color: Colors.textMuted },
  linkText: { fontSize: 12, fontWeight: '700', color: Colors.navy800 },
});
