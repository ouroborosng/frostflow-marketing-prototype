# ADR-0003: Eight Standalone Semantic `en-AU` Prototypes Deployed on Native GitHub Pages Domain

- **Status**: Accepted
- **Context**: Stakeholder review requires 8 completely independent `en-AU` static websites (4 approved visual styles including Cinematic Raw Elements matching Brand Guideline pp.37–38 × 2 hardware specifications) hosted from a single GitHub Monorepo using GitHub's native `github.io` domain (no custom `CNAME` required) and human-readable semantic folder slugs.
- **Decision**:
  1. Omit `CNAME` generation so GitHub Pages serves directly at `https://<org>.github.io/<repo>/<semantic-slug>/`.
  2. Isolate all 8 sites under `apps/` with `./` relative paths, local `./assets/fonts/*.woff` SIL OFL-1.1 fonts, and dedicated high-res master images:
     - `gunmetal-athletic-touch-panel` & `gunmetal-athletic-button-panel`
     - `arctic-architectural-touch-panel` & `arctic-architectural-button-panel`
     - `thermal-biosync-touch-panel` & `thermal-biosync-button-panel`
     - `cinematic-elements-touch-panel` & `cinematic-elements-button-panel`
