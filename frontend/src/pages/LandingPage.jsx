import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { motion } from 'framer-motion';
import ThemeToggle from '../components/ThemeToggle.jsx';

const MAX_PDF_BYTES = 5 * 1024 * 1024;
const LOADING_STEPS = [
  'Reading PDF',
  'Understanding resume',
  'Building portfolio',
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

  const displayError = localError || error;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="text-base font-semibold tracking-tight text-[var(--text)]">
          FolioForge
        </span>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 pb-16 pt-6 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-full text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
            FolioForge
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[var(--text-muted)] sm:text-base">
            Upload your PDF resume to generate a clean, recruiter-ready portfolio automatically.
          </p>

          {isLoading ? (
            <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-left shadow-xs">
              <div className="flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" />
                <span className="text-sm font-semibold text-[var(--text)]">
                  Crafting your portfolio...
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
                            : 'text-[var(--text-faint)]'
                        }
                      >
                        {label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <div className="mt-8">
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
                className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 transition-colors sm:p-10 ${
                  isDragging
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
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

                <p className="mt-4 text-sm font-medium text-[var(--text)] sm:text-base">
                  Drag and drop your PDF resume here
                </p>
                <p className="mt-1 text-xs text-[var(--text-faint)]">
                  PDF only, up to 5 MB
                </p>

                <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]">
                  <Upload className="h-4 w-4" />
                  <span>Upload resume PDF</span>
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />

                {userPhoto ? (
                  <div className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs">
                    <img
                      src={userPhoto}
                      alt="Selected profile preview"
                      className="h-6 w-6 rounded-full object-cover"
                    />
                    <span className="font-medium text-[var(--text)]">Custom photo ready</span>
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="text-[var(--accent-text)] hover:underline"
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeUserPhoto('')}
                      aria-label="Remove custom photo"
                      className="text-[var(--text-faint)] hover:text-[var(--danger-text)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Add photo (optional)</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {displayError && !isLoading && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-3 text-left text-sm text-[var(--danger-text)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{displayError}</span>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
