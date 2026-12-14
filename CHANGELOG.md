# Changelog

All notable changes to this portfolio site are documented here, in English.

## [Unreleased] — Lane A (item 95)

### Added

- Responsive native `<dialog>` Curriculum Vitae viewer (`CvDialog.tsx`, `CvDocument.tsx`, `src/data/cv.ts`) aligned to the neo-brutalist Sunlit Overworld and Midnight Cartridge palettes, wired to all internal CV triggers (`Header.tsx`, `Hero.tsx`, `Contact.tsx`) with `Print` and `Close` actions, `Tab`/`Shift+Tab` focus trap, `Escape`/backdrop dismissal, exact trigger focus restoration, mobile vertical scrolling, distinct `SEMA`/`SMART` entries with `44px`-tall spaced Play Store link buttons, and a `Public Projects` group that preserves open-source wording strictly for verified MIT-licensed repositories (`Kuron Mobile`, `Kuron Security`) while describing `KomikTap Web` as a public storefront repository and `Kuron Studio` as a collaborative workspace project.
- Single-column A4 ATS-oriented `@media print` layout scoped to `.cv-dialog-open` so ordinary browser printing with the CV dialog closed prints the portfolio page normally instead of a blank sheet; when the CV dialog is open, prints directly from the `Print` button as a balanced two-page A4 PDF (`10.5pt` `HelveticaNeue` embedded TrueType fonts, white background, Title-Case headings, restrained `#1f3a52` slate-ink accent, distinct Role/Company/Location/Period rhythm, grouped projects, and 11 clickable PDF URI annotations) while keeping `/resume.pdf` unchanged.
- Faithfully implemented the approved neo-brutalist retro pixel design (`e1051` / `DESIGN_SPEC.md` v3.2.0) across all React entrypoints with both approved palettes:
  - **Sunlit Overworld** (light default)
  - **Midnight Cartridge** (dark theme, wired into `ThemeProvider` via `localStorage`, `.dark` class, `data-theme`, and `data-palette` without any prototype review toolbar).
- Sticky header (`Header.tsx` + `ThemeToggle.tsx`) with skip link, Shirokun pixel brand sprite, section anchor links (`Work`, `About`, `Contact`), theme switcher button, `/resume.pdf` `CV` link, and accessible mobile drawer (`Escape` close with focus return, synchronous drawer collapse before scroll calculation, hash fragment update, and target heading focus transfer).
- Hero section (`Hero.tsx`, `Clouds.tsx`, `PixelArt.tsx`) featuring 3-layer slowly drifting pixel clouds, subtle sky sparkles, West Java coastal mobile diorama, pixel turf horizon, pointer-fine bounded parallax, `IntersectionObserver` + `visibilitychange` + `prefers-reduced-motion` playback management, and wordless WAAPI `View Work` button impact anchored locally at `#hero-work-cta` with `0ms` navigation delay.
- Editorial `Selected Work` section (`Projects.tsx`) with SEMA & SMART maintenance spread, outlined `SEMA & SMART · MOBILE WORKFLOW` illustration slab, commercial project directory, and verified public GitHub directory (excluded HTTP 404 repository links `asix-quiz-app` and `jukir_a6`).
- `Experience & Background` (`About.tsx`), `Contact & CV` (`Contact.tsx`), native `<dialog>` QRIS enlargement (`QrisDialog.tsx`) preserving `/donation_qris.jpeg` bytes with backdrop/Escape close and focus restoration, and `Footer.tsx`.

### Changed

- Updated `index.html` title, metadata, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`), and pixel brand sprite favicon (`/favicon.ico` and SVG icon).
- Updated portfolio contact email and `mailto:` link to `khoirul.20998@gmail.com` per owner instruction.
- Scoped SEMA & SMART claims to ongoing maintenance (production bug fixes, Flutter SDK and package dependency upgrades, app stability, and Play Store compatibility) and aligned Medior Mobile Developer summary wording to "Contributed to mobile delivery" per CV.
- Kept repository `public/resume.pdf` and `dist/resume.pdf` on the pre-implementation tracked release PDF (owner-supplied Desktop CV is served only in the local loopback preview override outside `public/` and `dist/`).
