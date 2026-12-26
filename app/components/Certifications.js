import { View, Text } from 'react-native';
import Section from './Section';
import Card from './Card';
import { Kicker, Heading } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';
import content from '../data/site-content.json';

export default function Certifications() {
  const { wide, xwide } = useBreakpoint();
  const s = useStyles(makeStyles);
  return (
    <Section id="certifications">
      <Kicker>Credentials</Kicker>
      <Heading nativeID="certifications-title">Licenses and certifications</Heading>
      <View style={[s.grid, wide && s.gridWide, xwide && s.gridXWide]}>
        {content.certs.map((c) => (
          <Card key={c.name} style={s.card}>
            <Text accessibilityRole="header" aria-level="3" style={s.h3}>{c.name}</Text>
            <Text style={s.p}>{c.issuer}</Text>
            {!!c.issued && <Text style={s.meta}>{c.issued}</Text>}
          </Card>
        ))}
      </View>
    </Section>
  );
}

const makeStyles = (c) => ({
  grid: { gap: 12 },
  gridWide: { flexDirection: 'row', flexWrap: 'wrap' },
  gridXWide: {},
  card: { flexGrow: 1, flexBasis: 240, borderRadius: 12, padding: 18, backgroundColor: c.surface, gap: 6 },
  h3: { fontFamily: font.sans, fontSize: 17, fontWeight: '700', color: c.text },
  p: { fontFamily: font.sans, fontSize: 14, lineHeight: 22, color: c.textSecondary },
  meta: { fontFamily: font.sans, fontSize: 12, color: c.textMuted },
});
