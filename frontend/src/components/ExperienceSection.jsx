import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export default function ExperienceSection({ experience }) {
  if (!Array.isArray(experience) || experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Experience
          </p>
        </MotionReveal>

        <div className="relative mt-8 space-y-6 border-l border-[var(--border)] pl-5 sm:pl-8">
          {experience.map((item, index) => {
            const dateRange = [item.start, item.end].filter(Boolean).join(' – ');
            return (
              <MotionReveal
                key={`${item.organization}-${item.role}-${index}`}
                delay={Math.min(index * 0.04, 0.2)}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--highlight)] bg-[var(--bg)] sm:-left-[37px]"
                  />

                  <SurfaceCard as="article" interactive padding="p-5 sm:p-6">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <div className="min-w-0">
                        <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)] sm:text-lg">
                          {item.role}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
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
                        <span className="shrink-0 text-xs font-medium text-[var(--text-muted)] sm:text-sm">
                          {dateRange}
                        </span>
                      )}
                    </div>

                    {Array.isArray(item.points) && item.points.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {item.points.map((point, pIdx) => (
                          <li key={pIdx} className="wrap-anywhere flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--highlight)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </SurfaceCard>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
