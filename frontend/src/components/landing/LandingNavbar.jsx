import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Upload, X } from 'lucide-react';
import BrandMark from '../BrandMark.jsx';
import ThemeToggle from '../ThemeToggle.jsx';

export default function LandingNavbar({
  theme,
  onToggleTheme,
  onTriggerUpload,
  onScrollToTarget,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e, selector) => {
    e.preventDefault();
    setMobileOpen(false);
    onScrollToTarget(selector);
  };

  const handleUploadClick = () => {
    setMobileOpen(false);
    onTriggerUpload();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="container-page flex items-center justify-between gap-4 py-3.5">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          aria-label="FolioForge home"
          className="shrink-0"
        >
          <BrandMark size="sm" />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Landing navigation">
          <a
            href="#how-it-works"
            onClick={(e) => handleNavClick(e, '#how-it-works')}
            className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
          >
            How it works
          </a>
          <a
            href="#features"
            onClick={(e) => handleNavClick(e, '#features')}
            className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
          >
            Features
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={handleUploadClick}
            className="btn-primary hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            <Upload className="h-4 w-4" />
            <span>Upload resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--border)] bg-[var(--surface)] md:hidden"
          >
            <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile navigation">
              <a
                href="#how-it-works"
                onClick={(e) => handleNavClick(e, '#how-it-works')}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              >
                How it works
              </a>
              <a
                href="#features"
                onClick={(e) => handleNavClick(e, '#features')}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              >
                Features
              </a>
              <button
                type="button"
                onClick={handleUploadClick}
                className="btn-primary mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <Upload className="h-4 w-4" />
                <span>Upload resume</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
