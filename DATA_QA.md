# Website static-data QA — 2026-12-03

Verified against bundled JSON: corpus has 500 unique IDs, QC has exactly 50 unique IDs, the `human_checked=yes` ID set equals the QC ID set, all 40 purposive cases match an existing corpus ID, and case category fields match current corpus records.

Final category totals: COLOUR 241, MORPHOLOGY 39, GEOGRAPHY 121, HABITAT_ECOLOGY 44, OTHER 55.

Code validation: `node --check app.js`; DOM IDs are unique; all JSON payloads parse successfully.

Interactive behaviour implemented: shared filters for network/treemap/heatmap/table; nonzero heatmap click selects category + order; network term click searches and category node click filters; treemap category and family select exact matches; filter query state is shareable in URL; table sorting/pagination/filtered CSV export; 40-case separate filters and download; EN / Traditional Chinese interface/report/codebook/AI sections.

**Limit of testing:** headless Chromium navigation in the execution environment was blocked by administrator policy (`ERR_BLOCKED_BY_ADMINISTRATOR`), so an actual visual browser interaction test could not be completed here. The Plotly script requires CDN access. Please test the downloaded site through GitHub Pages before final submission.

The Chinese-language qualitative descriptions in contrast cards are supplied from the 40-case source file, and remain in Chinese even when the interface language is English. Their review status remains pending; do not cite the interpretations as human-verified until confirmed.
