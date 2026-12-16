import MotionReveal from './MotionReveal.jsx';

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
      {validSections.map((section, index) => (
        <section
          key={`${section.title}-${index}`}
          id={slugifySectionTitle(section.title, index)}
          className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16"
        >
          <MotionReveal>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {section.title}
            </h2>
            <ul className="mt-5 space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-relaxed text-[var(--text-muted)]">
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx} className="wrap-anywhere flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </section>
      ))}
    </>
  );
}
