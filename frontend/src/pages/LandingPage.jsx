import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  FileSearch,
  FileText,
  LayoutTemplate,
  Link2,
  Loader2,
  MonitorSmartphone,
  ShieldCheck,
  SunMoon,
  Upload,
} from 'lucide-react';
import BrandMark from '../components/BrandMark.jsx';
import MotionReveal from '../components/MotionReveal.jsx';
import SurfaceCard from '../components/SurfaceCard.jsx';
import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import PortfolioPreviewMockup from '../components/landing/PortfolioPreviewMockup.jsx';

const MAX_PDF_BYTES = 5 * 1024 * 1024;
const LOADING_STEPS = ['Reading PDF', 'Understanding resume', 'Building portfolio'];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Upload',
    description:
      'Drop your PDF resume (up to 5 MB). No sign-up, forms, or manual data entry required.',
    icon: Upload,
  },
  {
    step: '02',
    title: 'Extract',
    description:
      'FolioForge reads text across every page and maps hidden PDF hyperlinks to their matching sections.',
    icon: FileSearch,
  },
  {
    step: '03',
    title: 'Portfolio',
    description:
      'Get a structured, recruiter-friendly portfolio immediately with empty sections omitted automatically.',
    icon: LayoutTemplate,
  },
];

const REAL_FEATURES = [
  {
    title: 'Automatic parsing',
    description:
      'Extracts summary, education, experience, projects, skills, hackathons, and certifications directly from your PDF.',
    icon: FileText,
  },
  {
    title: 'Clickable links',
    description:
      'Reads PDF link annotations behind labels like GitHub, LinkedIn, or Live and verifies every URL against the source document.',
    icon: Link2,
  },
  {
    title: 'Light and dark themes',
    description:
      'Opens in crisp light mode by default with an animated toggle to switch to dark mode anytime.',
    icon: SunMoon,
  },
  {
    title: 'Responsive sliders',
    description:
      'Scales cleanly from 360px mobile screens to desktop with equal-height horizontal card sliders and full keyboard navigation.',
    icon: MonitorSmartphone,
  },
];

