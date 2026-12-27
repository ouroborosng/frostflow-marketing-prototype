# FROSTFLOW Monorepo Build & Native GitHub Pages Deployment Guide (For Coding Agent)

## 1. Architectural Scope & Non-Negotiable Constraints
This Monorepo contains **8 completely standalone, production-layout Australian English (`en-AU`) static websites** (4 visual styles × 2 hardware specifications × 7 pages = 56 standalone HTML pages) plus governance documentation.

- **Native GitHub Pages Domain Only**: Do **NOT** add a `CNAME` file. Deployment targets GitHub's native URL (`https://<org-or-user>.github.io/<repo-name>/`).
- **Zero Test UI / Zero Switcher Bars**: None of the 8 websites inside `apps/<slug>/` may contain style switchers, spec toggles, or prototype banners. Every site must remain ready for standalone root deployment.
- **Pure `./` Relative Paths**: Keep all asset, font, stylesheet, script, and page links relative (`./assets/...`, `./spaces.html`) so each folder works identically via offline `file://`, GitHub Pages `/<repo>/<slug>/` subpaths, or root domain hosting.
- **Master Image Handling (WebP Deferred to Astro)**: Keep master `.jpg`/`.png` assets uncompressed to WebP inside the static prototypes; when migrating the winning prototype into Astro (`astro:assets` / `sharp`), configure Astro to output `.webp` and `.avif` derivatives from these masters to avoid double lossy compression.
- **Strict Open-Source Governance (Zero GSAP)**: Never install `gsap` or any non-OSI anti-compete restricted package. For Phase 2 scroll animations, use **Lenis** (`MIT`) + **Motion** (`MIT`) or **Anime.js** (`MIT`) + native CSS Scroll-Driven Animations. See `docs/COMMERCIAL_LICENSING_REVIEW.md`.
- **English-only project deliverables (`en-AU`)**: Use Australian English for all project-authored outputs, including website copy, documentation, review PDFs, captions and annotations. Do not include Chinese text or bilingual labels.
- **Strict `GLOSSARY.md` Compliance (`en-AU`)**:
  - Use **`FrostFlow Device`** / **`Device`** (never `machine`), **`Device Admin`** (never `System Admin`), and **`1:1 Single-Zone Setup`** / **`1:N Multi-Zone Setup`** (never `B2B` / `B2C`).
  - Never mention the internal `Web Portal`; direct all enquiries to `mailto:service@frost-flows.com`.
  - Maintain exact navigation order: `WHY COLD` → `SPACES` → `DEVICE` → `SUPPORT`.
  - Keep `./wellness-disclaimer.html` and `./privacy.html` in the `Legal & Privacy` footer column immediately after `Navigation`, not in the header.

## 2. Eight Semantic Standalone Prototype Paths
Once deployed via `.github/workflows/deploy-gh-pages.yml`, the sites resolve at:
- Showcase Directory: `https://<ORG>.github.io/<REPO>/`
1. `https://<ORG>.github.io/<REPO>/gunmetal-athletic-touch-panel/`
2. `https://<ORG>.github.io/<REPO>/gunmetal-athletic-button-panel/`
3. `https://<ORG>.github.io/<REPO>/arctic-architectural-touch-panel/`
4. `https://<ORG>.github.io/<REPO>/arctic-architectural-button-panel/`
5. `https://<ORG>.github.io/<REPO>/thermal-biosync-touch-panel/`
6. `https://<ORG>.github.io/<REPO>/thermal-biosync-button-panel/`
7. `https://<ORG>.github.io/<REPO>/cinematic-elements-touch-panel/`
8. `https://<ORG>.github.io/<REPO>/cinematic-elements-button-panel/`

## 3. Step-by-Step GitHub Pages Deployment Commands
```bash
git init -b main
git add .
git commit -m "feat: add 8 standalone en-AU semantic prototypes and OSI licensing review"
git remote add origin git@github.com:<YOUR_ORG>/<YOUR_REPO>.git
git push -u origin main
```
Then in GitHub repository **Settings → Pages → Build and deployment → Source**, select **`GitHub Actions`**. The workflow `.github/workflows/deploy-gh-pages.yml` will automatically assemble `./dist` (with `.nojekyll` and zero `CNAME`) and publish all 8 standalone sites.

## 4. Visual & Responsive Implementation Notes
- **Four layouts, two specifications each**: Every page type has four distinct compositions, not one layout with different colours. Within a visual style, the Originally Planned Specification and Current Implementation Specification must use the same layout, responsive behaviour and section order. Vary only specification-dependent content and imagery. Keep each site's own `./assets/layout.css` so it works offline.
- Run `node --test scripts/layouts.test.mjs` to check paired structures and stylesheets, then review the rendered pages at desktop and mobile widths. The structural check alone does not verify visual quality.
- **Approved Horizontal Logo with Tagline**: All 8 sites render the Horizontal Logo lockup including the `STAY UNCOMFORTABLE` tagline (`./assets/logo-horizontal-white.png` on dark themes, `./assets/logo-horizontal-blue.png` on Arctic Architectural) sized at `46px` in the sticky navbar and `54px` in the footer for crisp tagline legibility.
- **Responsive Diagrams & Schematics**: `spaces.html` uses semantic responsive HTML/CSS (`.topo-flow`) that transitions from a 3-column horizontal bus on desktop to a vertical flow on mobile (`<= 960px`) without shrinking text; `device.html` renders `16:10` vector schematics (`object-fit: contain; height: auto`) so diagram labels are never cropped.
- **Explicit Email CTAs**: Because V1 uses a zero-backend static architecture, every `mailto:service@frost-flows.com` CTA explicitly indicates an email action (e.g., `Enquire via Email`, `Email to Request Spec Sheet`, `Email for Site Checklist`).
