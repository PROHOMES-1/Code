import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { useApp } from '../../src/context/AppContext';
import { Colors, Radius, Shadows, Spacing } from '../../src/theme/tokens';

export default function LoginScreen() {
  const { signInDemo, signInWithCredentials } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('eleanor.vance@example.com');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name to create an account.');
      return;
    }
    setError(null);
    signInWithCredentials(email, mode === 'signup' ? name : undefined, mode === 'signup' ? city : undefined);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Header */}
          <View style={styles.brandBlock}>
            <View style={styles.crest}>
              <Ionicons name="home-outline" size={28} color={Colors.gold400} />
            </View>
            <Text style={styles.brandTitle}>Home Concierge</Text>
            <Text style={styles.brandSubtitle}>
              Quiet confidence for your residences, wherever you are.
            </Text>
          </View>

          {/* Auth Card */}
          <View style={[styles.card, Shadows.elevated]}>
            <View style={styles.segmentRow}>
              <Pressable
                onPress={() => {
                  setMode('login');
                  setError(null);
                }}
                style={[styles.segmentBtn, mode === 'login' && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, mode === 'login' && styles.segmentTextActive]}>
                  Sign In
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setMode('signup');
                  setError(null);
                  setEmail('');
                  setPassword('');
                }}
                style={[styles.segmentBtn, mode === 'signup' && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, mode === 'signup' && styles.segmentTextActive]}>
                  Create Account
                </Text>
              </Pressable>
            </View>

            {mode === 'signup' && (
              <>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Eleanor Vance"
                  placeholderTextColor={Colors.textMuted}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
                <Text style={styles.label}>Primary Residence City</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Jackson, WY"
                  placeholderTextColor={Colors.textMuted}
                  value={city}
                  onChangeText={setCity}
                />
              </>
            )}

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="you@domain.com"
              placeholderTextColor={Colors.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor={Colors.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <PrimaryButton
              label={mode === 'login' ? 'Sign In to Portfolio' : 'Create Homeowner Account'}
              onPress={handleSubmit}
              style={{ marginTop: Spacing.md }}
            />

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <PrimaryButton
              label="Continue with Demo Account"
              variant="gold"
              onPress={signInDemo}
            />
            <Text style={styles.demoHint}>
              Explores 3 vacation residences, inspection reports, and manager controls as Eleanor Vance.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.navy800,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  crest: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.navy700,
    borderWidth: 1.5,
    borderColor: Colors.gold500,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.warmWhite,
    letterSpacing: -0.4,
  },
  brandSubtitle: {
    fontSize: 14,
    color: Colors.navy100,
    textAlign: 'center',
    marginTop: 6,
    maxWidth: 280,
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.warmWhite,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
  },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: Colors.warmSand,
    borderRadius: Radius.md,
    padding: 4,
    marginBottom: Spacing.lg,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.sm,
    alignItems: 'center',
  },
  segmentActive: {
    backgroundColor: Colors.cardWhite,
    ...Shadows.card,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  segmentTextActive: {
    color: Colors.navy800,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 6,
    marginTop: Spacing.sm,
  },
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
  errorText: {
    color: Colors.dangerText,
    fontSize: 13,
    marginTop: Spacing.sm,
    fontWeight: '500',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.borderWarm,
  },
  dividerText: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  demoHint: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 17,
  },
});
