# Design Tokens, Typography, and Shared UI Primitives

Written against: 39d9ef3ab56a0c6617fd5088b346791860e2902c

## Evidence chain

- Surface: `folioforge/frontend/index.html`, `folioforge/frontend/src/index.css`, `folioforge/frontend/src/App.jsx`, `folioforge/frontend/src/components/ThemeToggle.jsx`, `folioforge/frontend/src/components/MotionReveal.jsx`, `folioforge/frontend/src/components/SocialLinks.jsx`
- Problem: Current tokens in `src/index.css` use legacy neutral/indigo values (`#fafafa`, `#0b0f17`, `#4338ca`, `#6366f1`) without a `--accent-contrast` token, causing primary buttons (`LandingPage.jsx:227`, `ProjectsSection.jsx:92`) to hardcode `text-white` (which breaks contrast against dark-mode `#818CF8` accent). `index.html` loads only `Inter`, missing `Plus Jakarta Sans` for headings. Layout widths (`max-w-2xl`, `max-w-4xl`, `max-w-5xl`) and card radii (`rounded-xl`) diverge from the required `1120px` container and `16px` card radius, and `frontend/DESIGN.md` does not exist.
- Design evidence: Governing visual direction provided for FolioForge:
  - Light tokens: background `#FAFAF9`, surface `#FFFFFF`, text `#18181B`, muted text `#52525B`, border `#E4E4E7`, accent `#4F46E5`, text on accent `#FFFFFF`.
  - Dark tokens: background `#0B0F19`, surface `#131928`, text `#F1F5F9`, muted text `#94A3B8`, border `#242C3F`, accent `#818CF8`, text on accent `#0B0F19`.
  - Fonts: `Plus Jakarta Sans` for headings, `Inter` for body.
  - Layout & elevation: `8px` spacing scale, `1120px` max width, `16px` card radius, thin borders, soft shadows, subtle accent glow or grid allowed only in hero areas.
  - Motion: `200ms` to `500ms` fade and rise on scroll, slight card lift on hover, respect `prefers-reduced-motion`.
- Owner: `folioforge/frontend/src/index.css` (design tokens), `folioforge/frontend/index.html` (font loading), `folioforge/frontend/src/components/` (shared UI primitives), `folioforge/frontend/DESIGN.md` (canonical design documentation).
- Scope and affected surfaces: All frontend surfaces (`LandingPage.jsx`, `PortfolioPage.jsx`, and every component under `folioforge/frontend/src/components/`).
- Uncertainty: None. Every token value, font family, container width, radius, and motion rule is explicitly specified.

## Design decision

Establish one canonical design-token system in `folioforge/frontend/src/index.css` mapped to the governing Light and Dark palettes (including `--accent-contrast`, `--shadow-card`, `--radius-card`, and subtle hero backdrop utilities `.hero-glow` and `.hero-grid`), load `Plus Jakarta Sans` + `Inter` in `index.html`, and standardize shared layout, card, badge, motion, and social-link primitives so both the landing page and portfolio template inherit identical colors, typography, spacing, borders, shadows, and reduced-motion behavior without per-component hardcoding.

## Reuse

- Existing CSS variable theme mechanism: `:root` and `:root[data-theme="dark"]` driven by `useTheme` (`folioforge/frontend/src/hooks/useTheme.js`).
- Existing `MotionConfig` wrapper (`reducedMotion="user"`) in `folioforge/frontend/src/App.jsx:42`.
- Existing shared components to refine rather than duplicate:
  - `folioforge/frontend/src/components/ThemeToggle.jsx`
  - `folioforge/frontend/src/components/MotionReveal.jsx`
  - `folioforge/frontend/src/components/SocialLinks.jsx`
- New shared primitives justified by cross-surface reuse (shared by both `LandingPage` and `PortfolioPage`):
  - `folioforge/frontend/src/components/BrandMark.jsx` (shared SVG monogram/mark + `FolioForge` wordmark used by Landing navbar/footer)
  - `folioforge/frontend/src/components/SurfaceCard.jsx` (canonical `16px` radius, `1px` thin border, soft shadow, optional subtle hover lift respecting `prefers-reduced-motion`)
- Exemplar: `folioforge/frontend/src/components/MotionReveal.jsx`

## Changes

1. `folioforge/frontend/index.html`
   - Change: Update the Google Fonts `<link>` to load both `Plus Jakarta Sans` (weights `600`, `700`, `800`) and `Inter` (weights `400`, `500`, `600`). Keep `preconnect` links and page title `"FolioForge — Resume to Portfolio"`.
   - Preserve: Root mount `#root` and module script `/src/main.jsx`.
   - Verify: Computed `font-family` on `h1`–`h3` resolves to `"Plus Jakarta Sans"` and body text resolves to `"Inter"`.

