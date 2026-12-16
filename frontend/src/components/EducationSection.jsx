import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export default function EducationSection({ education }) {
  if (!Array.isArray(education) || education.length === 0) return null;

  const isSingle = education.length === 1;

  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Education
          </p>
        </MotionReveal>

        <div
          className={`mt-6 grid gap-5 ${
            isSingle ? 'max-w-3xl grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {education.map((item, index) => {
            const batch = [item.start, item.end].filter(Boolean).join('–');
            return (
              <MotionReveal
                key={`${item.institution}-${item.degree}-${index}`}
                delay={Math.min(index * 0.04, 0.2)}
                className="h-full"
              >
                <SurfaceCard
                  as="article"
                  interactive
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)] sm:text-lg">
                      {item.degree}
                    </h3>
                    {item.institution && (
                      <p className="wrap-anywhere mt-1 text-sm text-[var(--text-muted)]">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  {(batch || item.score) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                      {batch ? (
                        <span className="text-xs font-medium text-[var(--text-muted)]">
                          {batch}
                        </span>
                      ) : (
                        <span />
                      )}
                      {item.score && (
                        <span className="rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-text)]">
                          {item.score}
                        </span>
                      )}
                    </div>
                  )}
                </SurfaceCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
