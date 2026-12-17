# FolioForge

FolioForge turns a PDF resume into a responsive, recruiter-friendly personal portfolio website in seconds with zero manual data entry.

## Features

- **Automatic PDF Parsing**: Extracts text in reading order across all pages and matches hidden PDF hyperlink annotations (such as "GitHub", "LinkedIn", or "Live") to their surrounding text context.
- **Single-Call Structured AI Extraction**: Uses Google Gemini with a strict JSON response schema and Zod validation, ensuring only verified facts and URLs present in your PDF are included.
- **Dynamic Portfolio Template**: Derives the hero identity line directly from active work/education or headline data, hides any empty section and its nav link (so Projects follow Education directly when Experience is absent), and renders Projects, Skills, Hackathons, Certifications, and Achievements in equal-height horizontal sliders with `"Read more"` text clamping.
- **Smooth Scrolling & Motion**: Uses Lenis for inertia scrolling (with horizontal slider wheel passthrough) and Framer Motion for scroll progress, staggered hero reveals, hover lifts, and animated theme/menu transitions while respecting `prefers-reduced-motion`.
- **Session Persistence & Light-First Theme**: Opens in light theme by default with a dark mode toggle saved in `localStorage`, and caches generated portfolios in `sessionStorage` so refreshes do not cost extra AI calls.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lenis, Lucide Icons
- **Backend**: Node.js, Express, Multer (memory storage), `pdfjs-dist`, Zod
- **AI**: Google Gemini via `@google/genai`

## Design System

The frontend uses a black, green, and orange design system documented in [frontend/DESIGN.md](frontend/DESIGN.md):

- **Typography**: `Space Grotesk` for headings, `Inter` for body
- **Layout**: `1140px` max width, `16px` card radius, thin `1px` borders, soft shadows
- **Themes**: Light default (`#FAFAF7` / `#FFFFFF` / `#15803D` / `#C2410C`) and Dark toggle (`#0A0A0A` / `#151515` / `#4ADE80` / `#FB923C`)

## Setup & Run

### 1. Prerequisites

- Node.js 20+ and npm
- A Google Gemini API key

### 2. Get a Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/apikey).
2. Sign in with your Google account and click **Create API key**.
3. Copy the generated key.

### 3. Configure Environment Variables

Copy `backend/.env.example` to `backend/.env` and add your Gemini API key:

```bash
cd folioforge/backend
cp .env.example .env
```

On Windows PowerShell:

```powershell
cd folioforge/backend
Copy-Item .env.example .env
```

Edit `backend/.env`:

| Variable | Description | Default |
| --- | --- | --- |
| `GEMINI_API_KEY` | Your Google Gemini API key (required) | `""` |
| `GEMINI_MODEL` | Primary Gemini model ID | `gemini-3.5-flash-lite` |
| `GEMINI_FALLBACK_MODEL` | Optional model ID used on a single `503` retry | `gemini-3.1-flash-lite` (when primary is `gemini-3.5-flash-lite`) |
| `PORT` | Backend server port | `5000` |
| `CLIENT_ORIGIN` | Allowed CORS origin for the frontend | `http://localhost:5173` |

### 4. Install Dependencies & Start

Open two terminals:

**Terminal 1 — Backend:**

```bash
cd folioforge/backend
npm install
npm run dev
```

**Terminal 2 — Frontend:**

```bash
cd folioforge/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Vite proxies `/api` requests to `http://127.0.0.1:5000`.

## Folder Structure

