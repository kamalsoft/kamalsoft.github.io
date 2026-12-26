import { useEffect, useState } from 'react';
import { useWindowDimensions, Platform } from 'react-native';

// Breakpoints from styles.css: nav and drawer below 720px, two-column cards from 720px, three from 1024px.
// The first render (prerender and hydration) uses DEFAULT_WIDTH so both match; the real width applies after mount.
const DEFAULT_WIDTH = 1024;

export function useBreakpoint() {
  const dims = useWindowDimensions();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const width = mounted ? dims.width : DEFAULT_WIDTH;
  return { width, narrow: width < 720, wide: width >= 720, xwide: width >= 1024 };
}

export function prefersReducedMotion() {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
