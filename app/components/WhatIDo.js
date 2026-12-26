import { View, Text } from 'react-native';
import Section from './Section';
import { Kicker, Heading } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';
import content from '../data/site-content.json';
import { TOPICS } from '../content';

// Cards whose existing title matches a topic page link to it.
const topicFor = (title) => TOPICS.find((t) => t.label === title)?.href;

export default function WhatIDo() {
  const { xwide } = useBreakpoint();
  const s = useStyles(makeStyles);
  return (
    <Section id="what-i-do" alt>
      <Kicker>Services</Kicker>
      <Heading nativeID="what-title">What I do</Heading>
      <View style={[s.grid, xwide && s.gridWide]}>
        {content.whatIDo.map((w) => (
          <View key={w.title} style={s.item}>
            <Text accessibilityRole="header" aria-level="3" style={s.h3}>
              {topicFor(w.title) ? <Text href={topicFor(w.title)} style={s.link}>{w.title}</Text> : w.title}
            </Text>
            <Text style={s.p}>{w.text}</Text>
          </View>
        ))}
      </View>
    </Section>
  );
}

const makeStyles = (c) => ({
  grid: { gap: 16 },
  gridWide: { flexDirection: 'row', flexWrap: 'wrap' },
  item: { borderRadius: 12, padding: 24, backgroundColor: c.bg, gap: 10, flex: 1, minWidth: 260 },
  h3: { fontFamily: font.sans, fontSize: 20, fontWeight: '700', color: c.text },
  p: { fontFamily: font.sans, fontSize: 16, lineHeight: 26, color: c.textSecondary },
  link: { color: c.link, textDecorationLine: 'underline' },
});
