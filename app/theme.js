// Colour tokens copied from styles.css (:root light block and [data-theme="dark"]).
// Light is the default; the visitor's choice is stored under localStorage "theme" only.
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { StyleSheet } from 'react-native';

export const LIGHT = {
  bg: '#FAF9F6',
  bgSecondary: '#F3F1EC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  border: '#E2E0D8',
  text: '#111111',
  textSecondary: '#4A4A46',
  textMuted: '#787772',
  primary: '#111111',
  primaryHover: '#2B2B28',
  primarySoft: '#E8F5EC',
  secondary: '#16A34A',
  link: '#111111',
  focus: '#111111',
  onPrimary: '#FAF9F6',
  success: '#16A34A',
  warning: '#B45309',
  danger: '#B91C1C',
  accentStart: '#FF4D00',
  accentMid: '#FF7A3D',
  accentEnd: '#FFB37A',
  glowPrimary: 'rgba(17, 17, 17, 0.06)',
  glowSecondary: 'rgba(22, 163, 74, 0.08)',
  cardShadow: 'rgba(17, 17, 17, 0.08)',
  glassFill: 'rgba(255, 255, 255, 0.72)',
  glassEdge: 'rgba(255, 255, 255, 0.95)',
  glassShadow: 'rgba(17, 17, 17, 0.12)',
  postit: '#FFF3A1',
  postitInk: '#2B2608',
  postitBorder: '#E6D56C',
  signal: '#FF4D00',
};

export const DARK = {
  bg: '#0C0C0C',
  bgSecondary: '#1E1E1E',
  surface: '#141414',
  surfaceElevated: '#1E1E1E',
  border: '#2A2A28',
  text: '#F5F5F2',
  textSecondary: '#B4B4AE',
  textMuted: '#7A7A74',
  primary: '#F5F5F2',
  primaryHover: '#FFFFFF',
  primarySoft: '#11291B',
  secondary: '#22C55E',
  link: '#F5F5F2',
  focus: '#F5F5F2',
  onPrimary: '#0C0C0C',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  accentStart: '#FF4D00',
  accentMid: '#FF7A3D',
  accentEnd: '#FFB37A',
  glowPrimary: 'rgba(245, 245, 242, 0.05)',
  glowSecondary: 'rgba(34, 197, 94, 0.08)',
  cardShadow: 'rgba(0, 0, 0, 0.5)',
  glassFill: 'rgba(20, 20, 20, 0.75)',
  glassEdge: 'rgba(255, 255, 255, 0.08)',
  glassShadow: 'rgba(0, 0, 0, 0.5)',
  postit: '#FFE600',
  postitInk: '#0C0C0C',
  postitBorder: '#CCB800',
  signal: '#FF4D00',
};

// Liquid Glass surface: translucent fill, background blur, a light top edge and a soft lift. Used on floating surfaces.
export const glassStyle = (c) => ({
  backgroundColor: c.glassFill,
  backdropFilter: 'blur(22px) saturate(170%)',
  boxShadow: `inset 0 1px 0 ${c.glassEdge}, 0 18px 40px -18px ${c.glassShadow}`,
});

// Self-hosted fonts from the Editorial Paper preview: Plus Jakarta Sans for headings, Inter for body.
export const font = {
  display: 'PlusJakartaSans-Bold',
  displayBold: 'PlusJakartaSans-ExtraBold',
  sans: 'Inter-Regular',
};

export const FONT_FILES = {
  'PlusJakartaSans-Bold': require('./assets/fonts/PlusJakartaSans-Bold.woff2'),
  'PlusJakartaSans-ExtraBold': require('./assets/fonts/PlusJakartaSans-ExtraBold.woff2'),
  'Inter-Regular': require('./assets/fonts/Inter-Regular.woff2'),
};

const ThemeCtx = createContext({ mode: 'light', colors: LIGHT, toggle: () => {}, choose: () => {} });

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');

  // Apply the saved choice after mount. Prerendered HTML is always light.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') setMode(saved);
    } catch (e) { /* storage blocked: light for this visit */ }
  }, []);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: lasts for this visit */ }
      return next;
    });
  }, []);

  // Choose a mode directly (the light / dark switch).
  const choose = useCallback((next) => {
    setMode(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: lasts for this visit */ }
  }, []);

  const value = useMemo(() => ({ mode, colors: mode === 'dark' ? DARK : LIGHT, toggle, choose }), [mode, toggle, choose]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}

// Build a StyleSheet from the current colours. Pass a module-level factory so the memo key is stable.
export function useStyles(factory) {
  const { colors } = useContext(ThemeCtx);
  return useMemo(() => StyleSheet.create(factory(colors)), [colors, factory]);
}
