# Portfolio Template Redesign & Hero Identity Rules

Written against: 39d9ef3ab56a0c6617fd5088b346791860e2902c

## Evidence chain

- Surface: `folioforge/frontend/src/pages/PortfolioPage.jsx`, `folioforge/frontend/src/components/Navbar.jsx`, `folioforge/frontend/src/components/HeroSection.jsx`, `folioforge/frontend/src/components/AboutSection.jsx`, `folioforge/frontend/src/components/ExperienceSection.jsx`, `folioforge/frontend/src/components/ProjectsSection.jsx`, `folioforge/frontend/src/components/SkillsSection.jsx`, `folioforge/frontend/src/components/EducationSection.jsx`, `folioforge/frontend/src/components/HackathonsSection.jsx`, `folioforge/frontend/src/components/CredentialsSection.jsx`, `folioforge/frontend/src/components/AdditionalSection.jsx`, `folioforge/frontend/src/components/ContactSection.jsx`, `folioforge/frontend/src/components/Footer.jsx`
- Problem:
  1. `Navbar.jsx:48,94` labels the reset button `"Upload another resume"` instead of `"Upload another"`.
  2. `HeroSection.jsx:11-57` places the photo on the right (`sm:flex-row`), hides any avatar when `photoDataUrl` is missing instead of rendering a clean initials avatar, and renders raw `portfolio.headline` instead of the conditional identity block (current work / current study / both / fallback headline) without stray `"at"`, `"·"`, or dashes.
  3. `AboutSection.jsx:12-14` renders only a single summary paragraph without quick facts derived from portfolio data.
  4. `PortfolioPage.jsx:46-51,89-92` and `CredentialsSection.jsx` merge `certifications` and `achievements` under `"Recognition"` instead of distinct, compact-card sections (`Hackathons`, `Certifications`, `Achievements`, `other sections`) with individual nav links when present.
  5. `ProjectsSection.jsx:92` hardcodes `text-white` on the `Live` button (failing dark-mode `--accent-contrast` `#0B0F19`), and section cards lack `16px` radius, `1px` thin borders, soft shadows, and balanced single-item vs multi-item layouts (1 to 8 items).
  6. `ContactSection.jsx` has no clear call-to-action block, and `Footer.jsx` lacks social links and a `"Back to top"` action.
- Design evidence: Governing visual direction (`1120px` max width, `16px` card radius, `8px` spacing scale, `Plus Jakarta Sans` headings, `Inter` body, Light/Dark tokens, subtle hero glow/grid) and Portfolio Template specification (Navbar, Hero identity decision rules, About + quick facts, Experience timeline, 2-col Projects, grouped Skills chips with no percentage bars, Education cards, Hackathons/Certifications/Achievements/other compact cards, Contact CTA, Footer with name, social links, back to top).
- Owner: `folioforge/frontend/src/pages/PortfolioPage.jsx` and portfolio section components in `folioforge/frontend/src/components/`.
- Scope and affected surfaces: Entire generated portfolio surface rendered when `portfolio` is present in `folioforge/frontend/src/App.jsx:43-50`.
- Uncertainty: Date strings in `experience[].end` and `education[].end` come from resumes in varied formats (`"Present"`, `"Current"`, `"2027"`, `"May 2027"`, `"Expected 2026"`). A small pure helper must parse `"present"`/`"current"`/`"ongoing"` (case-insensitive) and extract 4-digit years or month-year dates safely so future end dates are detected without false positives.

## Design decision

Redesign the portfolio template on the shared `1120px` container and `SurfaceCard` primitives so every section stays balanced whether it holds 1 item or 8, replace the hero layout with a top/leading avatar (`photoDataUrl` or clean initials badge) followed by `NAME`, one strictly formatted identity block computed by `resolveHeroIdentity(portfolio)`, `location`, and action buttons (`Email`, `LinkedIn`, `GitHub`, `LeetCode`, plus `Website`/`others` when present), enrich About with strictly data-derived quick facts, split Certifications and Achievements into compact card grids alongside Hackathons and additional sections, upgrade Contact into a clear CTA card, and include social links + back-to-top in the Footer.

## Reuse

- Shared CSS classes & tokens from Plan 01 (`folioforge/frontend/src/index.css`): `.container-page` (`1120px`), `.card-surface`, `.card-interactive`, `.btn-primary`, `.hero-backdrop`.
- Shared components:
  - `folioforge/frontend/src/components/SurfaceCard.jsx`
  - `folioforge/frontend/src/components/MotionReveal.jsx`
  - `folioforge/frontend/src/components/ThemeToggle.jsx`
  - `folioforge/frontend/src/components/SocialLinks.jsx`
