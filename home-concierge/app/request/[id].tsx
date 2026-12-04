import { Ionicons } from '@expo/vector-icons';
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

export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { requests, properties, approveMaintenanceRequest, declineMaintenanceRequest } = useApp();

  const request = requests.find((r) => r.id === id);
  if (!request) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Request Details" showBack />
        <View style={{ padding: Spacing.xl }}>
          <Text style={styles.title}>Request removed or not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const property = properties.find((p) => p.id === request.propertyId);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Request Details" subtitle={property?.name} showBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <View style={styles.badgeRow}>
            <StatusBadge
              label={request.status}
              tone={
                request.status === 'Awaiting Approval'
                  ? 'warning'
                  : request.status === 'Completed'
                    ? 'success'
                    : 'navy'
              }
            />
            <StatusBadge label={`${request.category} • ${request.urgency}`} tone="gold" />
          </View>
          <Text style={styles.title}>{request.title}</Text>
          <Text style={styles.desc}>{request.description}</Text>

          <View style={styles.metaGrid}>
            <View style={styles.metaBox}>
              <Text style={styles.metaLbl}>Contractor</Text>
              <Text style={styles.metaVal}>{request.assignedContractorName ?? 'Pending'}</Text>
            </View>
            <View style={styles.metaBox}>
              <Text style={styles.metaLbl}>Estimated Cost</Text>
              <Text style={styles.metaVal}>
                {request.estimatedCost ? `$${request.estimatedCost}` : 'TBD'}
              </Text>
            </View>
          </View>
        </Card>

        {request.photos.length > 0 && (
          <>
            <Text style={styles.sectionHeading}>Attached Photos</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
              {request.photos.map((img, i) => (
                <Image key={i} source={img} style={styles.photo} resizeMode="cover" />
              ))}
            </ScrollView>
          </>
        )}

        <Card style={styles.card}>
          <Text style={styles.sectionHeading}>Status Timeline</Text>
          {request.timeline.map((step, idx) => (
            <View key={idx} style={styles.timelineRow}>
              <Ionicons
                name={step.completed ? 'checkmark-circle' : 'ellipse-outline'}
                size={20}
                color={step.completed ? Colors.successText : Colors.textMuted}
              />
              <View style={{ flex: 1 }}>
                <Text style={[styles.stepLabel, !step.completed && { color: Colors.textSecondary }]}>
                  {step.label}
                </Text>
                <Text style={styles.stepDate}>{step.date}</Text>
              </View>
            </View>
          ))}
        </Card>

        {request.status === 'Awaiting Approval' && (
          <View style={styles.approvalBox}>
            <PrimaryButton
              label={`Approve Quote ($${request.estimatedCost})`}
              variant="gold"
              onPress={() => approveMaintenanceRequest(request.id)}
            />
            <PrimaryButton
              label="Decline & Cancel Request"
              variant="danger"
              onPress={() => {
                declineMaintenanceRequest(request.id);
                router.back();
              }}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  card: { marginBottom: Spacing.lg },
  badgeRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  title: { fontSize: 20, fontWeight: '700', color: Colors.navy800 },
  desc: { fontSize: 14, color: Colors.textSecondary, lineHeight: 21, marginTop: Spacing.sm },
  metaGrid: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.lg },
  metaBox: {
    flex: 1,
    backgroundColor: Colors.warmSand,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  metaLbl: { fontSize: 11, color: Colors.textMuted, fontWeight: '600', textTransform: 'uppercase' },
  metaVal: { fontSize: 14, fontWeight: '700', color: Colors.navy800, marginTop: 3 },
  sectionHeading: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginBottom: Spacing.md },
  photo: { width: 220, height: 148, borderRadius: Radius.lg, marginRight: Spacing.md },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  stepLabel: { fontSize: 14, fontWeight: '600', color: Colors.navy800 },
  stepDate: { fontSize: 12, color: Colors.textMuted, marginTop: 1 },
  approvalBox: { gap: Spacing.md, marginTop: Spacing.sm },
});
