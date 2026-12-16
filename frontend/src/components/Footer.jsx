export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--text-faint)] sm:flex-row sm:px-6">
        <p className="wrap-anywhere text-center sm:text-left">
          &copy; {year} {name || 'Portfolio'}. All rights reserved.
        </p>
        <p>Generated with FolioForge</p>
      </div>
    </footer>
  );
}
