# FolioForge SaaS Landing Page Redesign

Written against: 39d9ef3ab56a0c6617fd5088b346791860e2902c

## Evidence chain

- Surface: `folioforge/frontend/src/pages/LandingPage.jsx`
- Problem:
  1. Header (`LandingPage.jsx:123-128`) contains only plain text `"FolioForge"` and `ThemeToggle` inside `max-w-4xl` — it is not sticky, has no mobile menu, and lacks `"How it works"`, `"Features"`, and `"Upload resume"` navigation controls.
  2. Hero (`LandingPage.jsx:130-289`) is a single centered `max-w-2xl` block with `"FolioForge"` as `h1` and no HTML/CSS portfolio preview. Line `227` hardcodes `text-white` on `bg-[var(--accent)]`, failing dark-mode `--accent-contrast` (`#0B0F19` on `#818CF8`).
  3. The page lacks the required **How it works** (3 steps: Upload, Extract, Portfolio), **Features** (4 real capabilities), **Privacy note** (no database; resume text sent to Google Gemini for processing), **Closing CTA**, and **Footer**.
- Design evidence: Governing SaaS landing page requirements + visual direction tokens (`#FAFAF9`/`#0B0F19`, `#FFFFFF`/`#131928`, `#4F46E5`/`#818CF8`, `Plus Jakarta Sans` + `Inter`, `1120px` max width, `16px` card radius, `8px` spacing scale, hero-only subtle glow/grid, `200–500ms` scroll motion, no fake testimonials/user counts/logos/pricing).
- Owner: `folioforge/frontend/src/pages/LandingPage.jsx` (and modular landing subcomponents under `folioforge/frontend/src/components/landing/`).
- Scope and affected surfaces: Landing surface rendered when `portfolio` is null in `folioforge/frontend/src/App.jsx:51-61`.
- Uncertainty: None. Every section, copy constraint, and upload/photo state behavior is fully specified.

## Design decision

Replace the single-card landing view with a focused, modern SaaS landing experience structured around the `1120px` container and `8px` spacing grid: a sticky responsive navbar (`BrandMark`, `"How it works"`, `"Features"`, `ThemeToggle`, `"Upload resume"`), a two-column hero with subtle `.hero-backdrop` glow/grid pairing a confident headline + drag-and-drop PDF upload card (preserving loading steps, error alerts, and optional photo picker) with a neutral HTML/CSS portfolio preview mockup, followed by 3-step "How it works", 4 real "Features", an honest privacy note, a closing CTA that triggers/scrolls to upload, and a minimal footer. Avoid all fabricated social proof (no testimonials, user counts, company logos, or pricing).

## Reuse

- Shared tokens & classes from Plan 01 (`folioforge/frontend/src/index.css`): `.container-page` (`1120px`), `.card-surface` (`16px` radius, `1px` border, soft shadow), `.card-interactive`, `.btn-primary` (`--accent` + `--accent-contrast`), `.hero-backdrop`.
- Shared components:
  - `folioforge/frontend/src/components/BrandMark.jsx`
  - `folioforge/frontend/src/components/ThemeToggle.jsx`
  - `folioforge/frontend/src/components/MotionReveal.jsx`
  - `folioforge/frontend/src/components/SurfaceCard.jsx`
- Existing upload, PDF validation (`MAX_PDF_BYTES`), image resize (`resizeImageToDataUrl`), and 3-step loading state (`Reading PDF`, `Understanding resume`, `Building portfolio`) in `folioforge/frontend/src/pages/LandingPage.jsx:14-119`.
- Exemplar: `folioforge/frontend/src/components/Navbar.jsx` for mobile menu toggle pattern.

## Changes

1. `folioforge/frontend/src/components/landing/LandingNavbar.jsx` (new landing component)
   - Change: Create a sticky top navbar (`sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md`) inside `.container-page` (`1120px`) with:
     - Left: `BrandMark` linking to `#top`.
     - Center/Right desktop links (`md:flex`): `"How it works"` (`#how-it-works`) and `"Features"` (`#features`).
     - Right actions: `ThemeToggle` and `"Upload resume"` `.btn-primary` button (triggers `onTriggerUpload` or scrolls smoothly to `#upload-card` and opens file picker).
     - Mobile menu toggle (`< 768px`) expanding `"How it works"`, `"Features"`, and full-width `"Upload resume"` button.
   - Preserve: Clean keyboard accessibility (`aria-expanded`, `aria-label`).
   - Verify: Sticky header stays aligned to `1120px`, has zero horizontal overflow at `360px`, and closes mobile menu on link/CTA click.

2. `folioforge/frontend/src/components/landing/PortfolioPreviewMockup.jsx` (new landing component)
   - Change: Build a static, pure HTML/CSS wireframe preview of the generated portfolio inside a `.card-surface` window frame (macOS-style neutral header bar with 3 muted dots + subtle address pill `"portfolio"`). Inside it, render clean neutral placeholder blocks representing the real portfolio structure:
     - Header bar placeholder lines.
     - Hero block: neutral circular/rounded avatar placeholder (`bg-[var(--accent-soft)]` ring), wide name skeleton bar, narrower identity/role skeleton bar, and 3 small link pill placeholders.
     - Content grid: two neutral project card skeletons (title bar, 2 description lines, 3 small chip pills) + a compact skills row of neutral pills.
     - Zero fake names, zero fake metrics, zero stock photos, zero neon colors — strictly calm neutral placeholder blocks using `--surface-subtle`, `--border`, and restrained `--accent-soft` accents.
   - Preserve: Pure HTML/CSS (no extra images or network assets).
   - Verify: Looks balanced on desktop beside the upload card and stacks cleanly below on mobile (`< 1024px`) without breaking `360px` width.

