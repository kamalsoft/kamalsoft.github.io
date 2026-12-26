import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, Platform, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, useStyles, font, glassStyle } from '../theme';
import { useBreakpoint, prefersReducedMotion } from '../layout';
import { SECTIONS, SOCIAL, EXTERNAL, PAGES, TOPICS } from '../content';
import SetupLoader from './SetupLoader';

const HEADER_OFFSET = 80;
// Header links. Emoji are decorative (aria-hidden); the label is the accessible name.
const NAV = [
  { id: 'work', label: 'Work', icon: '💼' },
  { id: 'projects', label: 'Products', icon: '🧩' },
  { id: 'skills', label: 'AI Skills', icon: '🤖' },
  { id: 'writing', label: 'Writing', icon: '✍️' },
  { id: 'stack', label: 'Technology', icon: '🛠️' },
];
// Offsets registered for scroll targets that are not page sections (wrapper, spacer, footer). They are never the current section.
const NON_SECTIONS = ['main', 'intro', 'footer'];
const CONTACT = { id: 'contact', label: 'Contact', icon: '📬' };

const ShellCtx = createContext(null);
export function useShell() {
  return useContext(ShellCtx);
}

// Page frame: progress bar, header, scrolling body, drawer, floating menu, back-to-top and footer.
// Home registers section offsets so in-page links scroll and the nav shows the section in view.
export default function Shell({ isHome = false, children }) {
  const { narrow, xwide } = useBreakpoint();
  const { mode, colors } = useTheme();
  const s = useStyles(makeStyles);
  const scrollRef = useRef(null);
  const offsets = useRef({});
  const [version, setVersion] = useState(0);
  const [active, setActive] = useState(isHome ? 'top' : '');
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [viewH, setViewH] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  // Header links: shrink to icons while scrolling down, expand when scrolling up or at the top.
  const [labelsShown, setLabelsShown] = useState(true);
  const lastY = useRef(0);
  const [skipFocused, setSkipFocused] = useState(false);

  // Web: glide to in-page targets and stop the page bouncing past its ends. Reduced motion gets instant movement.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const node = scrollRef.current?.getScrollableNode?.();
    if (!node) return;
    node.style.scrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    node.style.overscrollBehavior = 'contain';
  }, []);

  const register = useCallback((id, y) => {
    if (offsets.current[id] === y) return;
    offsets.current[id] = y;
    setVersion((v) => v + 1);
  }, []);
  const offsetOf = useCallback((id) => offsets.current[id], []);

  const scrollTo = useCallback((id) => {
    const y = id === 'top' ? 0 : offsets.current[id];
    setMenuOpen(false);
    if (y == null) return;
    scrollRef.current?.scrollTo({ y: Math.max(0, y - HEADER_OFFSET), animated: !prefersReducedMotion() });
  }, []);

  const onScroll = (e) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    const max = contentSize.height - layoutMeasurement.height;
    setProgress(max > 0 ? Math.min(1, contentOffset.y / max) : 0);
    setScrollY(contentOffset.y);
    const dy = contentOffset.y - lastY.current;
    lastY.current = contentOffset.y;
    if (contentOffset.y <= 120) setLabelsShown(true);
    else if (Math.abs(dy) > 4) setLabelsShown(dy < 0);
    setViewH(layoutMeasurement.height);
    if (!isHome) return;
    // The section whose top is nearest the upper third of the screen is the current one.
    const probe = contentOffset.y + layoutMeasurement.height * 0.35;
    let current = 'top';
    let best = -1;
    for (const [id, y] of Object.entries(offsets.current)) {
      if (NON_SECTIONS.includes(id)) continue;
      if (y <= probe && y > best) { best = y; current = id; }
    }
    setActive(current);
  };

  // Escape closes the drawer (web keyboard behaviour).
  useEffect(() => {
    if (Platform.OS !== 'web' || !menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Past the first screen: the desktop nav hides and the floating menu and back-to-top appear (as in styles.css).
  const pastFold = viewH > 0 && scrollY > viewH;
  const showFab = true;
  // Labels need room: shown on laptop and wider, otherwise the header is icons only.
  const showLabels = labelsShown && xwide;

  const value = { isHome, active, register, offsetOf, scrollTo, scrollY, viewH, version };
  return (
    <ShellCtx.Provider value={value}>
      <View style={s.root}>
        <SetupLoader />
        <Pressable
          onPress={() => scrollTo('main')}
          onFocus={() => setSkipFocused(true)}
          onBlur={() => setSkipFocused(false)}
          accessibilityRole="link"
          style={[s.skip, skipFocused && s.skipFocused]}
        >
          <Text style={s.skipText}>Skip to content</Text>
        </Pressable>

        <View style={s.progressTrack} pointerEvents="none">
          <LinearGradient
            colors={[colors.accentStart, colors.accentMid, colors.accentEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[s.progressBar, { width: `${progress * 100}%` }]}
          />
        </View>

        <View style={[s.header, narrow && s.headerNarrow]}>
          <View style={s.headerStart}>
            <View style={s.frame}>
              {/* data-native: a plain link, so the page reloads fully instead of dissolving. */}
              <Text href="/" dataSet={{ native: 'true' }} accessibilityRole="link" accessibilityLabel="KK, Kamaleshwaran Kothandan, home" style={s.wordmark}>KK</Text>
            </View>
          </View>
          {!narrow && (
            <View accessibilityRole="navigation" accessibilityLabel="Main" style={s.nav}>
              {NAV.map((n) => (
                <SectionLink key={n.id} id={n.id} accessibilityLabel={n.label} style={[s.navLink, !showLabels && s.navLinkIcon]} activeStyle={s.navLinkActive}>
                  <Text aria-hidden style={[s.navIcon, showLabels && s.navIconGap]}>{n.icon}</Text>
                  {showLabels && <Text style={s.navText}>{n.label}</Text>}
                </SectionLink>
              ))}
              <SectionLink id={CONTACT.id} accessibilityLabel={CONTACT.label} style={[s.cta, !showLabels && s.navLinkIcon]}>
                <Text aria-hidden style={[s.navIcon, showLabels && s.navIconGap]}>{CONTACT.icon}</Text>
                {showLabels && <Text style={s.ctaText}>{CONTACT.label}</Text>}
              </SectionLink>
            </View>
          )}
          <View style={s.headerEnd}>
            <ThemeToggle compact />
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          onScroll={onScroll}
          onLayout={(e) => setViewH(e.nativeEvent.layout.height)}
          scrollEventThrottle={16}
          style={s.scroll}
          contentContainerStyle={s.content}
        >
          <View nativeID="main" onLayout={(e) => register('main', e.nativeEvent.layout.y)}>{children}</View>
          <Footer />
        </ScrollView>

        {showFab && (
          <Pressable
            onPress={() => setMenuOpen((o) => !o)}
            accessibilityRole="button"
            accessibilityLabel={menuOpen ? 'Close menu' : 'Open menu'}
            accessibilityState={{ expanded: menuOpen }}
            style={s.fab}
          >
            <View style={[s.fabBar, menuOpen && s.fabBarTop]} />
            <View style={[s.fabBar, menuOpen && s.fabBarBottom]} />
          </Pressable>
        )}

        {pastFold && (
          <Pressable onPress={() => scrollTo('top')} accessibilityRole="button" accessibilityLabel="Back to top" style={s.toTop}>
            <Text style={s.toTopGlyph}>↑</Text>
          </Pressable>
        )}

        {menuOpen && (
          <View style={s.drawer} accessibilityLabel="Menu">
            <Pressable style={s.scrim} onPress={() => setMenuOpen(false)} accessibilityLabel="Close menu" />
            <View style={s.panel}>
              <Text style={s.panelLabel}>Sections</Text>
              {SECTIONS.map((l) => (
                <SectionLink key={l.id} id={l.id} style={s.panelLink}>{l.label}</SectionLink>
              ))}
              <Text style={[s.panelLabel, s.panelSpaced]}>Pages</Text>
              {PAGES.map((p) => (
                <Text key={p.href} href={p.href} style={s.panelLink}>{p.label}</Text>
              ))}
              <Text style={[s.panelLabel, s.panelSpaced]}>Topics</Text>
              {TOPICS.map((p) => (
                <Text key={p.href} href={p.href} style={s.panelLink}>{p.label}</Text>
              ))}
              <View style={s.panelSpaced}>
                <ThemeToggle />
              </View>
            </View>
          </View>
        )}
      </View>
    </ShellCtx.Provider>
  );
}

// In-page link: scrolls on the home page, links to /#id from other pages. Keeps a real href for crawlers.
export function SectionLink({ id, href, children, style, activeStyle, accessibilityLabel }) {
  const shell = useShell();
  const isHome = !!shell?.isHome;
  const target = href || (isHome ? `#${id}` : `/#${id}`);
  const isActive = isHome && shell.active === id;
  return (
    <Text
      href={target}
      accessibilityLabel={accessibilityLabel}
      aria-current={isActive ? 'true' : undefined}
      onPress={(e) => {
        if (isHome && !href) {
          e?.preventDefault?.();
          shell.scrollTo(id);
        }
      }}
      style={[style, isActive && activeStyle]}
    >
      {children}
    </Text>
  );
}

export function ThemeToggle({ compact = false }) {
  const { mode, choose } = useTheme();
  const s = useStyles(makeSwitchStyles);
  const opts = [
    { value: 'light', glyph: '☀️', label: 'Light mode' },
    { value: 'dark', glyph: '🌙', label: 'Dark mode' },
  ];
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Colour mode" style={[s.switch, compact && s.switchCompact]}>
      {opts.map((o) => {
        const on = mode === o.value;
        return (
          <Pressable
            key={o.value}
            onPress={() => choose(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            accessibilityLabel={o.label}
            style={[s.opt, on && s.optOn]}
          >
            <Text style={s.glyph}>{o.glyph}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeSwitchStyles = (c) => ({
  switch: { flexDirection: 'row', alignItems: 'center', gap: 2, padding: 3, borderRadius: 999, backgroundColor: c.bgSecondary, alignSelf: 'flex-start' },
  switchCompact: { marginLeft: 'auto' },
  opt: { minWidth: 40, minHeight: 36, paddingHorizontal: 10, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  optOn: { backgroundColor: c.surface, boxShadow: '0 1px 2px rgba(0,0,0,0.08)' },
  glyph: { fontSize: 16, lineHeight: 20 },
});

// Footer lives inside the page so the copyright and socials appear on every route.
// It rises slightly as it comes into view (the parallax from app.js).
function Footer() {
  const s = useStyles(makeStyles);
  const { colors } = useTheme();
  const shell = useShell();
  let lift = 0;
  if (shell) {
    const top = (shell.offsetOf('footer') ?? 0) - shell.scrollY;
    const p = shell.viewH > 0 ? Math.min(1, Math.max(0, (shell.viewH - top) / shell.viewH)) : 1;
    lift = -24 * (1 - p);
  }
  return (
    <View
      accessibilityRole="contentinfo"
      onLayout={(e) => shell?.register('footer', e.nativeEvent.layout.y)}
      style={[s.footer, { transform: [{ translateY: lift }] }]}
    >
      <View style={s.pills}>
        {SOCIAL.map((x) => (
          <Text key={x.label} href={x.href} hrefAttrs={EXTERNAL} style={s.pill}>{x.label}</Text>
        ))}
      </View>
      <Text style={s.copy}>
        <Text href="mailto:kamalsoft@gmail.com" style={s.copyLink}>kamalsoft@gmail.com</Text> © {new Date().getFullYear()}
      </Text>
    </View>
  );
}

const makeStyles = (c) => ({
  root: { flex: 1, backgroundColor: c.bg },
  skip: { position: 'absolute', left: -9999, top: 8, zIndex: 80, backgroundColor: c.surface, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  skipFocused: { left: 16 },
  skipText: { fontFamily: font.sans, fontSize: 14, color: c.text },
  progressTrack: { position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 50 },
  progressBar: { height: 2 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 24, paddingVertical: 20, paddingHorizontal: 24, position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30, ...glassStyle(c) },
  headerNarrow: { paddingRight: 96 },
  headerStart: { flex: 1, alignItems: 'flex-start' },
  headerEnd: { flex: 1, alignItems: 'flex-end' },
  frame: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center' },
  wordmark: { fontFamily: font.displayBold, fontSize: 15, color: c.text, letterSpacing: -0.4 },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  navLink: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, fontFamily: font.sans, fontSize: 15, color: c.textSecondary },
  navLinkIcon: { paddingHorizontal: 9 },
  navIcon: { fontSize: 16, lineHeight: 20 },
  navIconGap: { marginRight: 6 },
  navText: { fontFamily: font.sans, fontSize: 15, color: c.textSecondary },
  navLinkActive: { backgroundColor: c.primarySoft, color: c.text, fontWeight: '700' },
  cta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginLeft: 8, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: c.primary },
  ctaText: { fontFamily: font.sans, fontSize: 14, fontWeight: '700', color: c.onPrimary },
  scroll: { flex: 1 },
  content: { paddingTop: 84, paddingBottom: 0 },
  themeBtn: { minWidth: 44, minHeight: 44, ...glassStyle(c), borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  themeBtnCompact: { marginLeft: 'auto' },
  themeGlyph: { fontSize: 18, color: c.text },
  fab: { position: 'absolute', bottom: 20, left: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: c.primary, boxShadow: `inset 0 1px 0 ${c.glassEdge}, 0 14px 28px -12px ${c.glassShadow}`, alignItems: 'center', justifyContent: 'center', gap: 8, zIndex: 60 },
  fabBar: { width: 22, height: 2, backgroundColor: c.onPrimary, borderRadius: 1 },
  fabBarTop: { transform: [{ translateY: 5 }, { rotate: '45deg' }] },
  fabBarBottom: { transform: [{ translateY: -5 }, { rotate: '-45deg' }] },
  toTop: { position: 'absolute', right: 20, bottom: 20, width: 48, height: 48, borderRadius: 24, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center', zIndex: 60 },
  toTopGlyph: { fontSize: 20, color: c.onPrimary, fontWeight: '700' },
  drawer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 70, flexDirection: 'row', justifyContent: 'flex-start' },
  scrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)' },
  panel: { width: '82%', maxWidth: 340, ...glassStyle(c), paddingTop: 100, paddingHorizontal: 24, paddingBottom: 32, gap: 6 },
  panelLabel: { fontFamily: font.displayBold, fontSize: 12, color: c.textMuted, textTransform: 'uppercase' },
  panelSpaced: { marginTop: 20 },
  panelLink: { fontFamily: font.sans, fontSize: 18, color: c.text, paddingVertical: 6 },
  footer: { paddingHorizontal: 24, paddingVertical: 40, backgroundColor: c.bgSecondary, gap: 16, alignItems: 'center', marginTop: 48, position: 'relative' },
  footerRule: { position: 'absolute', top: 0, left: 0, right: 0, height: 2 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  pill: { fontFamily: font.sans, fontSize: 15, color: c.text, ...glassStyle(c), borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  copy: { fontFamily: font.sans, fontSize: 14, color: c.textSecondary },
  copyLink: { color: c.text },
});
