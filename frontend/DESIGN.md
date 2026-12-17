# FolioForge Design System (`frontend/DESIGN.md`)

FolioForge uses a calm, high-contrast black, green, and orange design system across both the **Landing Page** and the **Portfolio Template**. No blue, indigo, or purple colors appear anywhere.

## Theme & Color Tokens

**Light theme is always the default**, even when the OS prefers dark mode. Dark mode activates only when toggled by the user (`localStorage` key `folioforge_theme`).

| Token | CSS Variable | Light (default) | Dark | Usage |
| --- | --- | --- | --- | --- |
| Background | `--bg` | `#FAFAF7` | `#0A0A0A` | Page background |
| Surface | `--surface` | `#FFFFFF` | `#151515` | Card and bar surfaces |
| Subtle Surface | `--surface-subtle` | `#F3F2EE` | `#1F1F1F` | Chips and preview chrome |
| Primary Text | `--text` | `#0F0F0F` | `#F5F5F4` | Headings and body copy |
| Muted Text | `--text-muted` | `#57534E` | `#A8A29E` | Secondary metadata |
| Border | `--border` | `#E7E5E4` | `#2A2A2A` | 1px card/section borders |
| Primary (Green) | `--primary` | `#15803D` | `#4ADE80` | Buttons and links |
| Text on Primary | `--on-primary` | `#FFFFFF` | `#0A0A0A` | Text inside `.btn-primary` |
| Highlight (Orange) | `--highlight` | `#C2410C` | `#FB923C` | Small accents only: section labels, timeline dots, hover accents |

## Typography & Layout

- **Headings (`h1`–`h3`, `.font-heading`)**: `Space Grotesk` (`500`, `600`, `700`)
- **Body**: `Inter` (`400`, `500`, `600`)
- **Container**: `1140px` max width (`.container-page`)
- **Cards**: `16px` radius (`--radius-card`), `1px` border (`--border`), soft shadows (`--shadow-card`) via `SurfaceCard`

## Motion

- **Lenis** (`useLenis.js`): Smooth inertia page scrolling (`anchors: { offset: -76 }`) and horizontal slider wheel passthrough so vertical page scrolling never gets stuck over horizontal sliders.
- **Framer Motion** (`<MotionConfig reducedMotion="user">`):
  - Top `ScrollProgressBar` (`scaleX`)
  - Staggered hero entrance, fade-and-rise section reveals (`MotionReveal`), card lift on hover (`.card-interactive`), animated `ThemeToggle`, and animated mobile menus (`transform` and `opacity` only).
- Honors `prefers-reduced-motion`.

## Surface Contracts

- **No photo or avatar anywhere** in the landing upload UI or generated portfolio.
- **Portfolio section order**: `Navbar` -> `Hero` -> `About` -> `Education` -> `Experience` (hidden if empty, letting `Projects` follow `Education` directly) -> `Projects` -> `Skills` -> `Hackathons` -> `Certifications` -> `Achievements` -> `AdditionalSections` -> `Contact` -> `Footer`.
- **Reusable `HorizontalSlider`**: Used by `Projects`, `Skills`, `Hackathons`, `Certifications`, and `Achievements`. Shows 3 cards on desktop, 2 on tablet, 1 + peek on mobile; renders clean grid layouts without arrows or `"Scroll to see more"` hint when 1–2 items fit; clamps long text with `"Read more"`.
