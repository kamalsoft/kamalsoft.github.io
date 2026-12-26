import { View, Text } from 'react-native';
import Section from './Section';
import Card from './Card';
import { Heading } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';
import content from '../data/site-content.json';

// Groups and items come from site-content.json (extracted from index.html); only the layout here is new.
export default function Stack() {
  const { wide } = useBreakpoint();
  const s = useStyles(makeStyles);
  return (
    <Section id="stack">
      <Heading nativeID="stack-title">Technology &amp; Engineering Practices</Heading>
      <View style={[s.grid, wide && s.gridWide]}>
        {content.stack.map((g) => (
          <Card key={g.group} style={s.group}>
            <Text accessibilityRole="header" aria-level="3" style={s.h3}>{g.group}</Text>
            <View style={s.chips}>
              {g.items.map((i) => <Text key={i} style={s.chip}>{i}</Text>)}
            </View>
          </Card>
        ))}
      </View>
    </Section>
  );
}

const makeStyles = (c) => ({
  grid: { gap: 20 },
  gridWide: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  group: { flexGrow: 1, flexBasis: 420, minWidth: 260, padding: 32, gap: 20 },
  h3: { fontFamily: font.displayBold, fontSize: 20, color: c.text },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { fontFamily: font.sans, fontSize: 15, color: c.text, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: c.primarySoft },
});
