import { Award, Trophy } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';

export default function CredentialsSection({ certifications, achievements }) {
  const hasCerts = Array.isArray(certifications) && certifications.length > 0;
  const hasAchievements = Array.isArray(achievements) && achievements.length > 0;

  if (!hasCerts && !hasAchievements) return null;

  return (
    <section id="recognition" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Certifications &amp; Achievements
        </h2>
      </MotionReveal>

      <div className={`mt-6 grid gap-6 ${hasCerts && hasAchievements ? 'sm:grid-cols-2' : ''}`}>
        {hasCerts && (
          <MotionReveal>
            <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                <Award className="h-4 w-4 text-[var(--accent)]" />
                <h3>Certifications</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="wrap-anywhere flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/60" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        )}

        {hasAchievements && (
          <MotionReveal delay={0.05}>
            <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                <Trophy className="h-4 w-4 text-[var(--accent)]" />
                <h3>Achievements</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {achievements.map((item, idx) => (
                  <li key={idx} className="wrap-anywhere flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        )}
      </div>
    </section>
  );
}
