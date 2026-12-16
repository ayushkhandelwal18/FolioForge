import { ArrowUpRight } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export default function HackathonsSection({ hackathons }) {
  if (!Array.isArray(hackathons) || hackathons.length === 0) return null;

  const isSingle = hackathons.length === 1;

  return (
    <section
      id="hackathons"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Hackathons
          </p>
        </MotionReveal>

        <div
          className={`mt-6 grid gap-4 ${
            isSingle ? 'max-w-2xl grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {hackathons.map((item, index) => (
            <MotionReveal
              key={`${item.name}-${index}`}
              delay={Math.min(index * 0.04, 0.2)}
              className="h-full"
            >
              <SurfaceCard
                as="article"
                interactive
                padding="p-5"
                className="flex h-full flex-col justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="wrap-anywhere group inline-flex items-center gap-1 text-base font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
                      >
                        <span className="font-heading">{item.name}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
                      </a>
                    ) : (
                      <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
                        {item.name}
                      </h3>
                    )}

                    {item.result && (
                      <span className="shrink-0 rounded-lg bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-text)]">
                        {item.result}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="wrap-anywhere mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  )}
                </div>
              </SurfaceCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
