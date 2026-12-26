import { useEffect, useRef } from 'react';
import { Animated, Platform } from 'react-native';
import { router, usePathname } from 'expo-router';
import { prefersReducedMotion } from '../layout';

const LEAVE_MS = 220;
const ENTER_MS = 420;

// Dissolve between pages. The outgoing page fades out, then the route changes and the new page fades in.
// Opacity only: a transform would break position: fixed (header, menu button) inside the page.
// The first render is never animated, so prerendered HTML is fully visible without JavaScript.
export default function PageTransition({ children }) {
  const pathname = usePathname();
  const opacity = useRef(new Animated.Value(1)).current;
  const mounted = useRef(false);

  // New page: start transparent and dissolve in (instant under reduced motion).
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (prefersReducedMotion()) { opacity.setValue(1); return; }
    opacity.setValue(0);
    Animated.timing(opacity, { toValue: 1, duration: ENTER_MS, useNativeDriver: false }).start();
  }, [pathname, opacity]);

  // Internal link clicks: fade the current page out, then navigate client-side.
  // Hash links, new-tab links, downloads and modified clicks keep their normal browser behaviour.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-native')) return;
      let url;
      try { url = new URL(a.href); } catch (err) { return; }
      if (url.origin !== window.location.origin || url.hash || url.pathname === window.location.pathname) return;
      e.preventDefault();
      e.stopPropagation();
      const go = () => router.push(url.pathname);
      if (prefersReducedMotion()) { go(); return; }
      Animated.timing(opacity, { toValue: 0, duration: LEAVE_MS, useNativeDriver: false }).start(go);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [opacity]);

  return <Animated.View style={{ flex: 1, opacity }}>{children}</Animated.View>;
}