2. `folioforge/frontend/src/index.css`
   - Change:
     - Define exact light tokens on `:root`:
       - `--bg: #FAFAF9;`
       - `--surface: #FFFFFF;`
       - `--surface-subtle: #F4F4F5;`
       - `--text: #18181B;`
       - `--text-muted: #52525B;`
       - `--border: #E4E4E7;`
       - `--accent: #4F46E5;`
       - `--accent-hover: #4338CA;`
       - `--accent-soft: rgba(79, 70, 229, 0.08);`
       - `--accent-text: #4F46E5;`
       - `--accent-contrast: #FFFFFF;`
       - `--shadow-card: 0 1px 2px rgba(24, 24, 27, 0.04), 0 6px 20px rgba(24, 24, 27, 0.04);`
       - `--shadow-card-hover: 0 4px 12px rgba(24, 24, 27, 0.06), 0 12px 28px rgba(79, 70, 229, 0.08);`
       - `--hero-grid-line: rgba(24, 24, 27, 0.045);`
       - `--hero-glow: rgba(79, 70, 229, 0.09);`
       - Preserve semantic danger tokens (`--danger-bg`, `--danger-border`, `--danger-text`) with clear contrast on `#FAFAF9`/`#FFFFFF`.
     - Define exact dark tokens on `:root[data-theme="dark"]`:
       - `--bg: #0B0F19;`
       - `--surface: #131928;`
       - `--surface-subtle: #1B2336;`
       - `--text: #F1F5F9;`
       - `--text-muted: #94A3B8;`
       - `--border: #242C3F;`
       - `--accent: #818CF8;`
       - `--accent-hover: #A5B4FC;`
       - `--accent-soft: rgba(129, 140, 248, 0.14);`
       - `--accent-text: #818CF8;`
       - `--accent-contrast: #0B0F19;`
       - `--shadow-card: 0 1px 2px rgba(0, 0, 0, 0.25), 0 8px 24px rgba(0, 0, 0, 0.22);`
       - `--shadow-card-hover: 0 8px 24px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(129, 140, 248, 0.12);`
       - `--hero-grid-line: rgba(241, 245, 249, 0.04);`
       - `--hero-glow: rgba(129, 140, 248, 0.14);`
     - Set typography defaults: `body` uses `"Inter", system-ui, sans-serif`; `h1, h2, h3, .font-heading` use `"Plus Jakarta Sans", "Inter", system-ui, sans-serif`.
     - Add shared utility classes:
       - `.container-page`: `max-width: 1120px; margin-inline: auto; padding-inline: 16px;` (and `24px` at `>= 640px`).
       - `.card-surface`: `background: var(--surface); border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow-card);`
       - `.card-interactive`: smooth `240ms` transition on `transform`, `box-shadow`, `border-color`; on hover (`@media (hover: hover)`), `transform: translateY(-2px); box-shadow: var(--shadow-card-hover); border-color: color-mix(in srgb, var(--accent) 45%, var(--border));`. Disabled inside `@media (prefers-reduced-motion: reduce)`.
       - `.btn-primary`: `background: var(--accent); color: var(--accent-contrast);` with hover `background: var(--accent-hover);` (never hardcode `text-white`).
       - `.hero-backdrop`: subtle radial accent glow (`var(--hero-glow)`) and hairline grid (`var(--hero-grid-line)`) masked with radial fade so it is strictly confined to hero sections.
   - Preserve: `.wrap-anywhere` rule, `overflow-x: hidden` on `body`, and `scroll-behavior: auto` under `@media (prefers-reduced-motion: reduce)`.
   - Verify: Switching `data-theme="dark"` flips every surface, text, border, accent, and accent-contrast color with readable contrast (`#0B0F19` text on `#818CF8` buttons in dark mode, `#FFFFFF` text on `#4F46E5` buttons in light mode).

3. `folioforge/frontend/src/components/MotionReveal.jsx`
   - Change: Keep fade + rise (`initial={{ opacity: 0, y: 16 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.12 }}`), use `duration: 0.36` (within `200ms–500ms` range) and `[0.22, 1, 0.36, 1]` easing. Add optional `immediate` prop for above-the-fold hero reveals (`initial` -> `animate` instead of waiting on `whileInView`).
   - Preserve: Export name and compatibility with existing callers; relies on `App.jsx`'s `<MotionConfig reducedMotion="user">` so `prefers-reduced-motion` disables movement.
   - Verify: Hero animates immediately on mount; lower sections animate once on scroll within `200ms–500ms`; reduced motion suppresses `y` translation.

