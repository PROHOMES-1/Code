import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../src/components/Card';
import { ScreenHeader } from '../src/components/ScreenHeader';
import { StatusBadge } from '../src/components/StatusBadge';
import { useApp } from '../src/context/AppContext';
import { Colors, Radius, Spacing } from '../src/theme/tokens';
import { TradeCategory } from '../src/types';

const TRADES: ('All' | TradeCategory)[] = [
  'All',
  'Plumbing',
  'HVAC',
  'Electrical',
  'Roofing',
  'Cleaning',
  'Landscaping',
];

export default function ContractorDirectoryScreen() {
  const { contractors, toggleTrustedContractor } = useApp();
  const [search, setSearch] = useState('');
  const [trade, setTrade] = useState<'All' | TradeCategory>('All');

  const filtered = contractors.filter((c) => {
    const matchTrade = trade === 'All' || c.category === trade;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      c.company.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchTrade && matchQuery;
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Contractor Directory"
        subtitle="Vetted local service providers"
        showBack
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.searchWrap}>
          <Ionicons name="search" size={18} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by trade, city, or company..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {TRADES.map((t) => (
            <Pressable
              key={t}
              onPress={() => setTrade(t)}
              style={[styles.chip, trade === t && styles.chipActive]}
            >
              <Text style={[styles.chipText, trade === t && styles.chipTextActive]}>{t}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {filtered.map((pro) => (
          <Card key={pro.id} style={styles.card}>
            <View style={styles.topRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.company}>{pro.company}</Text>
                <Text style={styles.sub}>
                  {pro.name} • {pro.city}
                </Text>
              </View>
              <StatusBadge label={pro.category} tone="navy" />
            </View>

            <View style={styles.metricsRow}>
              <Text style={styles.metric}>★ {pro.rating} ({pro.reviewCount})</Text>
              <Text style={styles.metric}>{pro.hourlyRate}</Text>
              <Text style={styles.metric}>{pro.licensedInsured ? 'Licensed & Insured' : 'Verified'}</Text>
            </View>

            <View style={styles.footer}>
              <Text style={styles.response}>Avg. response: {pro.responseTime}</Text>
              <Pressable
                onPress={() => toggleTrustedContractor(pro.id)}
                style={[styles.trustBtn, pro.isTrusted && styles.trustBtnActive]}
              >
                <Ionicons
                  name={pro.isTrusted ? 'checkmark-circle' : 'add-circle-outline'}
                  size={16}
                  color={pro.isTrusted ? Colors.successText : Colors.navy800}
                />
                <Text style={[styles.trustBtnText, pro.isTrusted && { color: Colors.successText }]}>
                  {pro.isTrusted ? 'In Trusted Pros' : 'Add to Trusted'}
                </Text>
              </Pressable>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  searchInput: { flex: 1, fontSize: 15, color: Colors.textPrimary },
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
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: Spacing.sm },
  company: { fontSize: 16, fontWeight: '700', color: Colors.navy800 },
  sub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  metricsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginTop: Spacing.md },
  metric: { fontSize: 12, fontWeight: '600', color: Colors.textMuted },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  response: { fontSize: 12, color: Colors.textSecondary },
  trustBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.gold100,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.pill,
  },
  trustBtnActive: { backgroundColor: Colors.successBg },
  trustBtnText: { fontSize: 12, fontWeight: '700', color: Colors.navy800 },
});
