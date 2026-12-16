import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export default function SkillsSection({ skills }) {
  const validGroups = Array.isArray(skills)
    ? skills.filter((group) => Array.isArray(group.items) && group.items.length > 0)
    : [];

  if (validGroups.length === 0) return null;

  const gridClass =
    validGroups.length === 1
      ? 'max-w-3xl grid-cols-1'
      : validGroups.length === 2 || validGroups.length === 4
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Skills
          </p>
        </MotionReveal>

        <div className={`mt-6 grid gap-5 ${gridClass}`}>
          {validGroups.map((group, index) => (
            <MotionReveal
              key={`${group.category}-${index}`}
              delay={Math.min(index * 0.03, 0.18)}
              className="h-full"
            >
              <SurfaceCard interactive className="h-full">
                {group.category && (
                  <h3 className="wrap-anywhere text-sm font-semibold text-[var(--text)]">
                    {group.category}
                  </h3>
                )}
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="wrap-anywhere rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SurfaceCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
