import MotionReveal from './MotionReveal.jsx';

export default function EducationSection({ education }) {
  if (!Array.isArray(education) || education.length === 0) return null;

  return (
    <section id="education" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Education
        </h2>
      </MotionReveal>

      <div className="mt-6 space-y-4">
        {education.map((item, index) => {
          const dateRange = [item.start, item.end].filter(Boolean).join(' – ');
          return (
            <MotionReveal key={`${item.institution}-${item.degree}-${index}`} delay={index * 0.04}>
              <article className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="min-w-0">
                  <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
                    {item.degree}
                  </h3>
                  {item.institution && (
                    <p className="wrap-anywhere mt-0.5 text-sm text-[var(--text-muted)]">
                      {item.institution}
                    </p>
                  )}
                </div>

                {(dateRange || item.score) && (
                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                    {dateRange && (
                      <span className="text-xs font-medium text-[var(--text-faint)] sm:text-sm">
                        {dateRange}
                      </span>
                    )}
                    {item.score && (
                      <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--accent-text)]">
                        {item.score}
                      </span>
                    )}
                  </div>
                )}
              </article>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
