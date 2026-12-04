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

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { properties, activePropertyId, setActivePropertyId, healthReports, requests } = useApp();

  const property = properties.find((p) => p.id === id) ?? properties[0];
  const isActive = property.id === activePropertyId;
  const propReports = healthReports.filter((r) => r.propertyId === property.id);
  const propRequests = requests.filter((r) => r.propertyId === property.id);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title={property.name} subtitle={property.cityState} showBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Image source={property.image} style={styles.hero} resizeMode="cover" />

        <View style={styles.statusRow}>
          <StatusBadge label={property.status} tone="navy" />
          <StatusBadge label={property.propertyType} tone="gold" />
        </View>

        <Text style={styles.address}>{property.address}, {property.cityState}</Text>

        {/* Telemetry & Specs */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Residence Telemetry</Text>
          <View style={styles.grid}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{property.temperatureF}°F</Text>
              <Text style={styles.statLbl}>Indoor Temp</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{property.humidityPct}%</Text>
              <Text style={styles.statLbl}>Humidity</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{property.alarmArmed ? 'Armed' : 'Off'}</Text>
              <Text style={styles.statLbl}>Security</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{property.waterShutoffActive ? 'Closed' : 'Open'}</Text>
              <Text style={styles.statLbl}>Main Water</Text>
            </View>
          </View>

          <View style={styles.specDivider} />
          <Text style={styles.specsLine}>
            {property.sqFt.toLocaleString()} sq ft • {property.bedrooms} Bed • {property.bathrooms} Bath • Built {property.yearBuilt}
          </Text>
        </Card>

        {/* Property Manager */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Assigned Property Manager</Text>
          <View style={styles.managerRow}>
            <View style={styles.managerAvatar}>
              <Ionicons name="person" size={20} color={Colors.gold400} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.managerName}>{property.managerName}</Text>
              <Text style={styles.managerRole}>{property.managerRole} • {property.managerPhone}</Text>
            </View>
          </View>
          <PrimaryButton
            label="Manage Access & Approval Limits"
            variant="outline"
            onPress={() => router.push('/permissions')}
            style={{ marginTop: Spacing.md }}
          />
        </Card>

        {/* Activity Summary */}
        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Next Visit & History</Text>
          <Text style={styles.visitLine}>
            <Text style={{ fontWeight: '700' }}>{property.nextVisit.date}</Text> ({property.nextVisit.window}) — {property.nextVisit.purpose}
          </Text>
          <Text style={styles.countsLine}>
            {propReports.length} Inspection Reports • {propRequests.length} Maintenance Requests
          </Text>
        </Card>

        <View style={styles.actions}>
          {!isActive && (
            <PrimaryButton
              label="Set as Active Dashboard Residence"
              variant="gold"
              onPress={() => setActivePropertyId(property.id)}
            />
          )}
          <PrimaryButton
            label="Submit Maintenance Request"
            onPress={() => router.push('/request/new')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  hero: { width: '100%', height: 220, borderRadius: Radius.xl, marginBottom: Spacing.md },
  statusRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  address: { fontSize: 14, color: Colors.textSecondary, marginBottom: Spacing.lg },
  card: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginBottom: Spacing.md },
  grid: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.sm },
  statBox: {
    flex: 1,
    backgroundColor: Colors.warmSand,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  statVal: { fontSize: 15, fontWeight: '700', color: Colors.navy800 },
  statLbl: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  specDivider: { height: 1, backgroundColor: Colors.borderSubtle, marginVertical: Spacing.md },
  specsLine: { fontSize: 13, color: Colors.textSecondary, textAlign: 'center', fontWeight: '500' },
  managerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  managerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.navy800,
    alignItems: 'center',
    justifyContent: 'center',
  },
  managerName: { fontSize: 15, fontWeight: '700', color: Colors.navy800 },
  managerRole: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  visitLine: { fontSize: 14, color: Colors.textPrimary, lineHeight: 20 },
  countsLine: { fontSize: 12, color: Colors.textMuted, marginTop: Spacing.sm },
  actions: { gap: Spacing.md },
});
