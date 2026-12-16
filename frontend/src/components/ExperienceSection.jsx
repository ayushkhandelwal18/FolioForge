import MotionReveal from './MotionReveal.jsx';

export default function ExperienceSection({ experience }) {
  if (!Array.isArray(experience) || experience.length === 0) return null;

  return (
    <section id="experience" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Experience
        </h2>
      </MotionReveal>

      <div className="relative mt-8 space-y-8 border-l border-[var(--border)] pl-6 sm:pl-8">
        {experience.map((item, index) => {
          const dateRange = [item.start, item.end].filter(Boolean).join(' – ');
          return (
            <MotionReveal key={`${item.organization}-${item.role}-${index}`} delay={index * 0.04}>
              <article className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[37px]"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)] sm:text-lg">
                      {item.role}
                    </h3>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
                      <span className="wrap-anywhere font-medium text-[var(--text)]">
                        {item.organization}
                      </span>
                      {item.type && (
                        <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                          {item.type}
                        </span>
                      )}
                    </div>
                  </div>

                  {dateRange && (
                    <span className="shrink-0 text-xs font-medium text-[var(--text-faint)] sm:text-sm">
                      {dateRange}
                    </span>
                  )}
                </div>

                {Array.isArray(item.points) && item.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.points.map((point, pIdx) => (
                      <li key={pIdx} className="wrap-anywhere flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
