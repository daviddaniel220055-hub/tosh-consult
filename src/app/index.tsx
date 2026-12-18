// src/app/index.tsx
import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

const { width } = Dimensions.get('window');

// Try to load real logo; fallback if missing
let logoSource: any = null;
try {
  logoSource = require('../../assets/images/toshconsult-logo.png');
} catch (e) {
  logoSource = null;
}

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login' as any);
    }, 2500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.root}>
      {/* Top-right purple glow */}
      <LinearGradient
        colors={['transparent', 'rgba(80, 25, 130, 0.55)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.7 }}
        style={[styles.glow, styles.glowTopRight]}
      />

      {/* Bottom-left warm gold glow */}
      <LinearGradient
        colors={['rgba(120, 85, 10, 0.55)', 'transparent']}
        start={{ x: 0, y: 1 }}
        end={{ x: 0.8, y: 0.1 }}
        style={[styles.glow, styles.glowBottomLeft]}
      />

      {/* Center content */}
      <View style={styles.center}>
        {logoSource ? (
          <Image
            source={logoSource}
            style={styles.logo}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.logoFallback}>
            <View style={styles.diamond}>
              <Text style={styles.diamondText}>◇</Text>
            </View>
            <Text style={styles.logoTosh}>Toshconsult</Text>
            <Text style={styles.logoTech}>Technologies Inc.</Text>
          </View>
        )}

        <Text style={styles.tagline}>MANAGE YOUR SALES</Text>
      </View>

      {/* Bottom loader area */}
      <View style={styles.bottom}>
        <View style={styles.goldLine} />
        <Text style={styles.loadingText}>Loading your workspace...</Text>
        <Text style={styles.copy}>© Toshconsult Technologies Inc</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0B0810',
    overflow: 'hidden',
  },

  // Background glows
  glow: {
    position: 'absolute',
    width: width * 1.3,
    height: width * 1.3,
    borderRadius: width,
  },
  glowTopRight: {
    top: -width * 0.75,
    right: -width * 0.55,
  },
  glowBottomLeft: {
    bottom: -width * 0.75,
    left: -width * 0.55,
  },

  // Center logo block
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
  },
  logo: {
    width: 210,
    height: 130,
    marginBottom: 42,
  },
  logoFallback: {
    alignItems: 'center',
    marginBottom: 42,
  },
  diamond: {
    marginBottom: 6,
  },
  diamondText: {
    color: Colors.primary,
    fontSize: 54,
    fontWeight: '800',
  },
  logoTosh: {
    color: Colors.magenta,
    fontSize: 30,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  logoTech: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },

  // Tagline
  tagline: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 3,
  },

  // Bottom area
  bottom: {
    paddingHorizontal: 32,
    paddingBottom: 34,
    alignItems: 'center',
  },
  goldLine: {
    width: '72%',
    height: 3,
    backgroundColor: Colors.primaryBright,
    borderRadius: 2,
    marginBottom: 16,
  },
  loadingText: {
    color: Colors.textMuted,
    fontSize: 12,
    marginBottom: 34,
  },
  copy: {
    color: Colors.textDim,
    fontSize: 10.5,
    letterSpacing: 0.4,
  },
});