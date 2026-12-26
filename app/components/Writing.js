import { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Card from './Card';
import Section from './Section';
import { Kicker, Heading, Lede, Subhead } from './ui';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';
import { EXTERNAL } from '../content';
import content from '../data/site-content.json';

const DEVTO_API = 'https://dev.to/api/articles?username=kamalsoft&per_page=100';

export default function Writing({ level = 2 }) {
  const s = useStyles(makeStyles);
  const { wide } = useBreakpoint();
  const [articles, setArticles] = useState(content.devtoStatic);
  const [status, setStatus] = useState('');

  // Live dev.to feed. The same title published twice is shown once. The static snapshot stays if the feed fails.
  useEffect(() => {
    let cancelled = false;
    fetch(DEVTO_API)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((list) => {
        if (cancelled) return;
        const seen = new Set();
        const unique = list.filter((a) => !seen.has(a.title) && seen.add(a.title));
        if (!unique.length) { setStatus('No articles yet.'); setArticles([]); return; }
        setStatus('');
        setArticles(unique.map(fromApi));
      })
      .catch(() => {
        if (!cancelled) setStatus('Articles could not be loaded right now. Read them directly at dev.to/kamalsoft.');
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <Section id="writing" alt>
      <Kicker>Articles</Kicker>
      <Heading nativeID="writing-title" level={level}>Writing &amp; Publications</Heading>
      <Lede>
        Articles on dev.to, loaded live. <Text href="https://dev.to/kamalsoft" hrefAttrs={EXTERNAL} style={s.link}>All posts on dev.to</Text>
      </Lede>

      <Subhead>Featured</Subhead>
      <View style={[s.grid, wide && s.gridWide]}>
        {content.writingFeatured.map((w) => (
          <Item key={w.url} title={w.title} url={w.url} />
        ))}
      </View>

      <Subhead>On dev.to</Subhead>
      <Text accessibilityRole="status" style={s.status}>{status}</Text>
      <View style={s.list}>
        {articles.map((a) => (
          <Card key={a.url || a.title} style={s.card}>
            <Text accessibilityRole="header" aria-level="3" style={s.h3}>
              {a.url ? <Text href={a.url} hrefAttrs={EXTERNAL} style={s.link}>{a.title}</Text> : a.title}
            </Text>
            <Text style={s.p}>{a.description}</Text>
            <View style={s.meta}>
              <Text style={s.metaItem}>{a.date}</Text>
              <Text style={s.metaItem}>{a.tags}</Text>
            </View>
          </Card>
        ))}
      </View>

      <Disclosure summary="View all articles">
        {content.linkedinGroups.map((g) => (
          <Disclosure key={g.summary} summary={g.summary} nested>
            <View style={[s.grid, wide && s.gridWide]}>
              {g.items.map((i) => <Item key={i.url} title={i.title} url={i.url} />)}
            </View>
          </Disclosure>
        ))}
      </Disclosure>
    </Section>
  );
}

// Collapsible block. The content stays in the HTML and is hidden with display: none, as <details> does in the source.
function Disclosure({ summary, nested = false, children }) {
  const s = useStyles(makeStyles);
  const [open, setOpen] = useState(false);
  return (
    <View style={nested ? s.nested : s.disclosure}>
      <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={s.toggle}>
        <Text style={s.toggleText}>{summary}</Text>
      </Pressable>
      <View style={{ display: open ? 'flex' : 'none', marginTop: 12 }}>{children}</View>
    </View>
  );
}

function Item({ title, url }) {
  const s = useStyles(makeStyles);
  return (
    <Card style={s.card}>
      <Text accessibilityRole="header" aria-level="4" style={s.h3}>
        <Text href={url} hrefAttrs={EXTERNAL} style={s.link}>{title}</Text>
      </Text>
    </Card>
  );
}

function fromApi(a) {
  const date = new Date(a.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  return { title: a.title, url: /^https:\/\//.test(a.url || '') ? a.url : '', description: a.description || '', date, tags: (a.tag_list || []).join(', ') };
}

const makeStyles = (c) => ({
  link: { color: c.text },
  grid: { gap: 12 },
  gridWide: { flexDirection: 'row', flexWrap: 'wrap' },
  list: { gap: 12 },
  card: { flex: 1, minWidth: 260, borderRadius: 12, padding: 18, backgroundColor: c.surface, gap: 6 },
  h3: { fontFamily: font.sans, fontSize: 18, fontWeight: '700', color: c.text },
  p: { fontFamily: font.sans, fontSize: 15, lineHeight: 24, color: c.textSecondary },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  metaItem: { fontFamily: font.sans, fontSize: 13, color: c.textMuted },
  status: { fontFamily: font.sans, fontSize: 14, color: c.textMuted, marginBottom: 12 },
  disclosure: { marginTop: 28 },
  nested: { marginTop: 16 },
  toggle: { alignSelf: 'flex-start', backgroundColor: c.glassFill, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 10 },
  toggleText: { fontFamily: font.sans, fontSize: 14, fontWeight: '700', color: c.text },
});
