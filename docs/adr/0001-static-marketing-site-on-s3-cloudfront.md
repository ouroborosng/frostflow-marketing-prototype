# ADR-0001: Astro SSG Static Multi-Page Architecture on Private AWS S3 + CloudFront (100% OSI Open-Source Stack)

- **Status**: Accepted
- **Context**: The production Marketing Site (`frostflo.com`) requires 60fps scrollytelling performance, strong SEO, zero backend maintenance, and strict exclusion of any non-OSI proprietary libraries carrying anti-compete restrictions (specifically excluding GSAP). High-resolution master `.jpg`/`.png` images must also avoid double lossy compression prior to framework build.
- **Decision**:
  1. Build the production site with **Astro** (`MIT`) generating static HTML/CSS/JS, letting `astro:assets` (`sharp`, `Apache-2.0`) transcode high-res `.jpg`/`.png` masters into fingerprinted `.webp`/`.avif` bundles at build time.
  2. Implement Phase 2 scrollytelling strictly with **100% MIT-licensed libraries** (**Lenis** + **Motion** / **Anime.js**) and native CSS `animation-timeline: scroll()`, completely excluding GSAP.
  3. Deploy to a private AWS S3 bucket behind CloudFront OAC + CloudFront Function (`index.html` URI rewrite), with `Cache-Control: public, max-age=31536000, immutable` on hashed assets and `public, max-age=0, s-maxage=31536000, must-revalidate` on HTML documents.