4. `folioforge/frontend/src/components/SurfaceCard.jsx` (new shared primitive)
   - Change: Create a lightweight wrapper rendering `.card-surface` (`rounded-[16px]`, `1px` border, soft shadow) with `interactive = false` prop (adds `.card-interactive` hover lift) and `padding = 'p-6'` (`24px`, matching the `8px` spacing scale).
   - Preserve: Clean semantic element support via `as` prop (`'div'` or `'article'`).
   - Verify: Cards across Landing and Portfolio use `16px` radius, `1px` border, soft shadow, and `8px`-multiple spacing.

5. `folioforge/frontend/src/components/ThemeToggle.jsx`
   - Change: Restyle to match new tokens (`h-10 w-10` or `h-9 w-9`, `rounded-xl`, `1px` border `var(--border)`, `bg-[var(--surface)]`, muted text transitioning to primary text and subtle border accent on hover).
   - Preserve: `theme` and `onToggle` props and accessible `aria-label`.
   - Verify: Toggle switches theme cleanly in both Landing and Portfolio navbars.

6. `folioforge/frontend/src/components/SocialLinks.jsx`
   - Change: Update link pill/button styling to use `--surface`, `--border`, `--text-muted`, `--accent`, and `rounded-xl` (`12px` inner buttons inside `16px` cards/hero), supporting `size` (`'default' | 'compact'`) and consistent icon alignment for `Email` (`mailto:`), `LinkedIn`, `GitHub`, `LeetCode`, `Website`, and `others[]`. All external links keep `target="_blank" rel="noreferrer"`.
   - Preserve: Renders only items that are present; never renders placeholders for missing links.
   - Verify: Long email/URL labels truncate cleanly at `360px` viewport without overflowing horizontally.

7. `folioforge/frontend/src/components/BrandMark.jsx` (new shared primitive)
   - Change: Render a crisp minimal geometric monogram SVG (`28px` / `32px` rounded-lg badge in `var(--accent)` with `var(--accent-contrast)` stroke) paired with `"FolioForge"` in `Plus Jakarta Sans` (`font-bold tracking-tight`).
   - Preserve: Reusable across Landing navbar and Landing footer.
   - Verify: Crisp in both light (`#4F46E5` / `#FFFFFF`) and dark (`#818CF8` / `#0B0F19`) themes.

8. `folioforge/frontend/DESIGN.md` (new design documentation file)
   - Change: Create `folioforge/frontend/DESIGN.md` documenting:
     - Governing color token table (Light & Dark hex values + semantic tokens).
     - Typography (`Plus Jakarta Sans` headings, `Inter` body, scale & line heights).
     - Layout & spacing (`8px` grid, `1120px` max width, `16px` card radius, thin `1px` borders, soft shadows).
     - Surface rules (hero-only subtle glow/grid; no neon, no heavy gradients, no clutter).
     - Motion contract (`200–500ms` fade/rise, subtle hover lift, `prefers-reduced-motion`).
     - Surface summaries for Landing Page and Portfolio Template (including the Hero identity block decision tree and section empty-state hiding rule).
   - Preserve: Accuracy with implemented CSS variables and components.
   - Verify: Every token name and hex value in `DESIGN.md` matches `src/index.css`.

## Scope

- Inherit: All components in `folioforge/frontend/src/pages/` and `folioforge/frontend/src/components/`.
- Verify: `LandingPage.jsx`, `PortfolioPage.jsx`, `ProjectsSection.jsx`, and `Navbar.jsx` pick up `--accent-contrast`, `1120px` container width, `16px` card radius, and `Plus Jakarta Sans` headings without contrast or overflow regressions.
- Exclude: `folioforge/backend/*`, `usePortfolioSession.js`, `portfolioApi.js`, and `useActiveSection.js` logic.

## Validation

- Product: Switching light/dark mode keeps readable contrast on all text, borders, surfaces, and accent CTAs across both surfaces.
- Interface: Inspect rendered app at `360px`, `768px`, and `1280px` in light and dark mode; confirm `h1–h3` use `Plus Jakarta Sans`, body uses `Inter`, containers align to `1120px`, cards have `16px` radius + `1px` border + soft shadow, and `prefers-reduced-motion` suppresses animations.
- System: Confirm no hardcoded `text-white` remains on `--accent` buttons and all token definitions live in `src/index.css` and `frontend/DESIGN.md`.
- Repository: `cd folioforge/frontend && npm run build` → builds cleanly with 0 errors.

## Stop conditions

- Stop if `useTheme.js` changes the `data-theme` attribute contract, or if Tailwind v4 utility classes fail to resolve CSS variable references in `npm run build`.

## Design documentation

- After acceptance and validation: Create `folioforge/frontend/DESIGN.md` as specified in Change #8 so future frontend changes reference a single source of truth.