```text
folioforge/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── controllers/
│       │   └── portfolioController.js
│       ├── middleware/
│       │   ├── errorMiddleware.js
│       │   └── uploadMiddleware.js
│       ├── routes/
│       │   └── portfolioRoutes.js
│       ├── schemas/
│       │   └── portfolioSchema.js
│       ├── services/
│       │   ├── llmService.js
│       │   └── pdfService.js
│       └── utils/
│           └── appError.js
└── frontend/
    ├── DESIGN.md
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── api/
        │   └── portfolioApi.js
        ├── components/
        │   ├── AboutSection.jsx
        │   ├── AchievementsSection.jsx
        │   ├── AdditionalSection.jsx
        │   ├── BrandMark.jsx
        │   ├── CertificationsSection.jsx
        │   ├── ClampText.jsx
        │   ├── ContactSection.jsx
        │   ├── EducationSection.jsx
        │   ├── ExperienceSection.jsx
        │   ├── Footer.jsx
        │   ├── HackathonsSection.jsx
        │   ├── HeroSection.jsx
        │   ├── HorizontalSlider.jsx
        │   ├── MotionReveal.jsx
        │   ├── Navbar.jsx
        │   ├── ProjectsSection.jsx
        │   ├── ScrollProgressBar.jsx
        │   ├── SkillsSection.jsx
        │   ├── SocialLinks.jsx
        │   ├── SurfaceCard.jsx
        │   ├── ThemeToggle.jsx
        │   └── landing/
        │       ├── LandingNavbar.jsx
        │       └── PortfolioPreviewMockup.jsx
        ├── hooks/
        │   ├── useActiveSection.js
        │   ├── useLenis.js
        │   ├── usePortfolioSession.js
        │   └── useTheme.js
        ├── pages/
        │   ├── LandingPage.jsx
        │   └── PortfolioPage.jsx
        └── utils/
            └── heroIdentity.js
```

## How It Works

1. **Upload**: The user drops a PDF resume (max 5 MB) on the landing page.
2. **Validation & Extraction**: Multer holds the file in memory while middleware checks the MIME type and `%PDF` magic bytes. `pdfService.js` extracts all page text and maps PDF link annotation rectangles to nearby text lines.
3. **Structured Generation**: If the PDF contains readable text, `llmService.js` makes a single Gemini request with a strict JSON schema and rules that prevent inventing facts or links.
4. **Verification**: The response is validated with Zod, non-resume documents are rejected, and every URL is verified against links found in the PDF text or annotations.
5. **Render & Cache**: The frontend renders the portfolio (`Navbar`, `Hero`, `About`, `Education`, `Experience`, `Projects`, `Skills`, `Hackathons`, `Certifications`, `Achievements`, custom sections, `Contact`, `Footer`), omits empty sections, and persists the result in `sessionStorage`.

## Error Handling

All API errors return `{ "error": { "code": "...", "message": "..." } }` without exposing stack traces or secrets:

- `NO_FILE`, `INVALID_FILE_TYPE`, `FILE_TOO_LARGE`: Rejects missing, non-PDF, or oversized (>5 MB) uploads.
- `CORRUPT_PDF`, `PASSWORD_PROTECTED`, `NO_READABLE_TEXT`: Catches damaged, encrypted, or image-only PDFs before any AI call is made.
- `NOT_A_RESUME`: Rejects valid PDFs that are not resumes or CVs.
- `MISSING_API_KEY`, `RATE_LIMIT` (429), `MODEL_UNAVAILABLE` (503), `INVALID_LLM_OUTPUT` (502): Handles server configuration and Gemini API limits cleanly (no automatic retry on 429; at most one retry on 503).
- `BACKEND_UNAVAILABLE` (502): Returned by the Vite dev proxy if the backend server on port `5000` is stopped or unreachable.

## Limitations

- **Scanned or Image-Only PDFs**: FolioForge does not run OCR; PDFs without selectable text are rejected.
- **Free-Tier Rate Limits**: Gemini free-tier keys have per-minute and daily request quotas. Requests hitting HTTP 429 fail immediately without retries to preserve quota.
- **Session Storage**: Generated portfolios live in browser `sessionStorage` and are cleared when the tab is closed or when uploading another resume.

## Screenshots

Place screenshots in `screenshots/` and link them below:

- Landing Page: `screenshots/landing.png`
- Portfolio (Light Mode): `screenshots/portfolio-light.png`
- Portfolio (Dark Mode): `screenshots/portfolio-dark.png`
