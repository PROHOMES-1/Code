import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Shadows, Spacing } from '../../src/theme/tokens';

export default function PropertiesScreen() {
  const router = useRouter();
  const { properties, activePropertyId, setActivePropertyId, addProperty, requests } = useApp();
  const [addOpen, setAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [cityState, setCityState] = useState('');
  const [propertyType, setPropertyType] = useState('Vacation Residence');

  const handleAdd = () => {
    if (!name.trim() || !cityState.trim()) return;
    addProperty({
      name,
      nickname: cityState.split(',')[0],
      address: address || '100 Private Drive',
      cityState,
      propertyType,
      bedrooms: 4,
      bathrooms: 3.5,
      sqFt: 3400,
    });
    setName('');
    setAddress('');
    setCityState('');
    setAddOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Properties"
        subtitle={`${properties.length} Managed Residences`}
        rightAction={
          <Pressable onPress={() => setAddOpen(true)} style={styles.addBtn}>
            <Ionicons name="add" size={20} color={Colors.warmWhite} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {properties.map((prop) => {
          const isActive = prop.id === activePropertyId;
          const openReqs = requests.filter(
            (r) => r.propertyId === prop.id && r.status !== 'Completed'
          ).length;

          return (
            <Pressable
              key={prop.id}
              onPress={() => router.push(`/property/${prop.id}`)}
              style={[styles.card, Shadows.card, isActive && styles.activeCard]}
            >
              <Image source={prop.image} style={styles.photo} resizeMode="cover" />
              <View style={styles.body}>
                <View style={styles.titleRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{prop.name}</Text>
                    <Text style={styles.address}>
                      {prop.address} • {prop.cityState}
                    </Text>
                  </View>
                  {isActive && <StatusBadge label="Active" tone="gold" />}
                </View>

                <View style={styles.badgesRow}>
                  <StatusBadge label={prop.status} tone="navy" />
                  {openReqs > 0 && (
                    <StatusBadge label={`${openReqs} Open Request`} tone="warning" />
                  )}
                </View>

                <View style={styles.metricsRow}>
                  <Text style={styles.metric}>
                    <Ionicons name="thermometer-outline" size={13} color={Colors.textSecondary} />{' '}
                    {prop.temperatureF}°F
                  </Text>
                  <Text style={styles.metric}>
                    <Ionicons name="water-outline" size={13} color={Colors.textSecondary} />{' '}
                    {prop.humidityPct}% RH
                  </Text>
                  <Text style={styles.metric}>
                    <Ionicons name="person-outline" size={13} color={Colors.textSecondary} />{' '}
                    {prop.managerName}
                  </Text>
                </View>

                <View style={styles.footerRow}>
                  <Pressable
                    onPress={(e) => {
                      e.stopPropagation();
                      setActivePropertyId(prop.id);
                    }}
                    style={styles.switchBtn}
                  >
                    <Text style={styles.switchBtnText}>
                      {isActive ? 'Selected on Dashboard' : 'Set as Active'}
                    </Text>
                  </Pressable>
                  <Text style={styles.detailsText}>Details →</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Add Property Modal */}
      <Modal visible={addOpen} transparent animationType="slide" onRequestClose={() => setAddOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, Shadows.elevated]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Residence</Text>
              <Pressable onPress={() => setAddOpen(false)}>
                <Ionicons name="close" size={24} color={Colors.navy800} />
              </Pressable>
            </View>

            <Text style={styles.label}>Property Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Lake Tahoe Boathouse"
              placeholderTextColor={Colors.textMuted}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Street Address</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 780 West Lake Blvd"
              placeholderTextColor={Colors.textMuted}
              value={address}
              onChangeText={setAddress}
            />

            <Text style={styles.label}>City, State</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Tahoe City, CA"
              placeholderTextColor={Colors.textMuted}
              value={cityState}
              onChangeText={setCityState}
            />

            <Text style={styles.label}>Property Type</Text>
            <TextInput
              style={styles.input}
              placeholder="Vacation Residence"
              placeholderTextColor={Colors.textMuted}
              value={propertyType}
              onChangeText={setPropertyType}
            />

            <PrimaryButton
              label="Save Residence"
              onPress={handleAdd}
              disabled={!name.trim() || !cityState.trim()}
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
  card: {
    backgroundColor: Colors.cardWhite,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  activeCard: {
    borderColor: Colors.gold500,
    borderWidth: 1.5,
  },
  photo: {
    width: '100%',
    height: 168,
  },
  body: {
    padding: Spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navy800,
  },
  address: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  metric: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  switchBtn: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Radius.sm,
    backgroundColor: Colors.warmSand,
  },
  switchBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.navy800,
  },
  detailsText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.gold600,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(10, 21, 38, 0.5)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: Colors.warmWhite,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.navy800,
  },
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
