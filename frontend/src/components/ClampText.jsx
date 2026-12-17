import { useState } from 'react';

export default function ClampText({ text, maxChars = 150, className = '' }) {
  const [expanded, setExpanded] = useState(false);
  const clean = String(text || '').trim();
  if (!clean) return null;

  const needsClamp = clean.length > maxChars;
  const shown = !needsClamp || expanded ? clean : `${clean.slice(0, maxChars).trimEnd()}…`;

  return (
    <div className={className}>
      <p className="wrap-anywhere">{shown}</p>
      {needsClamp && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-1.5 cursor-pointer text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}
