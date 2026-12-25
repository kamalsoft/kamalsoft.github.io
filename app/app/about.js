import { ScrollView, Text, View, StyleSheet } from 'react-native';
import Head from 'expo-router/head';

// Text copied verbatim from index.html #about (HTML entities decoded). Do not reword.
const TITLE = 'About me | Kamaleshwaran Kothandan';
const DESCRIPTION =
  'A Principal Forward Deployed Engineer by profession and a hands-on builder by choice, I bridge high-stakes enterprise architecture with rapid, local-first AI deployment.';

export default function About() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://kamalesh.dev/about" />
      </Head>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.wrap}>
          <Text accessibilityRole="header" style={styles.h1}>About me</Text>
          <Text style={styles.pull}>
            A Principal Forward Deployed Engineer by profession and a hands-on builder by choice, I bridge high-stakes enterprise architecture with rapid, local-first AI deployment.
          </Text>
          <Text style={styles.p}>
            Operating with a Forward Deployed Engineer mindset, I don't stop at blueprints or slide decks. I scope with stakeholders, enforce security and governance guardrails, write production code across the full stack (C#/.NET, Rust, C++, TypeScript, Python), and ship working systems that perform under real-world constraints: latency, privacy, compliance and zero-trust execution.
          </Text>

          <Text accessibilityRole="header" style={styles.h3}>Forward Deployed & Enterprise Execution</Text>
          <Text style={styles.p}>
            As a Senior Technology Analyst and Lead Systems Engineer, I partner with engineering and business teams to take systems from ambiguous problem statements to production under real-world load. My enterprise background centers on modernizing mission-critical Microsoft ecosystems (ASP.NET, .NET Framework, C#, Microsoft Azure) using Domain-Driven Design and distributed microservices, alongside API governance and secure, high-volume payment processing with the Aurus framework.
          </Text>
          <Text style={styles.p}>
            I focus on eliminating technical debt, embedding security guardrails from day one, and translating product goals (backed by CSPO/CSM and Six Sigma discipline) into shipped, maintainable systems.
          </Text>

          <Text accessibilityRole="header" style={styles.h3}>Local-First AI & Open-Source Engineering</Text>
          <Text style={styles.p}>
            I build open-source tooling for local-first AI, agentic workflows and systems-level developer experience. Where data residency, latency or compliance block cloud round-trips, I design and deploy AI systems that run fast, privately and directly on local or edge hardware, with auditable execution paths and human-in-the-loop controls.
          </Text>

          <View style={styles.facts}>
            <Fact label="Role" value="Senior Technology Analyst & Lead Systems Engineer" />
            <Fact label="Core focus" value="Forward deployed engineering, enterprise modernization, applied and local-first AI, edge systems" />
            <Fact label="Certifications" value="Databricks Generative AI, CSPO, CSM, Six Sigma Yellow Belt" />
            <Fact label="Hardware & edge" value="Raspberry Pi, ESP32 and BLE, Linux" />
          </View>
        </View>
      </ScrollView>
    </>
  );
}

function Fact({ label, value }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.factLabel}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 24, backgroundColor: '#F8FAFC' },
  wrap: { maxWidth: 760, width: '100%', alignSelf: 'center' },
  h1: { fontSize: 36, fontWeight: '700', color: '#101827', marginBottom: 16 },
  h3: { fontSize: 20, fontWeight: '600', color: '#101827', marginTop: 24, marginBottom: 8 },
  pull: { fontSize: 20, lineHeight: 30, color: '#101827', marginBottom: 16 },
  p: { fontSize: 16, lineHeight: 26, color: '#334155', marginBottom: 12 },
  facts: { marginTop: 24, gap: 12 },
  fact: { borderTopWidth: 1, borderColor: '#CBD5E1', paddingTop: 12 },
  factLabel: { fontSize: 13, color: '#64748B', textTransform: 'uppercase' },
  factValue: { fontSize: 16, color: '#101827' },
});
