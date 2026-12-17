import { Trophy } from 'lucide-react';
import ClampText from './ClampText.jsx';
import HorizontalSlider from './HorizontalSlider.jsx';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

function AchievementCard({ item }) {
  return (
    <SurfaceCard interactive padding="p-5" className="flex h-full items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--highlight-soft)] text-[var(--highlight)]">
        <Trophy className="h-4 w-4" />
      </div>
      <ClampText
        text={item}
        maxChars={130}
        className="min-w-0 text-sm font-medium leading-relaxed text-[var(--text)]"
      />
    </SurfaceCard>
  );
}

export default function AchievementsSection({ achievements }) {
  if (!Array.isArray(achievements) || achievements.length === 0) return null;

  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Achievements
          </p>
        </MotionReveal>

        <div className="mt-6">
          <HorizontalSlider
            items={achievements}
            label="Achievements"
            getKey={(_item, idx) => `ach-${idx}`}
            renderItem={(item) => <AchievementCard item={item} />}
          />
        </div>
      </div>
    </section>
  );
}
