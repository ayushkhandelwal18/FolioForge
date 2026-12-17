export default function BrandMark({ size = 'md' }) {
  const iconBox = size === 'sm' ? 'h-7 w-7 rounded-lg' : 'h-8 w-8 rounded-lg';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center bg-[var(--primary)] text-[var(--on-primary)] ${iconBox}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M6 4h11" />
          <path d="M6 12h8" />
          <path d="M6 4v16" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--highlight)] ring-2 ring-[var(--bg)]" />
      </span>
      <span className={`font-heading font-bold tracking-tight text-[var(--text)] ${textSize}`}>
        FolioForge
      </span>
    </span>
  );
}
