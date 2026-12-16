import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileSearch,
  FileText,
  ImagePlus,
  LayoutTemplate,
  Link2,
  Loader2,
  MonitorSmartphone,
  ShieldCheck,
  SunMoon,
  Trash2,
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
      'Drop your PDF resume (up to 5 MB) and optionally attach a portrait photo stored only in your browser.',
    icon: Upload,
  },
  {
    step: '02',
    title: 'Extract',
    description:
      'FolioForge reads your text, preserves layout context, and matches hidden PDF hyperlinks to each section.',
    icon: FileSearch,
  },
  {
    step: '03',
    title: 'Portfolio',
    description:
      'Review a structured, recruiter-friendly portfolio immediately with empty sections automatically omitted.',
    icon: LayoutTemplate,
  },
];

const REAL_FEATURES = [
  {
    title: 'Automatic parsing',
    description:
      'Extracts experience, projects, skills, education, hackathons, and certifications from your PDF with zero manual entry.',
    icon: FileText,
  },
  {
    title: 'Clickable links',
    description:
      'Detects embedded PDF link annotations behind words like GitHub, LinkedIn, or Live and connects them cleanly.',
    icon: Link2,
  },
  {
    title: 'Light and dark themes',
    description:
      'Matches your system appearance by default and lets visitors toggle themes with high-contrast readability.',
    icon: SunMoon,
  },
  {
    title: 'Responsive layout',
    description:
      'Adapts smoothly from 360px mobile viewports to wide desktops while wrapping long titles, skills, and URLs cleanly.',
    icon: MonitorSmartphone,
  },
];

function resizeImageToDataUrl(file, maxSize = 400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function LandingPage({
  theme,
  onToggleTheme,
  onUploadResume,
  userPhoto,
  onChangeUserPhoto,
  isLoading,
  error,
}) {
  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);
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

  const handlePhotoChange = async (e) => {
    setLocalError('');
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setLocalError('Please choose a valid image file (PNG, JPG, or WebP) for your photo.');
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onChangeUserPhoto(dataUrl);
    } catch (err) {
      setLocalError(err.message || 'Could not process the selected photo.');
    }
  };

  const handleTriggerUpload = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!isLoading) {
      setTimeout(() => {
        fileInputRef.current?.click();
      }, 150);
    }
  };

  const displayError = localError || error;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <LandingNavbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onTriggerUpload={handleTriggerUpload}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-backdrop border-b border-[var(--border)] py-14 sm:py-20 lg:py-24">
          <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionReveal immediate className="min-w-0 lg:col-span-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl sm:leading-[1.12]">
                Turn your PDF resume into a clean portfolio.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                Upload your resume once and get a structured, recruiter-friendly portfolio website automatically — no manual entry.
              </p>

              <div id="upload-card" ref={uploadSectionRef} className="mt-8">
                {isLoading ? (
                  <SurfaceCard padding="p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" />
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
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                            ) : isCurrent ? (
                              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--accent)]" />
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
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      className={`cursor-pointer rounded-xl border-2 border-dashed px-5 py-8 text-center transition-colors sm:px-6 ${
                        isDragging
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]/60'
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

                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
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
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoChange}
                      />

                      {userPhoto ? (
                        <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <img
                              src={userPhoto}
                              alt="Selected profile preview"
                              className="h-7 w-7 shrink-0 rounded-full object-cover"
                            />
                            <span className="truncate font-medium text-[var(--text)]">
                              Custom photo added
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <button
                              type="button"
                              onClick={() => photoInputRef.current?.click()}
                              className="font-medium text-[var(--accent-text)] hover:underline"
                            >
                              Change
                            </button>
                            <button
                              type="button"
                              onClick={() => onChangeUserPhoto('')}
                              aria-label="Remove custom photo"
                              className="text-[var(--text-muted)] hover:text-[var(--danger-text)]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => photoInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          <span>Add photo (optional)</span>
                        </button>
                      )}
                    </div>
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
              </div>
            </MotionReveal>

            <MotionReveal immediate delay={0.08} className="min-w-0 lg:col-span-6">
              <PortfolioPreviewMockup />
            </MotionReveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 py-16 sm:py-24">
          <div className="container-page">
            <MotionReveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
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
                  <MotionReveal key={item.step} delay={idx * 0.05} className="h-full">
                    <SurfaceCard interactive className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-heading text-xs font-bold tracking-wider text-[var(--text-muted)]">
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
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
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
                  <MotionReveal key={feature.title} delay={idx * 0.04} className="h-full">
                    <SurfaceCard interactive className="h-full">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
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
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    No database, session-only results
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    FolioForge has no database and does not store your PDF on disk. Your resume text and links are extracted in memory and sent to Google Gemini solely to structure your portfolio, which stays in your browser session.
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
            <a href="#how-it-works" className="transition-colors hover:text-[var(--text)]">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-[var(--text)]">
              Features
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
