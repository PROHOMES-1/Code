import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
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
import { useApp } from '../../src/context/AppContext';
import { SAMPLE_IMAGES } from '../../src/data/mockData';
import { Colors, Radius, Spacing } from '../../src/theme/tokens';
import { TradeCategory, UrgencyLevel } from '../../src/types';

const CATEGORIES: TradeCategory[] = [
  'Plumbing',
  'HVAC',
  'Electrical',
  'Roofing',
  'Cleaning',
  'Landscaping',
  'General',
];

const URGENCIES: UrgencyLevel[] = ['Routine', 'Priority', 'Urgent'];

export default function NewMaintenanceRequestScreen() {
  const router = useRouter();
  const { properties, activePropertyId, contractors, submitMaintenanceRequest, permissions } = useApp();

  const [propertyId, setPropertyId] = useState(activePropertyId);
  const [category, setCategory] = useState<TradeCategory>('HVAC');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Routine');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('350');
  const [preferredProId, setPreferredProId] = useState<string | undefined>(
    contractors.find((c) => c.isTrusted && c.category === 'HVAC')?.id
  );
  const [photos, setPhotos] = useState<({ uri: string } | number)[]>([]);

  const matchingPros = contractors.filter((c) => c.isTrusted && c.category === category);

  const pickPhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });
      if (!result.canceled && result.assets[0]) {
        setPhotos((prev) => [...prev, { uri: result.assets[0].uri }]);
      }
    } catch {
      Alert.alert('Photo Library', 'Added a sample inspection photo for demo preview.');
      setPhotos((prev) => [...prev, SAMPLE_IMAGES.inspectionHvac]);
    }
  };

  const attachSamplePhoto = () => {
    setPhotos((prev) => [...prev, SAMPLE_IMAGES.inspectionHvac]);
  };

  const handleSubmit = () => {
    if (!title.trim()) return;
    const created = submitMaintenanceRequest({
      propertyId,
      title,
      description: description || 'Requested via Home Concierge mobile app.',
      category,
      urgency,
      preferredProId,
      estimatedCost: Number(estimatedCost) || 350,
      photos,
    });
    router.replace(`/request/${created.id}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="New Maintenance Request" subtitle="You retain full approval control" showBack />

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Select Residence</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
          {properties.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => setPropertyId(p.id)}
              style={[styles.chip, propertyId === p.id && styles.chipActive]}
            >
              <Text style={[styles.chipText, propertyId === p.id && styles.chipTextActive]}>
                {p.nickname}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.label}>Trade Category</Text>
        <View style={styles.wrapRow}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => {
                setCategory(cat);
                const firstMatch = contractors.find((c) => c.isTrusted && c.category === cat);
                setPreferredProId(firstMatch?.id);
              }}
              style={[styles.chip, category === cat && styles.chipActive]}
            >
              <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Urgency</Text>
        <View style={styles.wrapRow}>
          {URGENCIES.map((u) => (
            <Pressable
              key={u}
              onPress={() => setUrgency(u)}
              style={[styles.chip, urgency === u && styles.chipActive]}
            >
              <Text style={[styles.chipText, urgency === u && styles.chipTextActive]}>{u}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Request Title</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Inspect radiant floor zone 3 valve"
          placeholderTextColor={Colors.textMuted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Details & Access Notes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe symptoms, room location, or special instructions..."
          placeholderTextColor={Colors.textMuted}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Estimated Budget (USD)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={estimatedCost}
          onChangeText={setEstimatedCost}
        />
        <Text style={styles.helper}>
          Requests above your ${permissions.approvalLimitUsd} limit require explicit owner sign-off.
        </Text>

        {matchingPros.length > 0 && (
          <>
            <Text style={styles.label}>Preferred Trusted Professional</Text>
            {matchingPros.map((pro) => (
              <Pressable
                key={pro.id}
                onPress={() => setPreferredProId(pro.id)}
                style={[styles.proRow, preferredProId === pro.id && styles.proRowActive]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.proCompany}>{pro.company}</Text>
                  <Text style={styles.proMeta}>
                    {pro.name} • {pro.hourlyRate} • {pro.responseTime}
                  </Text>
                </View>
                <Ionicons
                  name={preferredProId === pro.id ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={Colors.navy800}
                />
              </Pressable>
            ))}
          </>
        )}

        <Text style={styles.label}>Photos</Text>
        <View style={styles.photoActions}>
          <Pressable onPress={pickPhoto} style={styles.photoBtn}>
            <Ionicons name="camera-outline" size={18} color={Colors.navy800} />
            <Text style={styles.photoBtnText}>Choose Photo</Text>
          </Pressable>
          <Pressable onPress={attachSamplePhoto} style={styles.photoBtn}>
            <Ionicons name="images-outline" size={18} color={Colors.gold600} />
            <Text style={styles.photoBtnText}>Attach Sample</Text>
          </Pressable>
        </View>

        {photos.length > 0 && (
          <View style={styles.photoPreviewRow}>
            {photos.map((p, idx) => (
              <Image key={idx} source={p} style={styles.previewImg} />
            ))}
          </View>
        )}

        <PrimaryButton
          label="Submit Maintenance Request"
          onPress={handleSubmit}
          disabled={!title.trim()}
          style={{ marginTop: Spacing.xl }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  row: { flexGrow: 0 },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  chipActive: { backgroundColor: Colors.navy800, borderColor: Colors.navy800 },
  chipText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  chipTextActive: { color: Colors.warmWhite },
  input: {
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  textArea: { minHeight: 96, textAlignVertical: 'top' },
  helper: { fontSize: 12, color: Colors.textMuted, marginTop: 4 },
  proRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  proRowActive: {
    borderColor: Colors.gold500,
    backgroundColor: Colors.gold100,
  },
  proCompany: { fontSize: 14, fontWeight: '700', color: Colors.navy800 },
  proMeta: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  photoActions: { flexDirection: 'row', gap: Spacing.md },
  photoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.cardWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    paddingVertical: 12,
  },
  photoBtnText: { fontSize: 13, fontWeight: '600', color: Colors.navy800 },
  photoPreviewRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginTop: Spacing.md },
  previewImg: { width: 78, height: 78, borderRadius: Radius.md },
});
