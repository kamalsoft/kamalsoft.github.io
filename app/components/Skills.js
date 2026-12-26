import { View, Text } from 'react-native';
import Section from './Section';
import Card from './Card';
import { Kicker, Heading, Lede, Subhead } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';
import { EXTERNAL } from '../content';
import content from '../data/site-content.json';

// The source has two subheads: the first two skills are original, the last two are GitHub Skills exercises.
export default function Skills() {
  return (
    <Section id="skills">
      <Kicker>Agents</Kicker>
      <Heading nativeID="skills-title">AI Skills &amp; Experiments</Heading>
      <Lede>Reusable skills and workflows built for coding agents following the Agent Skills format.</Lede>
      <Subhead>Original AI skills</Subhead>
      <Cards items={content.skills.slice(0, 2)} />
      <Subhead>GitHub Skills exercises</Subhead>
      <Cards items={content.skills.slice(2)} />
    </Section>
  );
}

function Cards({ items }) {
  const { wide } = useBreakpoint();
  const s = useStyles(makeStyles);
  return (
    <View style={[s.grid, wide && s.gridWide]}>
      {items.map((x) => (
        <Card key={x.name} style={s.card}>
          <Text accessibilityRole="header" aria-level="3" style={s.h3}>
            {x.url ? <Text href={x.url} hrefAttrs={EXTERNAL} style={s.link}>{x.name}</Text> : x.name}
          </Text>
          <Text style={s.p}>{x.text}</Text>
          <View style={s.meta}>
            {x.meta.map((m) => <Text key={m} style={s.metaItem}>{m}</Text>)}
          </View>
        </Card>
      ))}
    </View>
  );
}

const makeStyles = (c) => ({
  grid: { gap: 16 },
  gridWide: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { flex: 1, minWidth: 280, borderRadius: 12, padding: 22, backgroundColor: c.surface, gap: 10 },
  h3: { fontFamily: font.displayBold, fontSize: 18, color: c.text },
  link: { color: c.text },
  p: { fontFamily: font.sans, fontSize: 15, lineHeight: 25, color: c.textSecondary },
  meta: { flexDirection: 'row', gap: 10 },
  metaItem: { fontFamily: font.sans, fontSize: 13, color: c.textMuted, backgroundColor: c.bgSecondary, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
});
