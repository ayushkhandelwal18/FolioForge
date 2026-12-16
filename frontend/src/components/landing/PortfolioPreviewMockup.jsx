import SurfaceCard from '../SurfaceCard.jsx';

export default function PortfolioPreviewMockup() {
  return (
    <SurfaceCard padding="p-0" className="overflow-hidden" aria-hidden="true">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
        </div>
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
          Generated portfolio preview
        </div>
        <div className="hidden sm:block sm:w-10" />
      </div>

      {/* Portfolio wireframe blocks */}
      <div className="space-y-6 p-5 sm:p-6">
        {/* Mini navbar placeholder */}
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="h-3 w-24 rounded-full bg-[var(--text)]/20" />
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-10 rounded-full bg-[var(--surface-subtle)]" />
            <div className="h-2.5 w-12 rounded-full bg-[var(--surface-subtle)]" />
            <div className="h-2.5 w-10 rounded-full bg-[var(--surface-subtle)]" />
          </div>
        </div>

        {/* Hero wireframe */}
        <div className="space-y-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)]">
              <div className="h-5 w-5 rounded-full bg-[var(--accent)]/30" />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-40 max-w-full rounded-full bg-[var(--text)]/25" />
              <div className="h-3 w-56 max-w-full rounded-full bg-[var(--text-muted)]/20" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <div className="h-6 w-16 rounded-lg border border-[var(--border)] bg-[var(--bg)]" />
            <div className="h-6 w-20 rounded-lg border border-[var(--border)] bg-[var(--bg)]" />
            <div className="h-6 w-18 rounded-lg border border-[var(--border)] bg-[var(--bg)]" />
          </div>
        </div>

        {/* Projects wireframe */}
        <div className="space-y-2.5">
          <div className="h-2.5 w-16 rounded-full bg-[var(--accent)]/40" />
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
              >
                <div className="h-3.5 w-28 rounded-full bg-[var(--text)]/20" />
                <div className="space-y-1.5">
                  <div className="h-2.5 w-full rounded-full bg-[var(--text-muted)]/15" />
                  <div className="h-2.5 w-4/5 rounded-full bg-[var(--text-muted)]/15" />
                </div>
                <div className="flex gap-1.5 pt-1">
                  <div className="h-4 w-11 rounded-md bg-[var(--surface-subtle)]" />
                  <div className="h-4 w-12 rounded-md bg-[var(--surface-subtle)]" />
                  <div className="h-4 w-10 rounded-md bg-[var(--surface-subtle)]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills wireframe */}
        <div className="space-y-2">
          <div className="h-2.5 w-12 rounded-full bg-[var(--accent)]/40" />
          <div className="flex flex-wrap gap-1.5">
            <div className="h-5 w-16 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-14 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-20 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-14 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-16 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
