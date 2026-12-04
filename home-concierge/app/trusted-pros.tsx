import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../src/components/Card';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { ScreenHeader } from '../src/components/ScreenHeader';
import { StatusBadge } from '../src/components/StatusBadge';
import { useApp } from '../src/context/AppContext';
import { Colors, Radius, Shadows, Spacing } from '../src/theme/tokens';
import { TradeCategory } from '../src/types';

const TRADES: ('All' | TradeCategory)[] = [
  'All',
  'Plumbing',
  'HVAC',
  'Electrical',
  'Roofing',
  'Cleaning',
];

export default function TrustedProsScreen() {
  const router = useRouter();
  const { contractors, setPrimaryContractor, toggleTrustedContractor, addTrustedContractor } = useApp();
  const [tradeFilter, setTradeFilter] = useState<'All' | TradeCategory>('All');
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState<TradeCategory>('Plumbing');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Aspen, CO');
  const [hourlyRate, setHourlyRate] = useState('$145/hr');

  const trusted = contractors.filter(
    (c) => c.isTrusted && (tradeFilter === 'All' || c.category === tradeFilter)
  );

  const handleAdd = () => {
    if (!name.trim() || !company.trim()) return;
    addTrustedContractor({
      name,
      company,
      category,
      phone,
      email: 'service@preferredpro.example.com',
      city,
      hourlyRate,
    });
    setName('');
    setCompany('');
    setPhone('');
    setModalOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Trusted Professionals"
        subtitle="Your pre-approved contractor roster"
        showBack
        rightAction={
          <Pressable onPress={() => setModalOpen(true)} style={styles.addBtn}>
            <Ionicons name="add" size={20} color={Colors.warmWhite} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {TRADES.map((t) => (
            <Pressable
              key={t}
              onPress={() => setTradeFilter(t)}
              style={[styles.chip, tradeFilter === t && styles.chipActive]}
            >
              <Text style={[styles.chipText, tradeFilter === t && styles.chipTextActive]}>{t}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {trusted.map((pro) => (
          <Card key={pro.id} style={styles.card}>
            <View style={styles.topRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.company}>{pro.company}</Text>
                <Text style={styles.name}>
                  {pro.name} • {pro.category} • {pro.city}
                </Text>
              </View>
              {pro.isPrimary ? (
                <StatusBadge label="Primary" tone="gold" />
              ) : (
                <StatusBadge label="Preferred" tone="navy" />
              )}
            </View>

            {pro.notes ? <Text style={styles.notes}>{pro.notes}</Text> : null}

            <View style={styles.metaRow}>
              <Text style={styles.meta}>★ {pro.rating.toFixed(1)}</Text>
              <Text style={styles.meta}>{pro.hourlyRate}</Text>
              <Text style={styles.meta}>Response: {pro.responseTime}</Text>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                onPress={() => Linking.openURL(`tel:${pro.phone}`).catch(() => {})}
                style={styles.actionPill}
              >
                <Ionicons name="call-outline" size={14} color={Colors.navy800} />
                <Text style={styles.actionText}>Call</Text>
              </Pressable>

              {!pro.isPrimary && (
                <Pressable
                  onPress={() => setPrimaryContractor(pro.id)}
                  style={styles.actionPill}
                >
                  <Ionicons name="star-outline" size={14} color={Colors.gold600} />
                  <Text style={styles.actionText}>Set Primary</Text>
                </Pressable>
              )}

              <Pressable
                onPress={() => toggleTrustedContractor(pro.id)}
                style={styles.removeBtn}
              >
                <Text style={styles.removeText}>Remove</Text>
              </Pressable>
            </View>
          </Card>
        ))}

        <PrimaryButton
          label="Browse Local Contractor Directory"
          variant="outline"
          onPress={() => router.push('/directory')}
          style={{ marginTop: Spacing.md }}
        />
      </ScrollView>

      <Modal visible={modalOpen} transparent animationType="slide" onRequestClose={() => setModalOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Trusted Professional</Text>
              <Pressable onPress={() => setModalOpen(false)}>
                <Ionicons name="close" size={24} color={Colors.navy800} />
              </Pressable>
            </View>

            <Text style={styles.label}>Company Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Summit Valley Plumbing"
              placeholderTextColor={Colors.textMuted}
              value={company}
              onChangeText={setCompany}
            />

            <Text style={styles.label}>Lead Contact Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Jordan Vance"
              placeholderTextColor={Colors.textMuted}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Trade</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.sm }}>
              {(['Plumbing', 'HVAC', 'Electrical', 'Roofing', 'Cleaning', 'Landscaping'] as TradeCategory[]).map(
                (t) => (
                  <Pressable
                    key={t}
                    onPress={() => setCategory(t)}
                    style={[styles.chip, category === t && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, category === t && styles.chipTextActive]}>{t}</Text>
                  </Pressable>
                )
              )}
            </ScrollView>

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="(970) 555-0190"
              placeholderTextColor={Colors.textMuted}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <PrimaryButton
              label="Add to Trusted Roster"
              onPress={handleAdd}
              disabled={!name.trim() || !company.trim()}
              style={{ marginTop: Spacing.lg }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.navy800,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  name: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  notes: { fontSize: 13, color: Colors.textSecondary, fontStyle: 'italic', marginTop: Spacing.sm },
  metaRow: { flexDirection: 'row', gap: Spacing.lg, marginTop: Spacing.md },
  meta: { fontSize: 12, fontWeight: '600', color: Colors.textMuted },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.warmSand,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: Radius.pill,
  },
  actionText: { fontSize: 12, fontWeight: '600', color: Colors.navy800 },
  removeBtn: { marginLeft: 'auto', paddingHorizontal: Spacing.sm, paddingVertical: 6 },
  removeText: { fontSize: 12, fontWeight: '600', color: Colors.dangerText },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(10, 21, 38, 0.5)', justifyContent: 'flex-end' },
  modalCard: {
    backgroundColor: Colors.warmWhite,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  modalTitle: { fontSize: 19, fontWeight: '700', color: Colors.navy800 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    marginTop: Spacing.sm,
    marginBottom: 4,
  },
  input: {
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    fontSize: 15,
    color: Colors.textPrimary,
  },
});
