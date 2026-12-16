import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export function buildAboutFacts(portfolio = {}) {
  const facts = [];
  if (portfolio.location?.trim()) {
    facts.push({ label: 'Location', value: portfolio.location.trim() });
  }
  if (Array.isArray(portfolio.experience) && portfolio.experience.length > 0) {
    facts.push({
      label: 'Experience',
      value: `${portfolio.experience.length} ${portfolio.experience.length === 1 ? 'role' : 'roles'}`,
    });
  }
  if (Array.isArray(portfolio.projects) && portfolio.projects.length > 0) {
    facts.push({
      label: 'Projects',
      value: `${portfolio.projects.length} ${portfolio.projects.length === 1 ? 'project' : 'projects'}`,
    });
  }
  if (Array.isArray(portfolio.education) && portfolio.education.length > 0) {
    const edu = portfolio.education[0];
    const eduValue = edu.institution?.trim() || edu.degree?.trim();
    if (eduValue) {
      facts.push({ label: 'Education', value: eduValue });
    }
  }
  const validSkills = Array.isArray(portfolio.skills)
    ? portfolio.skills.filter((g) => Array.isArray(g.items) && g.items.length > 0)
    : [];
  if (validSkills.length > 0) {
    const totalItems = validSkills.reduce((sum, group) => sum + group.items.length, 0);
    facts.push({ label: 'Skills', value: `${totalItems} listed` });
  }
  return facts.slice(0, 4);
}

export default function AboutSection({ portfolio }) {
  const summary = portfolio?.summary?.trim() || '';
  const facts = buildAboutFacts(portfolio);

  if (!summary && facts.length === 0) return null;

  return (
    <section id="about" className="scroll-mt-20 py-14 sm:py-20">
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            About
          </p>

          <div
            className={`mt-4 grid gap-8 ${
              summary && facts.length > 0 ? 'lg:grid-cols-12 lg:items-start' : ''
            }`}
          >
            {summary && (
              <p
                className={`wrap-anywhere text-lg leading-relaxed text-[var(--text)] sm:text-xl ${
                  facts.length > 0 ? 'lg:col-span-7' : 'max-w-3xl'
                }`}
              >
                {summary}
              </p>
            )}

            {facts.length > 0 && (
              <div
                className={`grid gap-3 sm:grid-cols-2 ${
                  summary ? 'lg:col-span-5' : 'max-w-2xl'
                }`}
              >
                {facts.map((fact) => (
                  <SurfaceCard key={fact.label} padding="p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                      {fact.label}
                    </p>
                    <p className="wrap-anywhere font-heading mt-1 text-base font-semibold text-[var(--text)]">
                      {fact.value}
                    </p>
                  </SurfaceCard>
                ))}
              </div>
            )}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