- Existing hooks: `folioforge/frontend/src/hooks/useActiveSection.js`.
- Exemplar: `folioforge/frontend/src/components/ProjectsSection.jsx` (link prioritization `demoUrl || repoUrl` and separate `GitHub`/`Live` buttons).

## Changes

1. `folioforge/frontend/src/utils/heroIdentity.js` (new pure helper)
   - Change: Export two pure helpers operating strictly on parsed `portfolio` data:
     - `getInitials(name)`: returns up to 2 uppercase initials from `name` (or `"P"` if empty).
     - `isCurrentOrFutureEnd(endValue, now = new Date())`: returns `true` if trimmed `endValue` matches `/^(present|current|ongoing|now|till date)$/i` OR contains a parseable month+year / 4-digit year strictly in the future relative to `now` (if only a 4-digit year `Y` is given, treat `Y > now.getFullYear()` as future; if `Month YYYY` is given, compare year and month; if `end` is empty, return `false`).
     - `resolveHeroIdentity(portfolio, now = new Date())`:
       - Find first `experience` item where `isCurrentOrFutureEnd(item.end, now)` is `true` and (`item.role` or `item.organization` is non-empty). Build work line cleanly without stray `"at"`: if both `role` and `organization` exist -> `"${role} at ${organization}"`; else whichever exists.
       - Find first `education` item where `isCurrentOrFutureEnd(item.end, now)` is `true` and (`item.degree` or `item.institution` or `item.start`/`item.end` is non-empty). Build study lines cleanly without stray `"·"` or dashes:
         - Line 1: `degree` (if non-empty).
         - Line 2: join non-empty `[institution, batch]` with `" · "`, where `batch` is `[start, end].filter(Boolean).join('–')` (only included if at least one of `start`/`end` exists).
       - Precedence:
         - Both current work and current study: `{ primary: workLine, secondary: studyLines }` (work first, college/study line below it).
         - Only current work: `{ primary: workLine, secondary: null }`.
         - Only current study: `{ primary: studyPrimary, secondary: studySecondary }`.
         - Neither: `{ primary: portfolio.headline?.trim() || '', secondary: null }`.
   - Preserve: Never invent missing fields; strip empty connectors.
   - Verify: Test unit cases for `"Present"`, future `"2028"`, past `"2022"`, missing company, missing batch start, both active, and neither active.

2. `folioforge/frontend/src/components/Navbar.jsx`
   - Change:
     - Use `.container-page` (`1120px`) instead of `max-w-5xl`.
     - Change reset button label (both desktop and mobile) from `"Upload another resume"` to `"Upload another"`.
     - Keep person's `name` on left, links only to sections that exist (with active highlight using `var(--accent-soft)` + `var(--accent-text)`), `ThemeToggle`, and `"Upload another"`.
     - Handle many sections gracefully (`overflow-x-auto` or compact `gap-1` with `whitespace-nowrap` on desktop nav so 7–9 links never wrap awkwardly).
   - Preserve: Mobile hamburger menu and `onReset` callback.
   - Verify: Active section updates on scroll; mobile menu opens/closes cleanly at `360px`.

3. `folioforge/frontend/src/components/HeroSection.jsx`
   - Change:
     - Wrap hero inside `.hero-backdrop` (`border-b border-[var(--border)]`) and `.container-page` (`py-14 sm:py-20`).
     - Order vertically / cleanly aligned:
       1. Photo (`photoDataUrl` rendered as `h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover border border-[var(--border)] shadow-sm`) **or** clean initials avatar (`h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border)] text-2xl sm:text-3xl font-bold text-[var(--accent-text)] font-heading flex items-center justify-center`).
       2. `h1` (`name || 'Portfolio'`) in `Plus Jakarta Sans`, `text-4xl sm:text-5xl font-bold tracking-tight`.
       3. Directly underneath `NAME`: the single identity block from `resolveHeroIdentity(portfolio)` (`primary` in `text-lg sm:text-xl font-medium text-[var(--text)]`, optional `secondary` directly below in `text-base text-[var(--text-muted)]`).
       4. Below identity block: `location` (with `MapPin` icon, only if present).
       5. Below location: action buttons via `SocialLinks` for `Email` (`mailto:`), `LinkedIn`, `GitHub`, `LeetCode` (plus `Website` / `others[]` if present — only rendered when present, external links open in new tab with `rel="noreferrer"`).
   - Preserve: `id="hero"`, `MotionReveal immediate`, and `wrap-anywhere` on long names/roles.
   - Verify: Test all 4 identity branches + with photo vs without photo (initials avatar).

