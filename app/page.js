'use client';

import NavBar from '@/components/NavBar';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

export default function Home() {
  return (
    <main id="main-content">
      <ScrollProgressBar />
      <NavBar />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
      <BackToTopButton />
    </main>
  );
}
