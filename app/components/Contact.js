import { View, Text } from 'react-native';
import Section from './Section';
import { Btn } from './ui';
import { useStyles, font } from '../theme';

const EMAIL = 'kamalsoft@gmail.com';

export default function Contact({ id = 'contact', level = 0 }) {
  const s = useStyles(makeStyles);
  return (
    <Section id={id}>
      <Text accessibilityRole={level ? 'header' : undefined} aria-level={level ? String(level) : undefined} style={s.pull}>
        Happy to talk about <Text style={s.strong}>forward deployed engineering</Text>, <Text style={s.strong}>enterprise modernization</Text>, <Text style={s.strong}>governed local-first AI</Text> and <Text style={s.strong}>developer tooling</Text>.
      </Text>
    </Section>
  );
}

const makeStyles = (c) => ({
  pull: { fontFamily: font.displayBold, fontSize: 25, lineHeight: 34, color: c.text, maxWidth: 720, marginBottom: 28 },
  strong: { color: c.link },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