4. `folioforge/frontend/src/components/AboutSection.jsx`
   - Change:
     - Use `.container-page` (`1120px`) and `py-14 sm:py-20`.
     - Present `summary` in large readable type (`text-lg sm:text-xl leading-relaxed text-[var(--text)] max-w-3xl`) alongside a responsive **Quick facts** card/grid (`SurfaceCard`) built **strictly** from present non-empty fields (only include a fact tile if that fact exists in `portfolio`):
       - `Location`: `portfolio.location` (if present)
       - `Experience`: e.g. `"${experience.length} role(s)"` (only if `experience.length > 0`)
       - `Projects`: `"${projects.length} built"` (only if `projects.length > 0`)
       - `Education`: top `education[0].degree` or `education[0].institution` (only if `education.length > 0`)
       - `Skill areas`: `"${validSkillGroups.length} categories"` (only if `skills` non-empty)
       - Never invent numbers, years of experience, or claims not directly derived from the JSON fields. If `summary` is empty AND no quick facts exist, hide the section.
   - Preserve: `id="about"`.
   - Verify: Layout looks balanced both when summary + 4 quick facts exist and when only 1–2 quick facts exist.

5. `folioforge/frontend/src/components/ExperienceSection.jsx`
   - Change:
     - Use `.container-page` (`1120px`) and `py-14 sm:py-20`.
     - Render each role inside a timeline node connected by a crisp vertical rail (`border-l border-[var(--border)]`) with `<SurfaceCard className="p-5 sm:p-6">` per entry so 1 entry feels substantial and 6–8 entries remain scannable and uncrowded.
     - Display `role`, `organization` (company), optional `type` badge, date range (`[start, end].filter(Boolean).join(' – ')`), and `points[]`.
   - Preserve: Returns `null` when `experience` is empty (so Projects comes right after About).
   - Verify: Looks balanced with 1 item and with 6+ items; no stray dash if `start` or `end` is missing.

6. `folioforge/frontend/src/components/ProjectsSection.jsx`
   - Change:
     - Use `.container-page` (`1120px`) and `py-14 sm:py-20`.
     - Use `<SurfaceCard as="article" interactive className="flex h-full flex-col justify-between p-6">` in a 2-column grid (`grid gap-6 md:grid-cols-2`; if `projects.length === 1`, allow full width or balanced single-column span `md:grid-cols-1 max-w-2xl`? Wait: keep 2-column grid `md:grid-cols-2` when `projects.length >= 2` and single-column `max-w-3xl` when `projects.length === 1` so 1 project never leaves a giant empty right half!).
     - Replace `text-white` on the `Live` button (`ProjectsSection.jsx:92`) with `.btn-primary` (`var(--accent)` background + `var(--accent-contrast)` text).
     - Keep project title clickable (`demoUrl || repoUrl`) with `ArrowUpRight`, plain `h3` when no URL exists, and separate `GitHub` and `Live` buttons when links exist.
   - Preserve: `tech[]` chips, `description`, `points[]`, `target="_blank" rel="noreferrer"`.
   - Verify: Single project, 3 projects, and 6–8 projects all look balanced; `Live` button contrast passes in dark mode (`#0B0F19` on `#818CF8`).

7. `folioforge/frontend/src/components/SkillsSection.jsx`
   - Change:
     - Use `.container-page` (`1120px`) and `py-14 sm:py-20`.
     - Adaptive grid (`validGroups.length === 1 ? 'grid-cols-1 max-w-3xl' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'`) with `<SurfaceCard interactive>` per category and wrapped skill chips (`rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium`). Strictly no percentage bars or proficiency meters.
   - Preserve: Filters out empty categories; hides section if none remain.
   - Verify: Balanced layout for 1, 2, 4, or 8 skill categories and long lists of skill chips.

8. `folioforge/frontend/src/components/EducationSection.jsx`
   - Change:
     - Use `.container-page` (`1120px`) and `py-14 sm:py-20`.
     - Adaptive card grid (`education.length === 1 ? 'grid-cols-1 max-w-3xl' : 'grid gap-5 md:grid-cols-2'`) using `<SurfaceCard interactive>` displaying `degree`, `institution` (college), batch (`[start, end].filter(Boolean).join(' – ')`), and `score` badge when present.
   - Preserve: Returns `null` if `education` is empty.
   - Verify: Clean alignment with 1 or 4 entries and no empty badges when `score` is empty.

