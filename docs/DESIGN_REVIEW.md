# FrostFlow Design Review and Decision Log

**Status: Awaiting design review (0 of 56 pages approved)** · [Overview of all eight sites](https://ouroborosng.github.io/frostflow-marketing-prototype/) · [Page-by-page review](#pages) · [Feedback tracker](#feedback) · [Decision log](#decision)

This round will determine which visual style to use for the production site, how to present the Originally Planned Specification and Current Implementation Specification, and which pages or components need changes. The project team has confirmed the product specifications, brand commitments and image licensing. This round reviews presentation only.

**Specification terminology:** The Originally Planned Specification corresponds to the existing Touch Panel prototype. The Current Implementation Specification corresponds to the existing Button Panel prototype. Use panel types and RS‑485 only when describing hardware, not as specification names. Existing URLs remain unchanged.

## Confirm the version under review

| Round | Version under review (commit SHA or local snapshot) | Reviewer | Decision-maker | Date |
| --- | --- | --- | --- | --- |
| R1 | To be filled in | To be filled in | To be filled in | To be filled in |

**The links below point to the latest GitHub Pages deployment, not a fixed version.** Before reviewing, check the commit SHA of the most recent successful deployment in the [GitHub Pages deployment history](https://github.com/ouroborosng/frostflow-marketing-prototype/actions/workflows/deploy-gh-pages.yml) and record it in the table above. Do not mix local and deployed results. For a local review, run `npm run build:gh-pages` and then `npx serve dist` from the project root. Open the URL shown in the terminal. You can also open `apps/portal-index.html` directly.

1. Compare the four homepages using the same specification so you do not mistake a hardware preference for a style preference.
2. Then hold the visual style constant and compare the imagery, specifications and operating instructions for the Originally Planned Specification and Current Implementation Specification. Check each at least once in mobile portrait, mobile landscape and desktop views.
3. Update the status in the page-by-page review tables. Add a feedback ID for each item that needs changes. If an issue affects multiple sites, record it once and list where it applies.

## Comparing the four visual styles

| Visual style | Main homepage features | Questions for reviewers |
| --- | --- | --- |
| Gunmetal Athletic | Dark background, yellow heading and panel close-up | Can you tell the panels apart without reading the copy? On desktop, are both the copy and the panel clear? |
| Arctic Architectural | Light split layout showing the shower space and how it fits into the architecture | Is it clear how the Device fits into the space? Does the product appear too far down the page on mobile? |
| Thermal Biosync | Product photography alongside illustrative heart rate and HRV charts | What do you notice first: the Device or the data? Could the charts be mistaken for measured results? |
| Cinematic Elements | Photo of a person at a waterfall, prominent heading and product summary | Does the mobile crop keep the person in view? After seeing the first screen, can you explain what FrostFlow offers? |

### Comparing inner-page layouts

Compare the four visual styles side by side under the same specification, then switch specifications for each site. **Both specification versions of a given style should have the same section order, layout and interactions.** Photos, technical copy and its natural line wrapping may vary by specification. All sites share the same main navigation, footer, email behaviour and mobile card rules.

| Visual style | Spaces | Device | Support |
| --- | --- | --- | --- |
| Gunmetal Athletic | Large space photo with an angled crop, then a two-column comparison of the setups, followed by the topology | Panel close-up and a left-aligned heading, followed by a series of hardware rows | Numbered installation steps first, with contact details next to the FAQ |
| Arctic Architectural | Centred introduction, with photos and descriptions of the two spaces alternating sides | Wall installation first, followed by engineering drawings, specifications and App information side by side | FAQ and contact details side by side, with the installation checklist last |
| Thermal Biosync | In-page index, with the connection topology and comparison table before the setup choices | Index on the left; specifications first on the right, followed by hardware and App information | Index links to the FAQ, installation checklist and contact section |
| Cinematic Elements | Full-width opening scene, followed by single-zone and multi-zone sections, with the topology last | Panel photography first, then operation and the App, followed by engineering drawings and specifications | Full-width waterfall image first, then contact details, followed by installation instructions and the FAQ |

### Comparison scores

Score each criterion from **1 to 5**: 1 = gets in the way of understanding or using the site; 3 = usable, but you have to look for what you need; 5 = clear at a glance and intuitive to use. `—` means not yet scored and does not count as zero. Scores highlight differences in opinion and do not imply approval. List specific pages or feedback IDs in the final column.

| Visual style | Brand identity | Visual appeal | Product recognition | Information hierarchy | Mobile experience | Path to enquiry | Reasons for preference or concerns |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gunmetal Athletic | — | — | — | — | — | — | — |
| Arctic Architectural | — | — | — | — | — | — | — |
| Thermal Biosync | — | — | — | — | — | — | — |
| Cinematic Elements | — | — | — | — | — | — | — |

<a id="pages"></a>
## Page-by-page review: 8 sites × 7 pages

Select a status to open its page. When updating a status, change only the link text and keep the URL: `Awaiting review` → `Changes required DR-01` → `Awaiting re-review DR-01` → `Approved`. If a version is not selected, mark it `Not selected` and record the reason in the decision log. Do not count it towards the approval total.

| Visual style | Specification | Home | Why Cold | Spaces | Device | Support |
| --- | --- | --- | --- | --- | --- | --- |
| Gunmetal Athletic | Originally Planned Specification | [Awaiting review][gt-h] | [Awaiting review][gt-w] | [Awaiting review][gt-s] | [Awaiting review][gt-d] | [Awaiting review][gt-q] |
| Gunmetal Athletic | Current Implementation Specification | [Awaiting review][gb-h] | [Awaiting review][gb-w] | [Awaiting review][gb-s] | [Awaiting review][gb-d] | [Awaiting review][gb-q] |
| Arctic Architectural | Originally Planned Specification | [Awaiting review][at-h] | [Awaiting review][at-w] | [Awaiting review][at-s] | [Awaiting review][at-d] | [Awaiting review][at-q] |
| Arctic Architectural | Current Implementation Specification | [Awaiting review][ab-h] | [Awaiting review][ab-w] | [Awaiting review][ab-s] | [Awaiting review][ab-d] | [Awaiting review][ab-q] |
| Thermal Biosync | Originally Planned Specification | [Awaiting review][tt-h] | [Awaiting review][tt-w] | [Awaiting review][tt-s] | [Awaiting review][tt-d] | [Awaiting review][tt-q] |
| Thermal Biosync | Current Implementation Specification | [Awaiting review][tb-h] | [Awaiting review][tb-w] | [Awaiting review][tb-s] | [Awaiting review][tb-d] | [Awaiting review][tb-q] |
| Cinematic Elements | Originally Planned Specification | [Awaiting review][ct-h] | [Awaiting review][ct-w] | [Awaiting review][ct-s] | [Awaiting review][ct-d] | [Awaiting review][ct-q] |
| Cinematic Elements | Current Implementation Specification | [Awaiting review][cb-h] | [Awaiting review][cb-w] | [Awaiting review][cb-s] | [Awaiting review][cb-d] | [Awaiting review][cb-q] |

### Footer pages: Legal & Privacy

| Visual style | Specification | Wellness & Non-Medical Disclaimer | Strict Privacy Boundary |
| --- | --- | --- | --- |
| Gunmetal Athletic | Originally Planned Specification | [Awaiting review][gt-l] | [Awaiting review][gt-p] |
| Gunmetal Athletic | Current Implementation Specification | [Awaiting review][gb-l] | [Awaiting review][gb-p] |
| Arctic Architectural | Originally Planned Specification | [Awaiting review][at-l] | [Awaiting review][at-p] |
| Arctic Architectural | Current Implementation Specification | [Awaiting review][ab-l] | [Awaiting review][ab-p] |
| Thermal Biosync | Originally Planned Specification | [Awaiting review][tt-l] | [Awaiting review][tt-p] |
| Thermal Biosync | Current Implementation Specification | [Awaiting review][tb-l] | [Awaiting review][tb-p] |
| Cinematic Elements | Originally Planned Specification | [Awaiting review][ct-l] | [Awaiting review][ct-p] |
| Cinematic Elements | Current Implementation Specification | [Awaiting review][cb-l] | [Awaiting review][cb-p] |

### What to check on each page

| Page | Suggested review task |
| --- | --- |
| Home | After viewing the first screen, state what the product does, which panel it uses and what to do next. Check that the heading does not cover the main subject. |
| Why Cold | Find the brand philosophy and Recovery Context. Check that the visuals distinguish illustrative trends from measured data. |
| Spaces | Compare the 1:1 Single-Zone Setup and 1:N Multi-Zone Setup. On mobile, check that each card makes it clear which setup each comparison detail belongs to. |
| Device | Find the panel, capacity and installation specifications. Open both engineering drawings to check that their labels are legible, and find the email link for requesting the specification sheet. |
| Support | Find the FAQ for the relevant panel and expand the answers. Then find out how to enquire by email about installation requirements. There is no need to send an email. |
| Legal & Privacy | Open the disclaimer and privacy statement separately from the footer links after Navigation. Check that the content is separate and that returning to Home keeps you on the same specification version. |
| Site-wide | Check the full logo, tagline, navigation order and footer. In landscape, open the menu and check that you can scroll to the last item and use the Email CTA. |

<a id="feedback"></a>
## Feedback tracker

For each item, record where it occurred, what you observed, which action it affects and what would count as an improvement. If reviewers disagree, record both reasons and let the decision-maker decide.

| ID | Round / reviewer | Site / page / viewport size | Observation and impact | Recommendation and acceptance criteria | Owner | Status / re-review version |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — |

### Previous technical checks (not design approval)

The previous round of local Chrome checks covered 41 pages and 9 viewport sizes. The changes below were implemented and passed those checks. Reviewers should check how they look and behave in practice.

| Previous issue | What to check this round |
| --- | --- |
| QA-01: Stacked tables on mobile | Cards at 640px and below; tables at 641px and above. Check the comparison labels. |
| QA-02/03: Clipped menu and overly tall header | At 320px in portrait, check that the header fits on one line. At 568 × 320 in landscape, check scrolling and the Email CTA. |
| QA-04: Person cropped out in Cinematic Elements | Check the relative positions of the person and text on mobile and tablet. |
| QA-05: Copy covering the panel in Gunmetal Athletic | At 1081px and 1440px, check that the copy on the left does not overlap either panel. |

<a id="decision"></a>
## Design decision log

**No production site design has been selected.** The decision-maker should confirm that all seven pages of the selected version have been approved or list each accepted exception. Keep previous rounds on record and add a row whenever the decision changes.

| Round / version | Selected style and rationale | How the specifications will be presented | Elements to retain or drop | Exception or action IDs | Decision-maker / date | Outcome |
| --- | --- | --- | --- | --- | --- | --- |
| R1 / To be filled in | To be decided | To be decided | — | — | — | Awaiting review |

References: [Site link directory](../READMED.md) · [Implementation guide](../AGENT_IMPLEMENTATION_GUIDE.md) · [Product terminology](../GLOSSARY.md)

[gt-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/wellness-disclaimer.html
[gt-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/privacy.html
[gb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/wellness-disclaimer.html
[gb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/privacy.html
[at-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/wellness-disclaimer.html
[at-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/privacy.html
[ab-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/wellness-disclaimer.html
[ab-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/privacy.html
[tt-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/wellness-disclaimer.html
[tt-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/privacy.html
[tb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/wellness-disclaimer.html
[tb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/privacy.html
[ct-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/wellness-disclaimer.html
[ct-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/privacy.html
[cb-l]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/wellness-disclaimer.html
[cb-p]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/privacy.html
[gt-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/
[gt-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/why-cold.html
[gt-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/spaces.html
[gt-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/device.html
[gt-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-touch-panel/support.html
[gb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/
[gb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/why-cold.html
[gb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/spaces.html
[gb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/device.html
[gb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/gunmetal-athletic-button-panel/support.html
[at-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/
[at-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/why-cold.html
[at-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/spaces.html
[at-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/device.html
[at-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-touch-panel/support.html
[ab-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/
[ab-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/why-cold.html
[ab-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/spaces.html
[ab-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/device.html
[ab-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/arctic-architectural-button-panel/support.html
[tt-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/
[tt-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/why-cold.html
[tt-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/spaces.html
[tt-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/device.html
[tt-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-touch-panel/support.html
[tb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/
[tb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/why-cold.html
[tb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/spaces.html
[tb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/device.html
[tb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/thermal-biosync-button-panel/support.html
[ct-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/
[ct-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/why-cold.html
[ct-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/spaces.html
[ct-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/device.html
[ct-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-touch-panel/support.html
[cb-h]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/
[cb-w]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/why-cold.html
[cb-s]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/spaces.html
[cb-d]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/device.html
[cb-q]: https://ouroborosng.github.io/frostflow-marketing-prototype/cinematic-elements-button-panel/support.html
