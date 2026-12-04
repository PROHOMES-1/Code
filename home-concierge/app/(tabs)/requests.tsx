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
import { RequestStatus } from '../../src/types';

const FILTERS: ('All' | RequestStatus)[] = [
  'All',
  'Awaiting Approval',
  'Scheduled',
  'Submitted',
  'Completed',
];

function statusTone(status: RequestStatus) {
  switch (status) {
    case 'Awaiting Approval':
      return 'warning';
    case 'Scheduled':
    case 'In Progress':
      return 'navy';
    case 'Completed':
      return 'success';
    default:
      return 'gold';
  }
}

export default function RequestsScreen() {
  const router = useRouter();
  const { requests, properties } = useApp();
  const [filter, setFilter] = useState<'All' | RequestStatus>('All');

  const filtered = filter === 'All' ? requests : requests.filter((r) => r.status === filter);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Maintenance Requests"
        subtitle="Track work & approve quotes"
        rightAction={
          <Pressable onPress={() => router.push('/request/new')} style={styles.newBtn}>
            <Ionicons name="add" size={18} color={Colors.warmWhite} />
            <Text style={styles.newBtnText}>New</Text>
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {FILTERS.map((f) => (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.chip, filter === f && styles.chipActive]}
            >
              <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {filtered.map((req) => {
          const prop = properties.find((p) => p.id === req.propertyId);
          return (
            <Pressable key={req.id} onPress={() => router.push(`/request/${req.id}`)}>
              <Card style={styles.card}>
                <View style={styles.topRow}>
                  <StatusBadge label={req.status} tone={statusTone(req.status)} />
                  <Text style={styles.costText}>
                    {req.estimatedCost ? `$${req.estimatedCost}` : 'Quote Pending'}
                  </Text>
                </View>

                <Text style={styles.title}>{req.title}</Text>
                <Text style={styles.propName}>
                  {prop?.name} • {req.category} • {req.urgency}
                </Text>

                <Text style={styles.desc} numberOfLines={2}>
                  {req.description}
                </Text>

                <View style={styles.bottomRow}>
                  {req.photos[0] ? (
                    <Image source={req.photos[0]} style={styles.thumb} />
                  ) : (
                    <View style={[styles.thumb, styles.thumbPlaceholder]}>
                      <Ionicons name="image-outline" size={18} color={Colors.textMuted} />
                    </View>
                  )}
                  <View style={{ flex: 1 }}>
                    <Text style={styles.contractor}>
                      {req.assignedContractorName ?? 'Assigning Preferred Pro'}
                    </Text>
                    <Text style={styles.date}>
                      {req.scheduledDate ? `Scheduled: ${req.scheduledDate}` : `Opened ${req.createdAt}`}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                </View>
              </Card>
            </Pressable>
          );
        })}

        {filtered.length === 0 && (
          <Card style={styles.emptyCard}>
            <Ionicons name="checkmark-done-circle-outline" size={32} color={Colors.gold500} />
            <Text style={styles.emptyTitle}>No requests in this status</Text>
            <Text style={styles.emptySub}>Tap + New to submit a maintenance request.</Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  newBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.navy800,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.pill,
    gap: 4,
  },
  newBtnText: { color: Colors.warmWhite, fontSize: 13, fontWeight: '700' },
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
  chipActive: { backgroundColor: Colors.navy800, borderColor: Colors.navy800 },
  chipText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  chipTextActive: { color: Colors.warmWhite },
  card: { marginBottom: Spacing.md },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  costText: { fontSize: 15, fontWeight: '700', color: Colors.navy800 },
  title: { fontSize: 16, fontWeight: '700', color: Colors.navy800 },
  propName: { fontSize: 12, fontWeight: '600', color: Colors.gold600, marginTop: 2 },
  desc: { fontSize: 13, color: Colors.textSecondary, lineHeight: 19, marginTop: Spacing.sm },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  thumb: { width: 44, height: 44, borderRadius: Radius.sm },
  thumbPlaceholder: {
    backgroundColor: Colors.warmSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contractor: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  date: { fontSize: 12, color: Colors.textMuted, marginTop: 1 },
  emptyCard: { alignItems: 'center', paddingVertical: Spacing.xxl },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginTop: Spacing.sm },
  emptySub: { fontSize: 13, color: Colors.textMuted, marginTop: 4 },
});
