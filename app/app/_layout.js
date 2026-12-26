import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { ThemeProvider, FONT_FILES } from '../theme';
import PageTransition from '../components/PageTransition';

// Site icons (files in public/). The build adds them to each page; this adds any that are missing
// (the dev server serves no icon links), so the icon shows in both.
const ICONS = [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
];

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    for (const icon of ICONS) {
      if (document.head.querySelector(`link[rel="${icon.rel}"][href="${icon.href}"]`)) continue;
      const link = document.createElement('link');
      Object.entries(icon).forEach(([k, v]) => link.setAttribute(k, v));
      document.head.appendChild(link);
    }
  }, []);
  // Fonts load on the client. Prerendered HTML uses the system fallback until they arrive, so text is never blank.
  useFonts(FONT_FILES);
  return (
    <ThemeProvider>
      <PageTransition>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }} />
      </PageTransition>
    </ThemeProvider>
  );
}
