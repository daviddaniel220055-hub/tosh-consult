// src/app/login.tsx
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Line, Polyline } from 'react-native-svg';
import { Colors } from '../constants/colors';

const { width } = Dimensions.get('window');

let logoSource: any = null;
try {
  logoSource = require('../../assets/images/toshconsult-logo.png');
} catch (e) {
  logoSource = null;
}

/* ---------------- Icons ---------------- */

function AcademyIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3L2 8L12 13L22 8L12 3Z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M6 10.5V16C6 17.1 8.7 18.5 12 18.5C15.3 18.5 18 17.1 18 16V10.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M22 8V14" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

function EcommerceIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M3 4H5L7 15H18L20 7H6" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={9} cy={19} r={1.5} fill={color} />
      <Circle cx={17} cy={19} r={1.5} fill={color} />
    </Svg>
  );
}

function CodeIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Polyline points="8 7 3 12 8 17" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Polyline points="16 7 21 12 16 17" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Line x1={14} y1={5} x2={10} y2={19} stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

function VectorLogo() {
  return (
    <View style={styles.vectorLogo}>
      <Svg width={54} height={54} viewBox="0 0 54 54" fill="none">
        <Path d="M27 4L50 27L27 50L4 27L27 4Z" stroke={Colors.primary} strokeWidth={2.5} />
        <Path d="M27 13L41 27L27 41L13 27L27 13Z" stroke={Colors.primary} strokeWidth={2.5} />
        <Path d="M27 21L33 27L27 33L21 27L27 21Z" stroke={Colors.primary} strokeWidth={2.2} />
      </Svg>
      <Text style={styles.vectorTosh}>Toshconsult</Text>
      <Text style={styles.vectorTech}>Technologies Inc.</Text>
    </View>
  );
}

/* ---------------- Unit config ---------------- */

const UNITS = {
  academy: {
    title: 'Tech Academy',
    accent: 'gold' as const,
    icon: 'academy' as const,
    placeholder: 'you@academy.com',
  },
  ecommerce: {
    title: 'Ecommerce Business',
    accent: 'purple' as const,
    icon: 'ecommerce' as const,
    placeholder: 'you@ecommerce.com',
  },
  software: {
    title: 'Software Development Service',
    accent: 'gold' as const,
    icon: 'code' as const,
    placeholder: 'you@software.com',
  },
};

type UnitKey = keyof typeof UNITS;

/* ---------------- Card ---------------- */

type UnitCardProps = {
  title: string;
  accent: 'gold' | 'purple';
  icon: 'academy' | 'ecommerce' | 'code';
  wide?: boolean;
  onLogin: () => void;
};

