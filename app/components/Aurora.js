import { useEffect, useRef } from 'react';
import { View, Animated, Platform } from 'react-native';
import { useTheme, useStyles } from '../theme';
import { prefersReducedMotion } from '../layout';
import { useShell } from './Shell';

// Soft coloured glow behind the hero. Two radial blobs drift slowly; reduced motion keeps them still.
export default function Aurora() {
  const { colors } = useTheme();
  const s = useStyles(makeStyles);
  const drift = useRef(new Animated.Value(0)).current;
  const shell = useShell();
  // Scroll parallax: the glow moves at about two thirds of the page speed, so the page has depth.
  const lift = prefersReducedMotion() ? 0 : (shell?.scrollY ?? 0) * 0.35;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(drift, { toValue: 1, duration: 9000, useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(drift, { toValue: 0, duration: 9000, useNativeDriver: Platform.OS !== 'web' }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [drift]);

  const tx = drift.interpolate({ inputRange: [0, 1], outputRange: [-16, 16] });
  return (
    <View pointerEvents="none" aria-hidden style={s.layer}>
      <Animated.View style={[s.blob, s.primary, { backgroundImage: `radial-gradient(closest-side, ${colors.glowPrimary}, transparent)`, transform: [{ translateX: tx }, { translateY: lift }] }]} />
      <Animated.View style={[s.blob, s.secondary, { backgroundImage: `radial-gradient(closest-side, ${colors.glowSecondary}, transparent)`, transform: [{ translateX: Animated.multiply(tx, -1) }, { translateY: lift }] }]} />
    </View>
  );
}

const makeStyles = () => ({
  // No clipping: the blobs are sized as a share of the column so their soft edge fades out inside it.
  layer: { position: 'absolute', top: -120, left: 0, right: 0 },
  blob: { position: 'absolute', aspectRatio: 1 },
  primary: { width: '50%', left: '4%', top: 0 },
  secondary: { width: '44%', right: '4%', top: 60 },
});
