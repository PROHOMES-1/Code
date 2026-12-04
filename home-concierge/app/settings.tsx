import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../src/components/Card';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { ScreenHeader } from '../src/components/ScreenHeader';
import { StatusBadge } from '../src/components/StatusBadge';
import { useApp } from '../src/context/AppContext';
import { Colors, Radius, Spacing } from '../src/theme/tokens';

export default function SettingsScreen() {
  const { user, updateUserProfile, signOut, resetDemoData } = useApp();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [primaryCity, setPrimaryCity] = useState(user.primaryCity);

  const handleSave = () => {
    updateUserProfile({ name, phone, primaryCity });
    Alert.alert('Saved', 'Your homeowner profile has been updated.');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Profile & Settings" subtitle="Account details & app preferences" showBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </View>
            <StatusBadge label={user.membershipTier} tone="gold" />
          </View>

          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />

          <Text style={styles.label}>Mobile Phone</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

          <Text style={styles.label}>Primary City</Text>
          <TextInput style={styles.input} value={primaryCity} onChangeText={setPrimaryCity} />

          <PrimaryButton label="Save Account Details" onPress={handleSave} style={{ marginTop: Spacing.lg }} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Security & Preferences</Text>

          <View style={styles.switchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Biometric Sign-In (Face ID / Touch ID)</Text>
              <Text style={styles.switchSub}>Require biometrics before approving repairs</Text>
            </View>
            <Switch
              value={user.biometricLockEnabled}
              onValueChange={(v) => updateUserProfile({ biometricLockEnabled: v })}
              trackColor={{ false: Colors.borderWarm, true: Colors.navy800 }}
              thumbColor={Colors.warmWhite}
            />
          </View>

          <View style={[styles.switchRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Two-Factor Authentication</Text>
              <Text style={styles.switchSub}>SMS & authenticator protection for account changes</Text>
            </View>
            <Switch
              value={user.twoFactorEnabled}
              onValueChange={(v) => updateUserProfile({ twoFactorEnabled: v })}
              trackColor={{ false: Colors.borderWarm, true: Colors.navy800 }}
              thumbColor={Colors.warmWhite}
            />
          </View>
        </Card>

        <View style={styles.footerActions}>
          <PrimaryButton
            label="Reset Demo Data"
            variant="outline"
            onPress={() => {
              resetDemoData();
              Alert.alert('Demo Reset', 'All sample residences and requests restored.');
            }}
          />
          <PrimaryButton label="Sign Out" variant="danger" onPress={signOut} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.warmWhite },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  card: { marginBottom: Spacing.lg },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  name: { fontSize: 18, fontWeight: '700', color: Colors.navy800 },
  email: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    marginTop: Spacing.md,
    marginBottom: 4,
  },
  input: {
    backgroundColor: Colors.warmWhite,
    borderWidth: 1,
    borderColor: Colors.borderWarm,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.navy800, marginBottom: Spacing.sm },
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
  footerActions: { gap: Spacing.md },
});
