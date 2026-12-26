import { View, Text, Image } from 'react-native';
import Section from './Section';
import { useStyles, font } from '../theme';
import { useBreakpoint } from '../layout';

// Text copied verbatim from index.html #about (HTML entities decoded). Do not reword.
export default function About({ id = 'about', level = 2, headingNativeID, heading = true }) {
  const { wide } = useBreakpoint();
  const s = useStyles(makeStyles);
  const H = ({ children, lvl = 3 }) => (
    <Text accessibilityRole="header" aria-level={lvl} style={lvl === 2 ? s.h2 : s.h3}>{children}</Text>
  );
  return (
    <Section id={id}>
      <View style={[s.row, wide && s.rowWide]}>
        <View style={[s.photoWrap, wide && s.photoWrapWide]}>
          <Image
            source={require('../assets/kamalesh-photo.jpeg')}
            accessibilityLabel="Portrait of Kamaleshwaran Kothandan"
            style={s.photo}
            resizeMode="cover"
          />
        </View>
        <View style={s.body}>
          {heading && <H lvl={level}>About me</H>}
          <Text style={s.pull}>
            A Principal Forward Deployed Engineer by profession and a hands-on builder by choice, I bridge high-stakes enterprise architecture with rapid, local-first AI deployment.
          </Text>
          <Text style={s.p}>
            Operating with a Forward Deployed Engineer mindset, I don't stop at blueprints or slide decks. I scope with stakeholders, enforce security and governance guardrails, write production code across the full stack (C#/.NET, Rust, C++, TypeScript, Python), and ship working systems that perform under real-world constraints: latency, privacy, compliance and zero-trust execution.
          </Text>
          <View style={[s.cols, wide && s.colsWide]}>
            <View style={s.col}>
              <H>Forward Deployed & Enterprise Execution</H>
              <Text style={s.p}>
                As a Senior Technology Analyst and Lead Systems Engineer, I partner with engineering and business teams to take systems from ambiguous problem statements to production under real-world load. My enterprise background centers on modernizing mission-critical Microsoft ecosystems (ASP.NET, .NET Framework, C#, Microsoft Azure) using Domain-Driven Design and distributed microservices, alongside API governance and secure, high-volume payment processing with the Aurus framework.
              </Text>
              <Text style={s.p}>
                I focus on eliminating technical debt, embedding security guardrails from day one, and translating product goals (backed by CSPO/CSM and Six Sigma discipline) into shipped, maintainable systems.
              </Text>
            </View>
            <View style={s.col}>
              <H>Local-First AI & Open-Source Engineering</H>
              <Text style={s.p}>
                I build open-source tooling for local-first AI, agentic workflows and systems-level developer experience. Where data residency, latency or compliance block cloud round-trips, I design and deploy AI systems that run fast, privately and directly on local or edge hardware, with auditable execution paths and human-in-the-loop controls.
              </Text>
            </View>
          </View>
          <View style={[s.facts, wide && s.factsWide]}>
            <Fact label="Role" value="Senior Technology Analyst & Lead Systems Engineer" />
            <Fact label="Core focus" value="Forward deployed engineering, enterprise modernization, applied and local-first AI, edge systems" />
            <Fact label="Certifications" value="Databricks Generative AI, CSPO, CSM, Six Sigma Yellow Belt" />
            <Fact label="Hardware & edge" value="Raspberry Pi, ESP32 and BLE, Linux" />
          </View>
        </View>
      </View>
    </Section>
  );
}

function Fact({ label, value }) {
  const s = useStyles(makeStyles);
  return (
    <View style={s.fact}>
      <Text style={s.factLabel}>{label}</Text>
      <Text style={s.factValue}>{value}</Text>
    </View>
  );
}

const makeStyles = (c) => ({
  row: { gap: 40 },
  rowWide: { flexDirection: 'row', alignItems: 'flex-start' },
  photoWrap: { width: '100%', maxWidth: 400, alignSelf: 'center' },
  photoWrapWide: { width: 340, alignSelf: 'flex-start' },
  photo: { width: '100%', aspectRatio: 899 / 1599, borderRadius: 12 },
  body: { flex: 1, minWidth: 0 },
  h2: { fontFamily: font.displayBold, fontSize: 32, color: c.text, marginBottom: 16 },
  h3: { fontFamily: font.sans, fontSize: 20, fontWeight: '700', color: c.text, marginBottom: 10 },
  pull: { fontFamily: font.displayBold, fontSize: 25, lineHeight: 33, color: c.text, maxWidth: 640, marginBottom: 18 },
  p: { fontFamily: font.sans, fontSize: 16, lineHeight: 27, color: c.textSecondary, marginBottom: 14 },
  cols: { gap: 24, marginTop: 16 },
  colsWide: { flexDirection: 'row' },
  col: { flex: 1, minWidth: 0 },
  facts: { marginTop: 32, gap: 16 },
  factsWide: { flexDirection: 'row', flexWrap: 'wrap' },
  fact: { paddingTop: 12, flex: 1, minWidth: 180, paddingRight: 16 },
  factLabel: { fontFamily: font.sans, fontSize: 13, color: c.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  factValue: { fontFamily: font.sans, fontSize: 16, fontWeight: '700', color: c.text, marginTop: 4 },
});
