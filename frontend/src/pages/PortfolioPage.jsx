import { useMemo } from 'react';
import Navbar from '../components/Navbar.jsx';
import HeroSection from '../components/HeroSection.jsx';
import AboutSection, { buildAboutFacts } from '../components/AboutSection.jsx';
import EducationSection from '../components/EducationSection.jsx';
import ExperienceSection from '../components/ExperienceSection.jsx';
import ProjectsSection from '../components/ProjectsSection.jsx';
import SkillsSection from '../components/SkillsSection.jsx';
import HackathonsSection from '../components/HackathonsSection.jsx';
import CertificationsSection from '../components/CertificationsSection.jsx';
import AchievementsSection from '../components/AchievementsSection.jsx';
import AdditionalSection, { slugifySectionTitle } from '../components/AdditionalSection.jsx';
import ContactSection, { hasContactData } from '../components/ContactSection.jsx';
import Footer from '../components/Footer.jsx';
import { useActiveSection } from '../hooks/useActiveSection.js';

export default function PortfolioPage({
  portfolio,
  theme,
  onToggleTheme,
  onReset,
  onScrollToTarget,
}) {
  const navSections = useMemo(() => {
    const sections = [];
    if (portfolio.summary?.trim() || buildAboutFacts(portfolio).length > 0) {
      sections.push({ id: 'about', label: 'About' });
    }
    if (Array.isArray(portfolio.education) && portfolio.education.length > 0) {
      sections.push({ id: 'education', label: 'Education' });
    }
    if (Array.isArray(portfolio.experience) && portfolio.experience.length > 0) {
      sections.push({ id: 'experience', label: 'Experience' });
    }
    if (Array.isArray(portfolio.projects) && portfolio.projects.length > 0) {
      sections.push({ id: 'projects', label: 'Projects' });
    }
    const hasSkills =
      Array.isArray(portfolio.skills) &&
      portfolio.skills.some((g) => Array.isArray(g.items) && g.items.length > 0);
    if (hasSkills) {
      sections.push({ id: 'skills', label: 'Skills' });
    }
    if (Array.isArray(portfolio.hackathons) && portfolio.hackathons.length > 0) {
      sections.push({ id: 'hackathons', label: 'Hackathons' });
    }
    if (Array.isArray(portfolio.certifications) && portfolio.certifications.length > 0) {
      sections.push({ id: 'certifications', label: 'Certifications' });
    }
    if (Array.isArray(portfolio.achievements) && portfolio.achievements.length > 0) {
      sections.push({ id: 'achievements', label: 'Achievements' });
    }
    if (Array.isArray(portfolio.additionalSections)) {
      portfolio.additionalSections.forEach((sec, idx) => {
        if (sec?.title?.trim() && Array.isArray(sec.items) && sec.items.length > 0) {
          sections.push({
            id: slugifySectionTitle(sec.title, idx),
            label: sec.title,
          });
        }
      });
    }
    if (hasContactData(portfolio)) {
      sections.push({ id: 'contact', label: 'Contact' });
    }
    return sections;
  }, [portfolio]);

  const activeId = useActiveSection(navSections.map((s) => s.id));

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar
        name={portfolio.name}
        sections={navSections}
        activeId={activeId}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onReset={onReset}
        onScrollToTarget={onScrollToTarget}
      />

      <main>
        <HeroSection portfolio={portfolio} />
        <AboutSection portfolio={portfolio} />
        <EducationSection education={portfolio.education} />
        <ExperienceSection experience={portfolio.experience} />
        <ProjectsSection
          projects={portfolio.projects}
          githubProfileUrl={portfolio.links?.github}
        />
        <SkillsSection skills={portfolio.skills} />
        <HackathonsSection hackathons={portfolio.hackathons} />
        <CertificationsSection certifications={portfolio.certifications} />
        <AchievementsSection achievements={portfolio.achievements} />
        <AdditionalSection sections={portfolio.additionalSections} />
        <ContactSection portfolio={portfolio} />
      </main>

      <Footer portfolio={portfolio} onScrollToTarget={onScrollToTarget} />
    </div>
  );
}
