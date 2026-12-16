import { ArrowUpRight } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';

export default function HackathonsSection({ hackathons }) {
  if (!Array.isArray(hackathons) || hackathons.length === 0) return null;

  return (
    <section id="hackathons" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Hackathons
        </h2>
      </MotionReveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {hackathons.map((item, index) => (
          <MotionReveal key={`${item.name}-${index}`} delay={index * 0.04} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="wrap-anywhere group inline-flex items-center gap-1 text-base font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-faint)] group-hover:text-[var(--accent-text)]" />
                    </a>
                  ) : (
                    <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
                      {item.name}
                    </h3>
                  )}

                  {item.result && (
                    <span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--accent-text)]">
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
            </article>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
