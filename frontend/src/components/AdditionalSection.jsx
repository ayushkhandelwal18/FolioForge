import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

export function slugifySectionTitle(title, index) {
  const slug = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug ? `extra-${slug}-${index}` : `extra-section-${index}`;
}

export default function AdditionalSection({ sections }) {
  const validSections = Array.isArray(sections)
    ? sections.filter((s) => s?.title?.trim() && Array.isArray(s.items) && s.items.length > 0)
    : [];

  if (validSections.length === 0) return null;

  return (
    <>
      {validSections.map((section, index) => {
        const isSingle = section.items.length === 1;
        return (
          <section
            key={`${section.title}-${index}`}
            id={slugifySectionTitle(section.title, index)}
            className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
          >
            <div className="container-page">
              <MotionReveal>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
                  {section.title}
                </p>

                <div
                  className={`mt-6 grid gap-4 ${
                    isSingle ? 'max-w-2xl grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {section.items.map((item, itemIdx) => (
                    <SurfaceCard key={itemIdx} interactive padding="p-4 sm:p-5">
                      <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text)]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--highlight)]" />
                        <span className="wrap-anywhere">{item}</span>
                      </div>
                    </SurfaceCard>
                  ))}
                </div>
              </MotionReveal>
            </div>
          </section>
        );
      })}
    </>
  );
}