function UnitCard({ title, accent, icon, wide, onLogin }: UnitCardProps) {
  const isGold = accent === 'gold';
  const accentColor = isGold ? Colors.primary : Colors.purpleBorder;
  const btnBg = isGold ? Colors.primary : Colors.purple;

  return (
    <View style={[styles.card, wide && styles.cardWide]}>
      <View style={[styles.iconBox, { borderColor: accentColor }]}>
        {icon === 'academy' && <AcademyIcon color={accentColor} />}
        {icon === 'ecommerce' && <EcommerceIcon color={accentColor} />}
        {icon === 'code' && <CodeIcon color={accentColor} />}
      </View>
      <Text style={styles.cardTitle}>{title}</Text>
      <TouchableOpacity activeOpacity={0.85} onPress={onLogin} style={[styles.loginBtn, { backgroundColor: btnBg }]}>
        <Text style={styles.loginBtnText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------------- Screen ---------------- */

export default function LoginScreen() {
  const router = useRouter();
  const { unit } = useLocalSearchParams<{ unit?: string }>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const activeUnit = unit && (unit in UNITS) ? UNITS[unit as UnitKey] : null;

  /* ---------- LOGIN FORM VIEW (when ?unit= is passed) ---------- */
  if (activeUnit) {
    const isGold = activeUnit.accent === 'gold';
    const accentColor = isGold ? Colors.primary : Colors.purpleBorder;
    const btnBg = isGold ? Colors.primary : Colors.purple;

    return (
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.formContainer} showsVerticalScrollIndicator={false}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
              <Text style={styles.backText}>‹ Back</Text>
            </TouchableOpacity>

            <View style={styles.logoBoxSmall}>
              {logoSource ? (
                <Image source={logoSource} style={styles.logoSmall} contentFit="contain" />
              ) : (
                <VectorLogo />
              )}
            </View>

            <View style={[styles.badge, { borderColor: accentColor }]}>
              <Text style={[styles.badgeText, { color: accentColor }]}>{activeUnit.title}</Text>
            </View>

            <Text style={styles.formTitle}>Welcome back</Text>
            <Text style={styles.formSubtitle}>Log in to your {activeUnit.title} account</Text>

            <Text style={styles.label}>Email or Username</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder={activeUnit.placeholder}
              placeholderTextColor={Colors.textDim}
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={Colors.textDim}
              style={styles.input}
              secureTextEntry
            />

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.replace('/dashboard' as any)}
              style={[styles.formLoginBtn, { backgroundColor: btnBg }]}
            >
              <Text style={styles.loginBtnText}>Login</Text>
            </TouchableOpacity>

            <Text style={styles.footer}>© Toshconsult Technologies Inc</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  /* ---------- UNIT SELECTOR VIEW (default /login) ---------- */
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.logoBox}>
          {logoSource ? (
            <Image source={logoSource} style={styles.logo} contentFit="contain" transition={200} />
          ) : (
            <VectorLogo />
          )}
        </View>

        <Text style={styles.title}>
          Manage Your <Text style={styles.titleGold}>Sales</Text>
        </Text>
        <Text style={styles.subtitle}>Choose a business unit to log in.</Text>

        <View style={styles.row}>
          <UnitCard
            title="Tech Academy"
            accent="gold"
            icon="academy"
            onLogin={() => router.push('/login?unit=academy' as any)}
          />
          <UnitCard
            title="Ecommerce Business"
            accent="purple"
            icon="ecommerce"
            onLogin={() => router.push('/login?unit=ecommerce' as any)}
          />
        </View>

        <View style={styles.centerRow}>
          <UnitCard
            title="Software Development Service"
            accent="gold"
            icon="code"
            wide
            onLogin={() => router.push('/login?unit=software' as any)}
          />
        </View>

        <Text style={styles.footer}>© Toshconsult Technologies Inc</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Styles ---------------- */

const GAP = 16;
const SIDE = 20;
const CARD_WIDTH = (width - SIDE * 2 - GAP) / 2;
const WIDE_CARD_WIDTH = width - SIDE * 2 - 40;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },

  /* Selector layout */
  container: {
    paddingHorizontal: SIDE,
    paddingTop: 12,
    paddingBottom: 28,
    alignItems: 'center',
  },
  logoBox: {
    width: 190,
    height: 110,
    backgroundColor: '#0B0810',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    borderRadius: 8,
  },
  logo: { width: 170, height: 95 },
  vectorLogo: { alignItems: 'center', justifyContent: 'center' },
  vectorTosh: { color: Colors.magenta, fontSize: 18, fontWeight: '700', fontStyle: 'italic', marginTop: 2 },
  vectorTech: { color: Colors.primary, fontSize: 8, fontWeight: '600' },

  title: { color: Colors.text, fontSize: 28, fontWeight: '800', textAlign: 'center' },
  titleGold: { color: Colors.primary },
  subtitle: { color: Colors.textMuted, fontSize: 12, textAlign: 'center', marginTop: 8, marginBottom: 24 },

  row: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: GAP },
  centerRow: { width: '100%', alignItems: 'center', marginBottom: 28 },
  card: {
    width: CARD_WIDTH,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    minHeight: 196,
    justifyContent: 'space-between',
  },
  cardWide: { width: WIDE_CARD_WIDTH, minHeight: 196 },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  cardTitle: { color: Colors.text, fontSize: 15, fontWeight: '800', marginTop: 14, marginBottom: 14, lineHeight: 19 },
  loginBtn: { height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', width: '100%' },
  loginBtnText: { color: '#0D0B12', fontSize: 14, fontWeight: '800' },

  /* Form layout */
  formContainer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
  },
  backBtn: { alignSelf: 'flex-start', paddingVertical: 8, marginBottom: 10 },
  backText: { color: Colors.textMuted, fontSize: 14, fontWeight: '600' },
  logoBoxSmall: {
    width: 150,
    height: 85,
    backgroundColor: '#0B0810',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    borderRadius: 8,
    alignSelf: 'center',
  },
  logoSmall: { width: 130, height: 72 },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 18,
  },
  badgeText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4 },
  formTitle: { color: Colors.text, fontSize: 28, fontWeight: '800' },
  formSubtitle: { color: Colors.textMuted, fontSize: 13, marginTop: 6, marginBottom: 26 },
  label: { color: Colors.textMuted, fontSize: 12, fontWeight: '600', marginBottom: 6 },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    height: 50,
    paddingHorizontal: 14,
    color: Colors.text,
    fontSize: 14,
    marginBottom: 18,
  },
  formLoginBtn: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  footer: { color: Colors.textDim, fontSize: 10.5, letterSpacing: 0.4, marginTop: 24, textAlign: 'center' },
});