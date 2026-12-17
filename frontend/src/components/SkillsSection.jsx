import HorizontalSlider from './HorizontalSlider.jsx';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

function SkillGroupCard({ group }) {
  return (
    <SurfaceCard interactive className="flex h-full flex-col">
      {group.category && (
        <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
          {group.category}
        </h3>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item, itemIdx) => (
          <span
            key={itemIdx}
            className="wrap-anywhere rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
          >
            {item}
          </span>
        ))}
      </div>
    </SurfaceCard>
  );
}

export default function SkillsSection({ skills }) {
  const validGroups = Array.isArray(skills)
    ? skills.filter((group) => Array.isArray(group.items) && group.items.length > 0)
    : [];

  if (validGroups.length === 0) return null;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Skills
          </p>
        </MotionReveal>

        <div className="mt-6">
          <HorizontalSlider
            items={validGroups}
            label="Skills"
            getKey={(group, idx) => `${group.category}-${idx}`}
            renderItem={(group) => <SkillGroupCard group={group} />}
          />
        </div>
      </div>
    </section>
  );
}
