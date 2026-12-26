import { View, Text } from 'react-native';
import Shell from './Shell';
import Card from './Card';
import Section from './Section';
import { Heading, Lede, Subhead, Btn } from './ui';
import { useStyles, font } from '../theme';
import { EXTERNAL } from '../content';

// Topic page built only from text already on the site (see data/topics.json and the check in docs/seo).
export default function TopicPage({ topic }) {
  const s = useStyles(makeStyles);
  return (
    <Shell>
      <Section id="topic">
        <Heading level={1} nativeID="topic-title">{topic.title}</Heading>
        <Lede>{topic.lead}</Lede>
        <View style={s.actions}>
          {topic.actions.map((a) => <Btn key={a.label} id={a.id} primary={a.id === topic.actions[0].id}>{a.label}</Btn>)}
        </View>
        {topic.sections.map((sec) => (
          <View key={sec.heading}>
            <Subhead>{sec.heading}</Subhead>
            {(sec.paragraphs || []).map((p) => <Text key={p} style={s.p}>{p}</Text>)}
            {(sec.items || []).map((i) => (
              <Card key={i.title} style={s.card}>
                <Text accessibilityRole="header" aria-level="4" style={s.h4}>
                  {i.url ? <Text href={i.url} hrefAttrs={EXTERNAL} style={s.link}>{i.title}</Text> : i.title}
                </Text>
                {!!i.text && <Text style={s.p}>{i.text}</Text>}
              </Card>
            ))}
            {(sec.products || []).map((pr) => (
              <Card key={pr.name} style={s.card}>
                <Text accessibilityRole="header" aria-level="4" style={s.h4}>{pr.name}</Text>
                <Text style={s.p}>{pr.text}</Text>
                <View style={s.actions}>
                  <Btn href={pr.url} external primary>{pr.label}</Btn>
                </View>
              </Card>
            ))}
          </View>
        ))}
      </Section>
    </Shell>
  );
}

const makeStyles = (c) => ({
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 8 },
  p: { fontFamily: font.sans, fontSize: 16, lineHeight: 27, color: c.textSecondary, marginBottom: 12, maxWidth: 760 },
  card: { borderRadius: 12, padding: 18, backgroundColor: c.surface, gap: 8, marginBottom: 12 },
  h4: { fontFamily: font.sans, fontSize: 18, fontWeight: '700', color: c.text },
  link: { color: c.text },
});
