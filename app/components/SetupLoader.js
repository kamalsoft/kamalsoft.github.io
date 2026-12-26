import { useEffect, useRef, useState } from 'react';
import { View, Text, Platform } from 'react-native';
import { useStyles, useTheme, font } from '../theme';
import { prefersReducedMotion } from '../layout';

// Loading screen for every full page load (the KK link and typed URLs reload the page).
// It stays up until the page and fonts are ready, but never shorter than MIN_MS (no flicker)
// and never longer than MAX_MS (the page is never held back). A click or key press skips it.
const MIN_MS = 800;
const MAX_MS = 2400;
const TICK_MS = 40;
const FADE_MS = 360;
const NAME_EVERY = 5;   // ticks per language (about 200 ms)
const GLOW_MS = 1100;   // one half of the glowing border's pulse
// The name cycles through these while loading and settles on the full name when ready.
// Transliterations of 'Kamalesh': check before publishing.
const NAMES = [
  'Kamalesh', 'கமலேஷ்', 'कमलेश', 'కమలేష్', 'কমলেশ', 'കമലേഷ്',
  'カマレッシュ', '카말레시', '卡马莱什', 'كامالش', 'Камалеш',
];
const FULL_NAME = 'Kamaleshwaran Kothandan';

// Shown on the first load in a browser tab only. Reloads and page links in the same tab do not replay it.
const PLAYED_KEY = 'setup-loader-played';
const alreadyPlayed = () => { try { return sessionStorage.getItem(PLAYED_KEY) === '1'; } catch (e) { return false; } };
const markPlayed = () => { try { sessionStorage.setItem(PLAYED_KEY, '1'); } catch (e) { /* storage blocked: plays on each load */ } };

export default function SetupLoader() {
  const s = useStyles(makeStyles);
  const { colors } = useTheme();
  // 'idle' on the server and the first client render, so prerendered HTML matches hydration.
  const [phase, setPhase] = useState('idle');
  const [nameIdx, setNameIdx] = useState(0);
  const [settled, setSettled] = useState(false);
  const [entered, setEntered] = useState(false);
  const [glowOn, setGlowOn] = useState(false);
  const finish = useRef(() => {});

  useEffect(() => {
    if (alreadyPlayed()) return undefined;
    markPlayed();
    setPhase('show');
    const reduce = prefersReducedMotion();
    const started = Date.now();
    let ready = false;
    let done = false;
    let ticks = 0;

    // Ready when the window has loaded and the fonts are in; never later than MAX_MS.
    const loaded = new Promise((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', () => res(), { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([Promise.all([loaded, fonts]), new Promise((res) => setTimeout(res, MAX_MS))])
      .then(() => { ready = true; });

    const end = () => {
      if (done) return;
      done = true;
      clearInterval(timer);
      setSettled(true);
      setTimeout(() => setPhase('fading'), reduce ? 0 : 200);
      setTimeout(() => setPhase('done'), reduce ? 0 : 200 + FADE_MS);
    };
    finish.current = end;

    const timer = setInterval(() => {
      ticks += 1;
      if (ticks % NAME_EVERY === 0) setNameIdx((i) => (i + 1) % NAMES.length);
      if (ready && Date.now() - started >= MIN_MS) end();
    }, TICK_MS);

    // The strip's glowing border breathes between two strengths; it stays still under reduced motion.
    const glow = reduce ? null : setInterval(() => setGlowOn((g) => !g), GLOW_MS);

    // Keyboard users can skip too.
    const onKey = () => end();
    if (Platform.OS === 'web') document.addEventListener('keydown', onKey, { once: true });

    const enter = setTimeout(() => setEntered(true), 30);
    return () => {
      clearInterval(timer);
      if (glow) clearInterval(glow);
      clearTimeout(enter);
      if (Platform.OS === 'web') document.removeEventListener('keydown', onKey);
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;
  const fading = phase === 'fading';
  const name = settled ? FULL_NAME : NAMES[nameIdx];
  // Glow uses the accent colours so the border reads as lit in both themes.
  const glowShadow = glowOn
    ? `0 0 16px 2px ${colors.accentMid}, 0 0 40px 8px ${colors.accentStart}`
    : `0 0 8px 1px ${colors.accentMid}`;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading the portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={settled ? 100 : 0}
      accessibilityLiveRegion="polite"
      onStartShouldSetResponder={() => true}
      onResponderRelease={() => finish.current()}
      style={[s.layer, fading && s.fading]}
    >
      <View style={s.glow} pointerEvents="none" />
      <View style={[s.stack, entered && s.stackIn]}>
        <View style={s.frame}>
          <Text style={s.mark}>KK</Text>
        </View>
        <View style={[s.strip, { boxShadow: glowShadow }]}>
          <View style={s.stripInner}>
            <Text style={s.name}>{name}</Text>
          </View>
        </View>
        <Text style={s.hint}>Press any key to skip</Text>
      </View>
    </View>
  );
}

const makeStyles = (c) => ({
  layer: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
    alignItems: 'center', justifyContent: 'center', backgroundColor: c.bg,
    transitionProperty: 'opacity', transitionDuration: '360ms',
  },
  fading: { opacity: 0 },
  glow: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundImage: `radial-gradient(ellipse at 50% 42%, ${c.glowPrimary}, transparent 60%)`,
  },
  stack: {
    alignItems: 'center', width: 360, maxWidth: '90%', gap: 26,
    opacity: 0, transform: [{ translateY: 8 }],
    transitionProperty: 'opacity, transform', transitionDuration: '500ms',
  },
  stackIn: { opacity: 1, transform: [{ translateY: 0 }] },
  frame: {
    width: 64, height: 64, borderRadius: 18, borderWidth: 1, borderColor: c.border,
    backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center',
  },
  mark: { fontFamily: font.displayBold, fontSize: 22, color: c.text, letterSpacing: -0.4 },
  // Horizontal strip: a gradient frame (the glowing border) around a surface that holds the name.
  strip: {
    width: '100%', height: 76, borderRadius: 20, padding: 1.5,
    backgroundImage: `linear-gradient(90deg, ${c.accentStart}, ${c.accentMid}, ${c.accentEnd})`,
    transitionProperty: 'box-shadow', transitionDuration: `${GLOW_MS}ms`,
  },
  stripInner: {
    flex: 1, borderRadius: 18.5, backgroundColor: c.surface,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20,
  },
  name: {
    fontFamily: font.displayBold, fontSize: 24, lineHeight: 32, color: c.text,
    textAlign: 'center', letterSpacing: -0.3,
  },
  hint: { fontFamily: font.sans, fontSize: 12, color: c.textMuted },
});
