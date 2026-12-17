import { ArrowUpRight } from 'lucide-react';
import ClampText from './ClampText.jsx';
import HorizontalSlider from './HorizontalSlider.jsx';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

function HackathonCard({ item }) {
  return (
    <SurfaceCard
      as="article"
      interactive
      padding="p-5 sm:p-6"
      className="flex h-full flex-col justify-between"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="wrap-anywhere group inline-flex items-center gap-1 text-base font-semibold text-[var(--text)] transition-colors hover:text-[var(--primary)]"
            >
              <span className="font-heading">{item.name}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--primary)]" />
            </a>
          ) : (
            <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
              {item.name}
            </h3>
          )}

          {item.result && (
            <span className="shrink-0 rounded-lg bg-[var(--highlight-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--highlight)]">
              {item.result}
            </span>
          )}
        </div>

        {item.description && (
          <ClampText
            text={item.description}
            maxChars={135}
            className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
          />
        )}
      </div>
    </SurfaceCard>
  );
}

export default function HackathonsSection({ hackathons }) {
  if (!Array.isArray(hackathons) || hackathons.length === 0) return null;

  return (
    <section
      id="hackathons"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Hackathons
          </p>
        </MotionReveal>

        <div className="mt-6">
          <HorizontalSlider
            items={hackathons}
            label="Hackathons"
            getKey={(item, idx) => `${item.name}-${idx}`}
            renderItem={(item) => <HackathonCard item={item} />}
          />
        </div>
      </div>
    </section>
  );
}
