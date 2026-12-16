# FolioForge Design System (`frontend/DESIGN.md`)

FolioForge follows a calm, modern SaaS aesthetic across two surfaces: the **Landing Page** and the **Generated Portfolio Template**.

## Color Tokens

Defined in `src/index.css` via `:root` and `:root[data-theme="dark"]` (controlled by `useTheme` via `data-theme`):

| Token | CSS Variable | Light | Dark |
| --- | --- | --- | --- |
| Background | `--bg` | `#FAFAF9` | `#0B0F19` |
| Surface | `--surface` | `#FFFFFF` | `#131928` |
| Subtle Surface | `--surface-subtle` | `#F4F4F5` | `#1B2336` |
| Primary Text | `--text` | `#18181B` | `#F1F5F9` |
| Muted Text | `--text-muted` | `#52525B` | `#94A3B8` |
| Border | `--border` | `#E4E4E7` | `#242C3F` |
| Accent | `--accent` | `#4F46E5` | `#818CF8` |
| Text on Accent | `--accent-contrast` | `#FFFFFF` | `#0B0F19` |

Primary buttons must use `.btn-primary` (`var(--accent)` background with `var(--accent-contrast)` text) rather than hardcoded white text so dark-mode contrast remains high.

## Typography

- **Headings (`h1`–`h3`, `.font-heading`)**: `Plus Jakarta Sans` (`600`, `700`, `800`)
- **Body**: `Inter` (`400`, `500`, `600`)

## Layout, Spacing & Elevation

- **Spacing scale**: `8px` multiples (`gap-4`, `gap-6`, `p-6`, `py-16`, `py-24`)
- **Max container width**: `1120px` via `.container-page`
- **Cards**: `16px` radius (`--radius-card`), `1px` border (`--border`), soft shadow (`--shadow-card`) via `SurfaceCard` / `.card-surface`
- **Hero accent backdrop**: Subtle `.hero-backdrop` (radial glow + hairline grid) is permitted strictly inside hero areas. No neon or heavy gradients elsewhere.

## Motion

- Global `<MotionConfig reducedMotion="user">` in `src/App.jsx`
- Scroll and hero reveals (`MotionReveal`): `200–500ms` (`0.36s`) fade + subtle vertical rise
- Hover lift (`.card-interactive`): `-2px` vertical lift on hover devices, disabled under `prefers-reduced-motion: reduce`

## Surface Contracts

### Landing Page
- Sticky navbar (`BrandMark`, `How it works`, `Features`, `ThemeToggle`, `Upload resume` button, mobile menu)
- Hero with headline, supporting line, drag-and-drop upload card + optional photo control, and an HTML/CSS portfolio wireframe preview made of neutral placeholder blocks
- 3-step `How it works` (`Upload`, `Extract`, `Portfolio`)
- 4 real `Features` (`Automatic parsing`, `Clickable links`, `Light and dark themes`, `Responsive layout`)
- Honest privacy note (no database; resume text sent to Google Gemini for processing), closing CTA, and footer
- No fake testimonials, user counts, company logos, or pricing

### Portfolio Template
- Sticky navbar with person's name, links only to sections that exist, active section highlight, `ThemeToggle`, and `"Upload another"` button
- Hero: photo (or clean initials avatar), `NAME`, and one identity block derived strictly from parsed fields:
  - Currently working (`end` is `"Present"` or future): `Role at Company`
  - Currently studying (`end` is `"Present"` or future): `Degree` then `College · Batch start–end`
  - Both: work line first, college line below it
  - Neither: resume `headline`
  - Missing parts omit connectors (`at`, `·`, `–`) cleanly
  - Below identity block: `location` (if present), then action buttons for `Email` (`mailto:`), `LinkedIn`, `GitHub`, `LeetCode`, and additional present links
- Sections (hidden when empty): `About` (summary + data-derived quick facts), `Experience` (timeline), `Projects` (2-column cards, clickable title, `GitHub`/`Live` buttons), `Skills` (grouped cards with chips, no percentage bars), `Education`, `Hackathons`, `Certifications`, `Achievements`, `AdditionalSections`, `Contact` CTA, and `Footer` (name, social links, back to top)
- Adaptive card grids ensure balanced layouts from 1 to 8 items and at `360px`–`1440px` viewports.
