import { Award } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export default function CertificationsSection({ certifications }) {
  if (!Array.isArray(certifications) || certifications.length === 0) return null;

  const gridClass =
    certifications.length === 1
      ? 'max-w-2xl grid-cols-1'
      : certifications.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Certifications
          </p>
        </MotionReveal>

        <div className={`mt-6 grid gap-4 ${gridClass}`}>
          {certifications.map((cert, idx) => (
            <MotionReveal key={idx} delay={Math.min(idx * 0.03, 0.18)} className="h-full">
              <SurfaceCard interactive padding="p-4 sm:p-5" className="flex h-full items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <Award className="h-4 w-4" />
                </div>
                <p className="wrap-anywhere text-sm font-medium leading-relaxed text-[var(--text)]">
                  {cert}
                </p>
              </SurfaceCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
