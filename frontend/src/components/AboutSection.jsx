import MotionReveal from './MotionReveal.jsx';

export default function AboutSection({ summary }) {
  if (!summary?.trim()) return null;

  return (
    <section id="about" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          About
        </h2>
        <p className="wrap-anywhere mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {summary}
        </p>
      </MotionReveal>
    </section>
  );
}
