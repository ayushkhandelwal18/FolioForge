import MotionReveal from './MotionReveal.jsx';

export default function SkillsSection({ skills }) {
  const validGroups = Array.isArray(skills)
    ? skills.filter((group) => Array.isArray(group.items) && group.items.length > 0)
    : [];

  if (validGroups.length === 0) return null;

  return (
    <section id="skills" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Skills
        </h2>
      </MotionReveal>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {validGroups.map((group, index) => (
          <MotionReveal key={`${group.category}-${index}`} delay={index * 0.03}>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              {group.category && (
                <h3 className="wrap-anywhere text-sm font-semibold text-[var(--text)]">
                  {group.category}
                </h3>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="wrap-anywhere rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
