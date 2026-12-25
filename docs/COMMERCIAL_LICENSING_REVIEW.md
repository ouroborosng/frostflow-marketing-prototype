# Commercial & Open-Source Resource Licensing Review (Stakeholder Sign-Off)

## 1. Governance Policy
1. **Strict Open-Source Qualification Gate**: All third-party code, fonts, icons, and animation libraries adopted in the FrostFlow website stack must carry an **unrestricted OSI/FSF-approved permissive open-source licence** (`MIT`, `ISC`, `SIL OFL-1.1`, or `Apache-2.0`) with **zero anti-compete or field-of-use restrictions**, backed by **>5 contributors**, **>5,000 GitHub stars** (or official maintenance by a global technology enterprise), and **active ongoing maintenance**.
2. **Explicit Exclusion of Non-OSI / Anti-Compete Tools (e.g., GSAP)**: Libraries distributed under custom proprietary "free-with-restrictions" licences—specifically **GSAP** (Webflow Standard "No Charge" License restricting use in competing site-building tools)—are **strictly excluded** from both prototypes and the Phase 2 production codebase.

---

## 2. Original Brand Guideline / Commercial Assets Requiring Stakeholder Decision

| Asset / Resource | Source Specification | Original Licence Status & Commercial Restriction | Action Required from Stakeholders |
|---|---|---|---|
| **`BR Omny` Typeface** (Primary Uppercase Headlines) | FrostFlow Brand Guideline v1.0, p.25 (Brink Type) | **Proprietary Commercial Font**. Trial downloads are restricted to personal/demo use; commercial `@font-face` web self-hosting requires purchasing a Commercial Webfont Licence. | Decide whether to purchase a Commercial Webfont Licence for `frostflo.com` or approve the open-source geometric replacement (**`Montserrat` / `Noto Sans Display`**, SIL OFL-1.1) permanently. |
| **`Aventa` Typeface** (Sub-titles & Body Copy) | FrostFlow Brand Guideline v1.0, p.26 (Ellen Luff Type Foundry) | **Proprietary Commercial Font**. Requires a recurring **Web Yearly Subscription** tiered by monthly pageviews for legal web self-hosting. | Decide whether to fund an annual Webfont subscription or approve the open-source UI replacement (**`Inter` / `Noto Sans`**, SIL OFL-1.1) permanently. |
| **Lifestyle & Nature Photography** (Waterfalls, Mountains, Athletes) | FrostFlow Brand Guideline v1.0, pp.37–38 (`Ice Textures`, `Cold Shower`, `Outdoor Motion`, `Elevation`, `Nature & Reset`) | **Brand Book Reference Imagery**. Included in `cinematic-elements-*` prototypes to reflect the exact Guideline p.37–38 aesthetic. If originally sourced from commercial stock agencies by the brand agency, web publication rights must be verified. | Confirm with the original brand design agency that FrostFlow holds web domain publication licences for the p.37–38 photos, or replace with FrostFlow-owned photography before public launch. |

---

## 3. Approved Permissive Open-Source Stack (Zero Anti-Compete Restrictions)

| Functional Role | Adopted Open-Source Project | Licence | Community & Activity Verification | Implementation Status |
|---|---|---|---|---|
| **Display Headline Font** (replaces `BR Omny`) | **`Montserrat`** (`JuliaUlanovsky/Montserrat`, `google/fonts` via `fontsource/fontsource`) + bundled **`Noto Sans Display`** (`notofonts/latin-greek-cyrillic`) | **SIL OFL-1.1** (Fontsource tooling: **MIT**) | Official Google Fonts / Noto open-source projects; `fontsource/fontsource` has **6.3k+ Stars, 44+ Contributors**, active 2026 commits | Subsetted `.woff` self-hosted offline in `./assets/fonts/` across all 8 prototypes + `OFL-1.1-LICENSE.txt` |
| **Body & UI Metric Font** (replaces `Aventa`) | **`Inter`** (`rsms/inter`) + bundled **`Noto Sans`** (`notofonts/latin-greek-cyrillic`) | **SIL OFL-1.1** | `rsms/inter` has **20.2k+ Stars, 100+ Contributors**, active maintenance | Subsetted `.woff` self-hosted offline in `./assets/fonts/` with `tabular-nums` metric alignment |
| **Vector UI Icons** | **`Lucide`** (`lucide-icons/lucide`) | **ISC License** (MIT-equivalent) | **26.7k+ Stars, 150+ Contributors**, active weekly releases | Clean inline SVG markup, zero runtime JS dependency |
| **Phase 2 Smooth Scroll Engine** | **`Lenis`** (`darkroomengineering/lenis`) | **MIT License** | **17.8k+ Stars, 50+ Contributors**, active 2026 maintenance | Approved for Phase 2 Astro production scrollytelling |
| **Phase 2 Scroll-Linked & UI Animations** (replaces excluded `GSAP`) | **`Motion`** (`motiondivision/motion`) & **`Anime.js`** (`juliangarnier/anime`) + W3C Native CSS `animation-timeline: scroll()` | **MIT License** (100% OSI permissive, zero anti-compete clauses) | `Motion`: **37.3k+ Stars, 100+ Contributors**; `Anime.js`: **76.4k+ Stars, 100+ Contributors**, active v4 ScrollObserver | Approved 100% MIT replacement for GSAP in Phase 2 Astro production build |
| **Phase 2 Static Site Framework & Image Pipeline** | **`Astro`** (`withastro/astro`) + **`Sharp`** (`lovell/sharp`) | **MIT License** / **Apache-2.0** | `Astro`: **50k+ Stars**; `Sharp`: **30k+ Stars**, active | Converts high-res `.jpg`/`.png` master assets into hashed `.webp`/`.avif` at build time |
