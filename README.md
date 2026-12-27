# FROSTFLOW Official Website Monorepo (`en-AU` Stakeholder Review Edition)

Contains **8 standalone Australian English (`en-AU`) static website prototypes** (4 Brand Guideline visual styles × 2 hardware specifications), self-hosted SIL OFL-1.1 open-source webfonts, high-resolution master visual assets, `GLOSSARY.md`, `docs/COMMERCIAL_LICENSING_REVIEW.md`, and `docs/adr/`.

All project deliverables, including review documents and PDFs, use Australian English (`en-AU`) only.

## Quick Preview
- **Design review**: [Compare styles, review each page and record decisions](./docs/DESIGN_REVIEW.md).
- **Published**: See [review links for all eight prototypes](./READMED.md).
- **Offline**: Open `apps/portal-index.html` or any `apps/<semantic-slug>/index.html` directly in a browser.
- **Local Server**:
  ```bash
  npm run build:gh-pages
  npx serve dist
  ```
- **Deployment & Licensing**: See [`AGENT_IMPLEMENTATION_GUIDE.md`](./AGENT_IMPLEMENTATION_GUIDE.md) and [`docs/COMMERCIAL_LICENSING_REVIEW.md`](./docs/COMMERCIAL_LICENSING_REVIEW.md).
