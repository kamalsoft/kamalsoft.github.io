import { useEffect, useState } from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import Section from './Section';
import { Btn } from './ui';
import { useShell } from './Shell';
import { useStyles, font } from '../theme';
import Aurora from './Aurora';
import { useBreakpoint, prefersReducedMotion } from '../layout';
import { SOCIAL, EXTERNAL } from '../content';

// Role lines from app.js. The first line is shown on prerender; the rest type in after load.
const ROLE_LINES = [
  'Forward Deployed Engineer · Principal Systems Engineer · Open-Source AI Builder',
  'Enterprise modernization',
  'Building local-first AI',
  'Engineering edge systems',
];

function useRoleText() {
  const [text, setText] = useState(ROLE_LINES[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let line = 0;
    let pos = ROLE_LINES[0].length;
    let deleting = true;
    let timer;
    const step = () => {
      const full = ROLE_LINES[line];
      if (deleting) {
        pos -= 1;
        setText(full.slice(0, pos));
        if (pos === 0) { deleting = false; line = (line + 1) % ROLE_LINES.length; timer = setTimeout(step, 30); return; }
        timer = setTimeout(step, 30);
      } else {
        pos += 1;
        setText(ROLE_LINES[line].slice(0, pos));
        if (pos === ROLE_LINES[line].length) { deleting = true; timer = setTimeout(step, 2600); }
        else timer = setTimeout(step, 60);
      }
    };
    timer = setTimeout(step, 2600);
    return () => clearTimeout(timer);
  }, []);
  return text;
}

// Product tags, copied from the Products section.
const TAGS = ['Rust, C++ and .NET integration', 'HTTP, MCP and gRPC', 'Local-first file workspace', 'On-device AI assistant'];

export default function Hero() {
  const { width } = useBreakpoint();
  const s = useStyles(makeStyles);
  const role = useRoleText();
  const shell = useShell();
  const { height } = useWindowDimensions();
  // Scroll: the intro text softens and drifts up slightly as the first screen leaves.
  const y = prefersReducedMotion() ? 0 : (shell?.scrollY ?? 0);
  const fade = { opacity: Math.max(0, 1 - y / 520), transform: [{ translateY: y * 0.12 }] };
  const h1Size = Math.min(104, Math.max(42, width * 0.08));
  return (
    <Section id="top" style={s.hero}>
      <Aurora />
      <View style={[s.content, fade, { minHeight: height - 84, justifyContent: 'center', paddingBottom: 48 }]}>
        <View style={s.textCol}>
          <Text accessibilityRole="header" aria-level="1" style={[s.h1, { fontSize: h1Size, lineHeight: h1Size * 1.02 }]}>
            Kamaleshwaran Kothandan
          </Text>
          <Text style={s.role} accessibilityLiveRegion="off">{role}</Text>
          <Text style={s.lede}>
            I embed at the intersection of enterprise reality and applied AI, turning ambiguous operational problems into resilient, governed, production-ready software that runs securely on cloud, on-prem, or edge hardware.
          </Text>
          <View style={s.tags}>
            {TAGS.map((t, i) => (
              <View key={t} style={s.card}>
                <Text style={s.cardIdx}>{String(i + 1).padStart(2, '0')}</Text>
                <Text style={s.cardText}>{t}</Text>
              </View>
            ))}
          </View>
          <View style={s.actions}>
            <Btn id="work" primary>See the work</Btn>
            <Btn id="skills">AI Skills</Btn>
            <Btn id="writing">Writing</Btn>
            <Btn id="contact">Contact</Btn>
          </View>
        </View>
      </View>
    </Section>
  );
}

const makeStyles = (c) => ({
  hero: { position: 'relative' },
  textCol: { maxWidth: 1040 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 36 },
  card: { flexGrow: 1, flexBasis: 200, minWidth: 180, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderRadius: 12, padding: 18 },
  cardIdx: { fontFamily: font.displayBold, fontSize: 12, color: c.textMuted, marginBottom: 10 },
  cardText: { fontFamily: font.sans, fontSize: 16, lineHeight: 22, color: c.text },
  content: { position: 'relative', zIndex: 1 },
  h1: { fontFamily: font.displayBold, letterSpacing: -1.2, color: c.text, marginBottom: 16 },
  role: { fontFamily: font.displayBold, fontSize: 20, color: c.textSecondary, marginBottom: 20 },
  lede: { fontFamily: font.sans, fontSize: 22, lineHeight: 34, color: c.textSecondary, maxWidth: 760, marginBottom: 36 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  social: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, marginTop: 28 },
  socialLink: { fontFamily: font.sans, fontSize: 14, color: c.text, textDecorationLine: 'underline' },
});
