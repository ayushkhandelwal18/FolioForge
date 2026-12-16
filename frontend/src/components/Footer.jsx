import { ArrowUp } from 'lucide-react';
import { SocialLinks } from './SocialLinks.jsx';

export default function Footer({ portfolio }) {
  const year = new Date().getFullYear();
  const name = portfolio?.name || 'Portfolio';

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="container-page flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="wrap-anywhere font-heading text-sm font-semibold text-[var(--text)]">
            {name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            &copy; {year} {name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SocialLinks links={portfolio?.links} email={portfolio?.email} variant="icon" />

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
