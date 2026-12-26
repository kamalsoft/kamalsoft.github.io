import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useStyles, useTheme, font } from '../theme';
import { SectionLink } from './Shell';
import { EXTERNAL } from '../content';

const makeStyles = (c) => ({
  kickerWrap: { marginBottom: 14 },
  kickerBar: { width: 40, height: 3, borderRadius: 2, marginBottom: 10 },
  kicker: { fontFamily: font.displayBold, fontSize: 20, color: c.link },
  h2: { fontFamily: font.displayBold, fontSize: 32, lineHeight: 34, letterSpacing: -0.6, color: c.text, marginBottom: 12 },
  lede: { fontFamily: font.sans, fontSize: 16, lineHeight: 26, color: c.textSecondary, maxWidth: 640, marginBottom: 28 },
  subhead: { fontFamily: font.sans, fontSize: 20, fontWeight: '700', color: c.text, marginTop: 40, marginBottom: 16 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 44, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 12, backgroundColor: c.glassFill, fontFamily: font.sans, fontSize: 14, fontWeight: '700', color: c.text },
  btnPrimary: { backgroundColor: c.primary, color: c.onPrimary },
});

export function Kicker({ children }) {
  const s = useStyles(makeStyles);
  const { colors } = useTheme();
  return (
    <View style={s.kickerWrap}>
      <Text style={s.kicker}>{children}</Text>
    </View>
  );
}

export function Heading({ children, nativeID, level = 2 }) {
  const s = useStyles(makeStyles);
  return <Text nativeID={nativeID} accessibilityRole="header" aria-level={String(level)} style={s.h2}>{children}</Text>;
}

export function Lede({ children }) {
  const s = useStyles(makeStyles);
  return <Text style={s.lede}>{children}</Text>;
}

export function Subhead({ children }) {
  const s = useStyles(makeStyles);
  return <Text accessibilityRole="header" aria-level="3" style={s.subhead}>{children}</Text>;
}

// Button: in-page (id) or external (href). Primary uses the accent fill.
export function Btn({ id, href, external, primary, children }) {
  const s = useStyles(makeStyles);
  const style = [s.btn, primary && s.btnPrimary];
  if (id) return <SectionLink id={id} style={style}>{children}</SectionLink>;
  return <Text href={href} hrefAttrs={external ? EXTERNAL : undefined} style={style}>{children}</Text>;
}
