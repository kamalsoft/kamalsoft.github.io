import { StyleSheet } from 'react-native';
import Shell from '../components/Shell';
import Section from '../components/Section';
import Hero from '../components/Hero';
import About from '../components/About';
import WhatIDo from '../components/WhatIDo';
import Work from '../components/Work';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Writing from '../components/Writing';
import Certifications from '../components/Certifications';
import Stack from '../components/Stack';
import Contact from '../components/Contact';

// Section order matches index.html: hero, intro anchor, about, what I do, work, projects, skills, writing, certifications, stack, contact.
export default function Home() {
  return (
    <Shell isHome>
      <Hero />
      <Section id="intro" style={styles.intro} />
      <About heading={false} />
      <WhatIDo />
      <Work />
      <Projects />
      <Skills />
      <Writing />
      <Certifications />
      <Stack />
      <Contact />
    </Shell>
  );
}

const styles = StyleSheet.create({
  intro: { paddingVertical: 0 },
});