9. `folioforge/frontend/src/components/HackathonsSection.jsx`, `CredentialsSection.jsx` (split or replaced by `CertificationsSection.jsx` + `AchievementsSection.jsx`), `AdditionalSection.jsx`
   - Change:
     - Replace combined `CredentialsSection.jsx` with two focused compact-card components (or clear individual sections inside `folioforge/frontend/src/components/`):
       - `CertificationsSection.jsx` (`id="certifications"`): compact card grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-3`, or `sm:grid-cols-2` when `<= 2` items) using `<SurfaceCard className="p-4 sm:p-5">` with subtle `Award` icon. Hidden if empty.
       - `AchievementsSection.jsx` (`id="achievements"`): compact card grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-3`, or `sm:grid-cols-2` when `<= 2` items) using `<SurfaceCard className="p-4 sm:p-5">` with subtle `Trophy` icon. Hidden if empty.
     - Update `HackathonsSection.jsx` (`id="hackathons"`): adaptive compact card grid (`hackathons.length === 1 ? 'max-w-2xl' : 'grid gap-4 sm:grid-cols-2'`) using `<SurfaceCard interactive className="p-5">`.
     - Update `AdditionalSection.jsx`: render each custom section in `additionalSections` (`[{ title, items[] }]`) as compact cards (`grid gap-4 sm:grid-cols-2` when `items.length >= 2`, single card when `items.length === 1`) inside `.container-page`.
   - Preserve: Hide any section and its navbar link if it has zero items.
   - Verify: Sections stay compact and balanced from 1 to 8 items without huge empty vertical gaps.

10. `folioforge/frontend/src/components/ContactSection.jsx` and `folioforge/frontend/src/components/Footer.jsx`
    - Change:
      - `ContactSection.jsx`: Render a clear CTA `<SurfaceCard className="p-8 sm:p-10">` inside `.container-page` (`py-14 sm:py-20`):
        - Heading (`"Get in touch"`), concise supporting line (`"Interested in working together or discussing an opportunity? Reach out directly."`), primary `.btn-primary` button (`mailto:${email}` `"Send an email"` when `email` exists), plus `phone`, `location`, and `SocialLinks` below/beside it (omitting `email` pill from `SocialLinks` if already shown as primary CTA button, or keeping concise link buttons).
      - `Footer.jsx`: Render `.container-page` row with:
        - Left: person's `name` + copyright year.
        - Center/Right: compact social icon links (only those present in `portfolio.links` and `email`) + a `"Back to top"` anchor/button (`href="#hero"` with `ArrowUp` icon).
    - Preserve: `hasContactData(portfolio)` empty guard on `ContactSection`.
    - Verify: Contact section renders cleanly even if only social links exist (no `email`), and Footer `"Back to top"` scrolls smoothly to `#hero` (or jumps instantly under `prefers-reduced-motion`).

11. `folioforge/frontend/src/pages/PortfolioPage.jsx`
    - Change:
      - Wire updated sections and nav links in exact order:
        `About` (`about`), `Experience` (`experience`), `Projects` (`projects`), `Skills` (`skills`), `Education` (`education`), `Hackathons` (`hackathons`), `Certifications` (`certifications`), `Achievements` (`achievements`), each `additionalSections` entry, `Contact` (`contact`).
      - Pass `portfolio` (including `email`, `links`) to `Footer`.
    - Preserve: `useActiveSection` hook integration and `sessionStorage` data flow from `App.jsx`.
    - Verify: Navbar links match rendered sections 1:1; when `experience` is empty, `Projects` immediately follows `About`.

## Scope

- Inherit: Plan 01 tokens, fonts, `.container-page`, `.btn-primary`, `SurfaceCard`, `MotionReveal`, and `SocialLinks`.
- Verify: All 4 hero identity permutations (`work only`, `study only`, `both`, `neither`), missing photo (initials avatar), fresher resume (no `experience`), 1-item sections, 8-item sections, and long names/URLs at `360px` to `1280px`.
- Exclude: `LandingPage.jsx` and backend parsing/LLM files (`folioforge/backend/*`).

## Validation

- Product: Portfolio renders solely from extracted JSON + optional photo in `sessionStorage` with zero manual entry; `"Upload another"` returns cleanly to the landing page.
- Interface:
  - Test synthetic portfolio payloads covering: (a) currently working + studying, (b) fresher with 0 experience + 1 project + 8 skills, (c) long names/URLs/titles at `360px`, `768px`, and `1280px` in light and dark themes.
  - Verify hero renders photo or initials avatar -> `NAME` -> identity block without stray `"at"`, `"·"`, or dashes -> `location` -> available link buttons.
  - Verify `Certifications`, `Achievements`, `Hackathons`, and `additionalSections` appear in nav only when non-empty.
- System: Confirm no `text-white` remains on `--accent` buttons, no percentage bars exist in Skills, and `CredentialsSection.jsx` is removed or replaced cleanly without dead imports.
- Repository: `cd folioforge/frontend && npm run build` → builds cleanly with 0 errors.

## Stop conditions

- Stop if the backend JSON schema in `folioforge/backend/src/schemas/portfolioSchema.js` changes field names (`experience[].organization`, `projects[].demoUrl`, `projects[].repoUrl`, `hackathons`, `additionalSections`).

## Design documentation

- After acceptance and validation: Document the portfolio hero identity precedence rules, section order, adaptive 1-to-8 item grid rules, and empty-section hiding contract in `folioforge/frontend/DESIGN.md` (created in Plan 01).
