import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/Card';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Spacing } from '../../src/theme/tokens';

export default function ReportDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { healthReports, properties } = useApp();

  const report = healthReports.find((r) => r.id === id) ?? healthReports[0];
  const property = properties.find((p) => p.id === report.propertyId);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Inspection Report" subtitle={property?.name} showBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.headerCard}>
          <View style={styles.topRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.date}>{report.date} • {report.inspector}</Text>
              <Text style={styles.title}>{report.title}</Text>
            </View>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreVal}>{report.overallScore}</Text>
              <Text style={styles.scoreLbl}>SCORE</Text>
            </View>
          </View>
          <Text style={styles.summary}>{report.summary}</Text>
        </Card>

        {report.photos.length > 0 && (
          <>
            <Text style={styles.sectionHeading}>Inspection Photos</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
              {report.photos.map((img, i) => (
                <Image key={i} source={img} style={styles.photo} resizeMode="cover" />
              ))}
            </ScrollView>
          </>
        )}

        <Text style={styles.sectionHeading}>System Observations</Text>
        {report.observations.map((obs) => {
          const tone =
            obs.condition === 'Optimal'
              ? 'success'
              : obs.condition === 'Monitor'
                ? 'warning'
                : 'danger';
          return (
            <Card key={obs.id} style={styles.obsCard}>
              <View style={styles.obsHeader}>
                <Text style={styles.obsSystem}>{obs.system}</Text>
                <StatusBadge label={obs.condition} tone={tone} />
              </View>
              <Text style={styles.obsFinding}>{obs.finding}</Text>
            </Card>
          );
        })}

        <PrimaryButton
          label="Request Follow-Up Maintenance"
          onPress={() => router.push('/request/new')}
          style={{ marginTop: Spacing.md }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  headerCard: { marginBottom: Spacing.xl },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.md },
  date: { fontSize: 12, fontWeight: '600', color: Colors.gold600, marginBottom: 4 },
  title: { fontSize: 18, fontWeight: '700', color: Colors.navy800 },
  scoreCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: Colors.navy800,
    borderWidth: 2,
    borderColor: Colors.gold500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreVal: { fontSize: 20, fontWeight: '800', color: Colors.warmWhite },
  scoreLbl: { fontSize: 9, fontWeight: '700', color: Colors.gold400, letterSpacing: 0.6 },
  summary: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20, marginTop: Spacing.md },
  sectionHeading: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginBottom: Spacing.md },
  photo: { width: 240, height: 156, borderRadius: Radius.lg, marginRight: Spacing.md },
  obsCard: { marginBottom: Spacing.md },
  obsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  obsSystem: { fontSize: 15, fontWeight: '700', color: Colors.navy800 },
  obsFinding: { fontSize: 13, color: Colors.textSecondary, lineHeight: 19 },
});