const HERO_STAGGER = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function LandingPage({
  theme,
  onToggleTheme,
  onUploadResume,
  isLoading,
  error,
  onScrollToTarget,
}) {
  const fileInputRef = useRef(null);
  const uploadSectionRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setActiveStep(0);
      return;
    }
    setActiveStep(0);
    const t1 = setTimeout(() => setActiveStep(1), 1100);
    const t2 = setTimeout(() => setActiveStep(2), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isLoading]);

  const handleSelectedFile = (file) => {
    setLocalError('');
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setLocalError('Only PDF files are accepted. Please select a .pdf resume.');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setLocalError('File exceeds the 5 MB limit. Please upload a smaller PDF.');
      return;
    }

    onUploadResume(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (isLoading) return;
    const file = e.dataTransfer.files?.[0];
    handleSelectedFile(file);
  };

  const handleTriggerUpload = () => {
    onScrollToTarget(uploadSectionRef.current || '#upload-card', -96);
    if (!isLoading) {
      setTimeout(() => {
        fileInputRef.current?.click();
      }, 220);
    }
  };

  const displayError = localError || error;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <LandingNavbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onTriggerUpload={handleTriggerUpload}
        onScrollToTarget={onScrollToTarget}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-backdrop border-b border-[var(--border)] py-14 sm:py-20 lg:py-24">
          <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              variants={HERO_STAGGER}
              initial="hidden"
              animate="show"
              className="min-w-0 lg:col-span-6"
            >
              <motion.p
                variants={HERO_ITEM}
                className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]"
              >
                PDF resume to website
              </motion.p>

              <motion.h1
                variants={HERO_ITEM}
                className="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl sm:leading-[1.1]"
              >
                Turn your PDF resume into a clean portfolio.
              </motion.h1>

              <motion.p
                variants={HERO_ITEM}
                className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
              >
                Upload your resume once and get a structured, recruiter-ready portfolio website automatically — zero forms, zero manual entry.
              </motion.p>

              <motion.div
                variants={HERO_ITEM}
                id="upload-card"
                ref={uploadSectionRef}
                className="mt-8"
              >
                {isLoading ? (
                  <SurfaceCard padding="p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <Loader2 className="h-5 w-5 animate-spin text-[var(--primary)]" />
                      <span className="font-heading text-sm font-semibold text-[var(--text)]">
                        Building your portfolio...
                      </span>
                    </div>

                    <ol className="mt-6 space-y-3.5">
                      {LOADING_STEPS.map((label, idx) => {
                        const isDone = idx < activeStep;
                        const isCurrent = idx === activeStep;
                        return (
                          <li key={label} className="flex items-center gap-3 text-sm">
                            {isDone ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                            ) : isCurrent ? (
                              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--primary)]" />
                            ) : (
                              <span className="h-4 w-4 shrink-0 rounded-full border border-[var(--border)]" />
                            )}
                            <span
                              className={
                                isDone || isCurrent
                                  ? 'font-medium text-[var(--text)]'
                                  : 'text-[var(--text-muted)]'
                              }
                            >
                              {label}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </SurfaceCard>
                ) : (
                  <SurfaceCard padding="p-4 sm:p-5">
                    <button
                      type="button"
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full cursor-pointer rounded-xl border-2 border-dashed px-5 py-9 text-center transition-colors sm:px-6 ${
                        isDragging
                          ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                          : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--primary)]'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          handleSelectedFile(file);
                        }}
                      />

                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                        <FileText className="h-6 w-6" />
                      </div>

                      <p className="mt-4 text-sm font-semibold text-[var(--text)] sm:text-base">
                        Drag and drop your PDF resume here
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        PDF only, up to 5 MB
                      </p>

                      <span className="btn-primary mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold">
                        <Upload className="h-4 w-4" />
                        <span>Upload resume PDF</span>
                      </span>
                    </button>
                  </SurfaceCard>
                )}

                {displayError && !isLoading && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-3 text-left text-sm text-[var(--danger-text)]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="wrap-anywhere">{displayError}</span>
                  </div>
                )}
              </motion.div>
            </motion.div>

            <MotionReveal immediate delay={0.14} className="min-w-0 lg:col-span-6">
              <PortfolioPreviewMockup />
            </MotionReveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container-page">
            <MotionReveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
                How it works
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Three steps from resume PDF to portfolio
              </h2>
            </MotionReveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <MotionReveal key={item.step} delay={idx * 0.06} className="h-full">
                    <SurfaceCard interactive className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-heading rounded-md bg-[var(--highlight-soft)] px-2 py-0.5 text-xs font-bold tracking-wider text-[var(--highlight)]">
                            {item.step}
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-[var(--text)]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>
                    </SurfaceCard>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="container-page">
            <MotionReveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
                Features
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Built for clarity, not clutter
              </h2>
            </MotionReveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {REAL_FEATURES.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <MotionReveal key={feature.title} delay={idx * 0.05} className="h-full">
                    <SurfaceCard interactive className="h-full">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {feature.description}
                      </p>
                    </SurfaceCard>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Privacy note */}
        <section className="border-t border-[var(--border)] py-12">
          <div className="container-page">
            <MotionReveal>
              <SurfaceCard className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    No database, session-only processing
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    FolioForge has no database and never stores your PDF on disk. Your resume text is extracted in memory and processed by Google Gemini to structure your portfolio, which stays in your browser session.
                  </p>
                </div>
              </SurfaceCard>
            </MotionReveal>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="border-t border-[var(--border)] py-16 sm:py-24">
          <div className="container-page">
            <MotionReveal>
              <SurfaceCard padding="p-8 sm:p-12" className="text-center">
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  Ready to turn your resume into a portfolio?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Drop your PDF resume above and inspect every section in seconds.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleTriggerUpload}
                    className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload your resume</span>
                  </button>
                </div>
              </SurfaceCard>
            </MotionReveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="container-page flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <BrandMark size="sm" />
            <p className="text-xs text-[var(--text-muted)]">
              Resume to portfolio, without manual entry.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-[var(--text-muted)]">
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onScrollToTarget('#how-it-works');
              }}
              className="transition-colors hover:text-[var(--primary)]"
            >
              How it works
            </a>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                onScrollToTarget('#features');
              }}
              className="transition-colors hover:text-[var(--primary)]"
            >
              Features
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