3. `folioforge/frontend/src/pages/LandingPage.jsx`
   - Change: Refactor `LandingPage.jsx` to compose:
     - `<LandingNavbar />`
     - **Hero (`#top`)** inside `.hero-backdrop`:
       - Two-column responsive grid (`lg:grid-cols-12`, gap `32px`/`48px`, `1120px` max width):
         - Left (`lg:col-span-6`): Crisp SaaS `h1` (`Plus Jakarta Sans`, `text-4xl sm:text-5xl font-bold tracking-tight`, e.g. `"Turn your PDF resume into a clean portfolio."`), one supporting line (`"Upload your resume once. Get a structured, recruiter-ready portfolio website in seconds — no manual data entry."`), and the interactive upload card (`#upload-card`, `.card-surface` with inner dashed dropzone, PDF icon, `"Drag and drop your PDF resume here"`, `"PDF only, up to 5 MB"`, `.btn-primary` `"Upload resume PDF"` button), plus the compact optional `"Add photo (optional)"` control directly below the dropzone and error alert banner (`role="alert"`) when `displayError` is present. When `isLoading` is true, render the 3-step progress card (`Reading PDF`, `Understanding resume`, `Building portfolio`) inside `#upload-card`.
         - Right (`lg:col-span-6`): `<PortfolioPreviewMockup />` wrapped in `<MotionReveal immediate delay={0.08}>`.
     - **How it works (`#how-it-works`)** (`py-16 sm:py-24 border-t border-[var(--border)]`):
       - Section eyebrow + `h2` (`"From PDF to portfolio in three steps"`).
       - 3-column grid (`grid gap-6 md:grid-cols-3`) of `<SurfaceCard interactive>`:
         1. `01 · Upload` — Drop your PDF resume (up to 5 MB) and optionally attach a portrait photo.
         2. `02 · Extract` — Text, layout context, and hidden PDF hyperlinks are parsed and structured automatically.
         3. `03 · Portfolio` — Explore a clean, responsive portfolio ready to review in light or dark theme.
     - **Features (`#features`)** (`py-16 sm:py-24 border-t border-[var(--border)]`):
       - Section eyebrow + `h2` (`"Built for clarity, not clutter"`).
       - 2x2 grid (`grid gap-6 sm:grid-cols-2`) of `<SurfaceCard interactive>` covering strictly the 4 real features:
         1. **Automatic parsing** — Reads multi-page PDF resumes and structures experience, projects, skills, and education with zero form filling.
         2. **Clickable links** — Extracts hidden PDF hyperlink annotations and matches them to the right profiles, repositories, and live links.
         3. **Light and dark themes** — Follows your system preference on first load and remembers your choice across visits.
         4. **Responsive layout** — Scales cleanly from `360px` mobile screens to desktop with long-text and URL wrapping safeguards.
     - **Privacy note** (`py-12 border-t border-[var(--border)]`):
       - Compact `.card-surface` banner (`flex items-start gap-4 p-6`): Shield/Lock icon in `var(--accent-soft)` + clear statement: `"Privacy first: FolioForge has no database and does not store your resume on a server. Your PDF is parsed in memory, and extracted text is sent to Google Gemini solely to structure your portfolio. Results stay in your browser session."`
     - **Closing call to action** (`py-16 sm:py-24 border-t border-[var(--border)]`):
       - Centered `.card-surface` block (`p-8 sm:p-12 text-center`) with `h2`, one short line, and `.btn-primary` `"Upload your resume"` button that scrolls to `#upload-card` and opens the file input.
     - **Footer** (`border-t border-[var(--border)] py-8`):
       - `.container-page` row with `<BrandMark />`, short tagline (`"Resume to portfolio, without manual entry."`), and quick links (`How it works`, `Features`).
   - Preserve: Exact props signature (`theme`, `onToggleTheme`, `onUploadResume`, `userPhoto`, `onChangeUserPhoto`, `isLoading`, `error`), `MAX_PDF_BYTES` (`5 * 1024 * 1024`), `resizeImageToDataUrl`, `LOADING_STEPS`, drag-and-drop handlers, and `sessionStorage` integration via `App.jsx`.
   - Verify: Every copy string is factual; zero testimonials, user counts, company logos, or pricing exist anywhere on the page.

## Scope

- Inherit: Shared tokens, fonts, and primitives from Plan 01.
- Verify: Upload flow, loading state, optional photo preview/change/remove, error alert display, and mobile menu interaction.
- Exclude: `PortfolioPage.jsx` and backend endpoints (`POST /api/portfolio`).

## Validation

- Product: Dropping or selecting a `.pdf` triggers `onUploadResume(file)` and shows the 3-step progress state; selecting a photo previews and persists via `onChangeUserPhoto`; clicking `"Upload resume"` in navbar or closing CTA opens/scrolls to the upload flow.
- Interface: Test at `360px`, `768px`, and `1280px` in light (`#FAFAF9`) and dark (`#0B0F19`) themes; confirm hero subtle grid/glow appears only in hero, `.btn-primary` uses `#FFFFFF` text in light mode and `#0B0F19` text in dark mode, and no horizontal scroll occurs.
- System: Confirm `LandingPage.jsx` reuses `BrandMark`, `ThemeToggle`, `MotionReveal`, and `SurfaceCard` with zero duplicate token definitions.
- Repository: `cd folioforge/frontend && npm run build` → builds cleanly with 0 errors.

## Stop conditions

- Stop if `App.jsx` changes `LandingPage` props or if `PortfolioPreviewMockup` introduces any non-neutral/invented persona data.

## Design documentation

- After acceptance and validation: Record the landing page section sequence, real-features list, and privacy-note contract in `folioforge/frontend/DESIGN.md` (created in Plan 01).
