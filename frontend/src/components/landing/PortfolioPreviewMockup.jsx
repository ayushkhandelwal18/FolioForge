import { motion } from 'framer-motion';
import SurfaceCard from '../SurfaceCard.jsx';

export default function PortfolioPreviewMockup() {
  return (
    <SurfaceCard padding="p-0" className="overflow-hidden" aria-hidden="true">
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
        </div>
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
          Portfolio preview
        </div>
        <div className="hidden sm:block sm:w-10" />
      </div>

      {/* Animated HTML/CSS portfolio wireframe (no photo/avatar block) */}
      <div className="space-y-6 p-5 sm:p-6">
        {/* Top portfolio nav */}
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div className="h-3 w-24 rounded-full bg-[var(--text)]/20" />
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-10 rounded-full bg-[var(--surface-subtle)]" />
            <div className="h-2.5 w-12 rounded-full bg-[var(--surface-subtle)]" />
            <div className="h-2.5 w-10 rounded-full bg-[var(--surface-subtle)]" />
          </div>
        </div>

        {/* Hero block */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          <div className="h-2 w-14 rounded-full bg-[var(--highlight)]/70" />
          <div className="h-5 w-48 max-w-full rounded-full bg-[var(--text)]/25" />
          <div className="h-3.5 w-64 max-w-full rounded-full bg-[var(--text-muted)]/20" />
          <div className="flex flex-wrap gap-2 pt-1">
            <div className="h-6 w-16 rounded-lg bg-[var(--primary)]/20" />
            <div className="h-6 w-20 rounded-lg border border-[var(--border)] bg-[var(--bg)]" />
            <div className="h-6 w-16 rounded-lg border border-[var(--border)] bg-[var(--bg)]" />
          </div>
        </motion.div>

        {/* Horizontal slider preview strip */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-2 w-16 rounded-full bg-[var(--highlight)]/70" />
            <div className="flex gap-1.5">
              <span className="h-4 w-4 rounded-md border border-[var(--border)] bg-[var(--bg)]" />
              <span className="h-4 w-4 rounded-md border border-[var(--border)] bg-[var(--bg)]" />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((idx) => (
              <motion.div
                key={idx}
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  delay: idx * 0.55,
                  ease: 'easeInOut',
                }}
                className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5"
              >
                <div className="h-3.5 w-28 rounded-full bg-[var(--text)]/20" />
                <div className="space-y-1.5">
                  <div className="h-2.5 w-full rounded-full bg-[var(--text-muted)]/15" />
                  <div className="h-2.5 w-4/5 rounded-full bg-[var(--text-muted)]/15" />
                </div>
                <div className="flex gap-1.5 pt-1">
                  <div className="h-4 w-11 rounded-md bg-[var(--surface-subtle)]" />
                  <div className="h-4 w-12 rounded-md bg-[var(--primary)]/18" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills preview row */}
        <div className="space-y-2">
          <div className="h-2 w-12 rounded-full bg-[var(--highlight)]/70" />
          <div className="flex flex-wrap gap-1.5">
            <div className="h-5 w-16 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-14 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-20 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
            <div className="h-5 w-14 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]" />
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
