# ADR-0002: Prefixless Default Locale (`en-AU`) Strongly-Typed i18n Architecture

- **Status**: Accepted
- **Decision**: Launch V1 in Australian English (`en-AU`) at root paths (`/why-cold`, `/spaces`, `/device`, `/support`) using Astro native i18n (`defaultLocale: 'en-au'`, `prefixDefaultLocale: false`) backed by typed dictionary modules so future locales can be added without structural or routing refactoring.
