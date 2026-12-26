import { View, Text } from 'react-native';
import Section from './Section';
import Card from './Card';
import { Kicker, Heading, Lede, Btn } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';

// Text and links copied verbatim from index.html #work.
const PRODUCTS = [
  {
    name: 'Resonique',
    description: 'A high-performance, local-first vector engine and client/server suite for low-latency semantic search and private AI workloads.',
    meta: ['Rust, C++ and .NET integration', 'HTTP, MCP and gRPC'],
    actions: [
      { label: 'Live site', href: 'https://resoniqueai.vercel.app', primary: true },
      { label: 'Server repo', href: 'https://github.com/kamalsoft/resonique-server' },
    ],
  },
  {
    name: 'Cloud Compass',
    description: 'One calm workspace for Google Drive, OneDrive and Dropbox. Browse, search and organize files across accounts, with every change gated behind explicit human approval. The AI assistant runs directly on-device.',
    meta: ['Local-first file workspace', 'On-device AI assistant'],
    actions: [{ label: 'Demo site', href: 'https://cloudcompass-five.vercel.app/welcome', primary: true }],
  },
];

export default function Work() {
  const { wide } = useBreakpoint();
  const s = useStyles(makeStyles);
  return (
    <Section id="work">
      <Kicker>Products</Kicker>
      <Heading nativeID="work-title">Recent work</Heading>
      <Lede>Two open-source products designed to keep data and control on the user's side.</Lede>
      <View style={[s.grid, wide && s.gridWide]}>
        {PRODUCTS.map((p) => (
          <Card key={p.name} style={s.card}>
            <Text accessibilityRole="header" aria-level="3" style={s.h3}>{p.name}</Text>
            <Text style={s.p}>{p.description}</Text>
            <View style={s.meta}>
              {p.meta.map((m) => <Text key={m} style={s.metaItem}>{m}</Text>)}
            </View>
            <View style={s.actions}>
              {p.actions.map((a) => (
                <Btn key={a.href} href={a.href} external primary={a.primary}>{a.label}</Btn>
              ))}
            </View>
          </Card>
        ))}
      </View>
    </Section>
  );
}

const makeStyles = (c) => ({
  grid: { gap: 16 },
  gridWide: { flexDirection: 'row' },
  card: { flex: 1, borderRadius: 12, padding: 24, backgroundColor: c.surface, gap: 12 },
  h3: { fontFamily: font.displayBold, fontSize: 24, color: c.text },
  p: { fontFamily: font.sans, fontSize: 16, lineHeight: 26, color: c.textSecondary },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  metaItem: { fontFamily: font.sans, fontSize: 13, color: c.textMuted, backgroundColor: c.bgSecondary, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
});
