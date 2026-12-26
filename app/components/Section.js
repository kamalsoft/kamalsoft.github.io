import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, View } from 'react-native';
import { useStyles } from '../theme';
import { useShell } from './Shell';
import { useBreakpoint, prefersReducedMotion } from '../layout';

// A page section: registers its offset for in-page links and the active-section highlight.
// Below the fold, it fades and rises into place once (app.js scroll reveal). Reduced motion: no reveal.
export default function Section({ id, alt = false, children, style }) {
  const shell = useShell();
  const { narrow } = useBreakpoint();
  const s = useStyles(makeStyles);
  const anim = useRef(new Animated.Value(1)).current;
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(true);
  const [hover, setHover] = useState(false);
  const live = hover && !prefersReducedMotion();
  // Home page focus: the section in view stays sharp; the ones before and after it are dimmed and blurred.
  const dimmed = !!shell?.isHome && shell.active !== id && !prefersReducedMotion();

  // Prerender and hydration both start visible. After mount, sections below the fold wait for scroll.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    setShown(false);
    anim.setValue(0);
    setArmed(true);
  }, [anim]);

  useEffect(() => {
    if (!armed || shown || !shell) return;
    const off = shell.offsetOf(id);
    if (off != null && shell.viewH > 0 && off < shell.scrollY + shell.viewH * 0.94) {
      setShown(true);
      Animated.timing(anim, { toValue: 1, duration: 600, useNativeDriver: Platform.OS !== 'web' }).start();
    }
  }, [armed, shown, shell, shell?.scrollY, shell?.viewH, shell?.version, id, anim]);

  return (
    <Animated.View
      nativeID={id}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onLayout={(e) => shell?.register(id, e.nativeEvent.layout.y)}
      style={[
        s.section,
        narrow && s.sectionNarrow,
        alt && s.alt,
        style,
        { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] },
      ]}
    >
      <View pointerEvents="none" aria-hidden style={[s.glow, { opacity: live ? 1 : 0 }]} />
      <Animated.View style={[s.inner, live && s.lift, dimmed && s.dimmed]}>{children}</Animated.View>
    </Animated.View>
  );
}

const makeStyles = (c) => ({
  section: { paddingVertical: 128, paddingHorizontal: 40, width: '100%' },
  sectionNarrow: { paddingVertical: 88, paddingHorizontal: 20 },
  alt: {},
  inner: { width: '100%', maxWidth: 1280, alignSelf: 'center', position: 'relative', transitionProperty: 'transform, opacity, filter', transitionDuration: '400ms' },
  dimmed: { opacity: 0.4, filter: 'blur(3px)' },
  glow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, transitionProperty: 'opacity', transitionDuration: '500ms', backgroundImage: `radial-gradient(ellipse at 30% 40%, ${c.glowPrimary}, transparent 65%)` },
  lift: { transform: [{ translateY: -4 }] },
});
