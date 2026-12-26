import { useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import Section from './Section';
import { Kicker, Heading, Lede, Btn } from './ui';
import { useStyles, useTheme, font } from '../theme';
import fallbackRepos from '../data/fallback-projects.json';
import { HIDDEN, HIGHLIGHT, LIVE_SITES, PAGE } from '../data/projects-config';
import { EXTERNAL } from '../content';

const TOTAL_AT_BUILD = 49; // "of 49" in the static fallback status text, from index.html.

// Same order and filters as app.js: pinned repos first, then stars, then name.
function prepare(list) {
  return list
    .filter((r) => !r.private && !HIDDEN.has(r.name))
    .sort((a, b) => (!!HIGHLIGHT[b.name] - !!HIGHLIGHT[a.name]) ||
      b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name));
}

export default function Projects() {
  const s = useStyles(makeStyles);
  const [repos, setRepos] = useState(() => prepare(fallbackRepos));
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [term, setTerm] = useState('');
  const [lang, setLang] = useState('');
  const [shown, setShown] = useState(PAGE);

  // Saved list first (refreshed daily by a workflow), then the live GitHub API if that file is missing.
  useEffect(() => {
    let cancelled = false;
    const liveRepos = () => fetch('https://api.github.com/users/kamalsoft/repos?per_page=100&type=public&sort=updated')
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
    fetch('projects.json')
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(liveRepos)
      .then((data) => { if (!cancelled) { setRepos(prepare(data)); setLoaded(true); } })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, []);

  const languages = useMemo(
    () => [...new Set(repos.map((r) => r.language).filter(Boolean))].sort(),
    [repos],
  );

  const list = useMemo(() => {
    const t = term.trim().toLowerCase();
    return repos.filter((r) =>
      (!lang || r.language === lang) &&
      (!t || (r.name + ' ' + (r.description || '')).toLowerCase().includes(t)));
  }, [repos, term, lang]);

  let status;
  if (failed) status = 'Projects could not be loaded right now. Browse them directly at github.com/kamalsoft.';
  else if (!loaded) status = `Showing ${Math.min(PAGE, repos.length)} of ${TOTAL_AT_BUILD} projects.`;
  else status = list.length ? `Showing ${Math.min(shown, list.length)} of ${list.length} projects.` : 'No projects match. Try another search.';

  return (
    <Section id="projects" alt>
      <Kicker>Code</Kicker>
      <Heading nativeID="projects-title">Open-source projects</Heading>
      <Lede>Public repositories on GitHub, loaded live.</Lede>

      <TextInput
        value={term}
        onChangeText={(v) => { setTerm(v); setShown(PAGE); }}
        placeholder="Search by name or description"
        placeholderTextColor={useTheme().colors.textMuted}
        accessibilityLabel="Search projects"
        autoComplete="off"
        style={s.search}
      />
      <View accessibilityRole="radiogroup" accessibilityLabel="Filter by language" style={s.chips}>
        {['', ...languages].map((l) => (
          <Pressable
            key={l || 'all'}
            onPress={() => { setLang(l); setShown(PAGE); }}
            accessibilityRole="radio"
            accessibilityState={{ checked: lang === l }}
            style={[s.chip, lang === l && s.chipOn]}
          >
            <Text style={[s.chipText, lang === l && s.chipTextOn]}>{l || 'All languages'}</Text>
          </Pressable>
        ))}
      </View>
      <Text accessibilityRole="status" style={s.status}>{status}</Text>

      <View style={s.list}>
        {list.slice(0, shown).map((r) => <Repo key={r.name} r={r} />)}
      </View>
      {list.length > shown && (
        <Pressable onPress={() => setShown((n) => n + PAGE)} accessibilityRole="button" style={s.more}>
          <Text style={s.moreText}>Show more projects</Text>
        </Pressable>
      )}
    </Section>
  );
}

function Repo({ r }) {
  const s = useStyles(makeStyles);
  const note = HIGHLIGHT[r.name];
  const live = r.homepage || LIVE_SITES[r.name] || '';
  return (
    <View style={[s.item, note && s.itemHighlight]}>
      {note && <Text style={s.badge}>{'Featured · ' + note}</Text>}
      <Text accessibilityRole="header" aria-level="3" style={s.h3}>
        <Text href={r.html_url} hrefAttrs={EXTERNAL} style={s.link}>{r.name}</Text>
      </Text>
      <Text style={s.p}>{r.description || 'No description yet.'}</Text>
      <View style={s.meta}>
        <Text style={s.metaItem}>{r.language || 'Other'}</Text>
        <Text style={s.metaItem}>{'★ ' + r.stargazers_count}</Text>
      </View>
      <View style={s.actions}>
        {/^https?:\/\//.test(live) && <Btn href={live} external primary>Live site</Btn>}
        <Btn href={r.html_url} external>Repository</Btn>
      </View>
    </View>
  );
}

const makeStyles = (c) => ({
  search: { backgroundColor: c.glassFill, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 14, fontFamily: font.sans, fontSize: 16, color: c.text, backgroundColor: c.surface, marginBottom: 14, maxWidth: 520 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { backgroundColor: c.bgSecondary, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipOn: { backgroundColor: c.primary },
  chipText: { fontFamily: font.sans, fontSize: 14, color: c.textSecondary },
  chipTextOn: { color: c.onPrimary, fontWeight: '700' },
  status: { fontFamily: font.sans, fontSize: 14, color: c.textMuted, marginBottom: 16 },
  list: { gap: 12 },
  item: { borderRadius: 12, padding: 20, backgroundColor: c.surface, gap: 8 },
  itemHighlight: { backgroundColor: c.primarySoft },
  badge: { fontFamily: font.sans, fontSize: 13, color: c.link },
  h3: { fontFamily: font.displayBold, fontSize: 18, color: c.text },
  link: { color: c.text },
  p: { fontFamily: font.sans, fontSize: 15, lineHeight: 24, color: c.textSecondary },
  meta: { flexDirection: 'row', gap: 12 },
  metaItem: { fontFamily: font.sans, fontSize: 13, color: c.textMuted },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  more: { alignSelf: 'center', marginTop: 20, backgroundColor: c.glassFill, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 10 },
  moreText: { fontFamily: font.sans, fontSize: 14, fontWeight: '700', color: c.text },
});
