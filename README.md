# Bird Names Atlas — Interactive Website (Reviewed Data Edition)

A self-contained static GitHub Pages website: `index.html`, `app.js`, `styles.css`, `data/` and source documentation. No backend or build stage is required.

## Deploy to GitHub Pages

1. Upload **the contents of this folder** (not the enclosing folder) to the root of a GitHub repository.
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
3. Open the Pages address and test language selection, filters and chart interactions.
4. Plotly is loaded from its public CDN, so interactive charts require CDN access. Other functions remain available when Plotly is blocked.

## Main controls

- Search English / Simplified / Traditional / scientific names, descriptor, taxonomy; filters for category, source-checked status and taxonomic order.
- Three connected views: descriptor–category network (top-N / minimum-frequency controls), category–family treemap, and category–order heatmap. Click chart items to change shared filters and record table.
- The record grid is sortable and paged; filtered rows can be exported as CSV; current filters are encoded in the shareable URL.
- A separate set of **40 purposively selected contrast cases** offers theme and text search, with explicit pending-review status. The 40 cases are **not** randomly representative and are not used to estimate prevalence.
- The interface, the Learning Report working draft, the Codebook summary and AI use disclosure have English and Traditional Chinese versions.

## Data integrity and caveats

- 500 corpus records; final category totals: COLOUR 241, MORPHOLOGY 39, GEOGRAPHY 121, HABITAT_ECOLOGY 44, OTHER 55.
- 500 classification-reviewed records; **50 source-checked** records. `human_checked` indicates only these 50; `coding_reviewed` indicates classification review.
- An original automated classification placed 211 records in OTHER; 156 were reassigned after review.
- Semantics of the 40 purposive case comments remain labelled pending independent student review. The 40-case explanations and caveats now have English and Chinese versions, but translated AI drafts are still marked as pending independent student semantic review.
- The 500-row semantic alignment fields are UNRESOLVED. English-name category proportions are **not** Chinese naming difference rates.
- Source compilation: World Bird Species v2.3.1; AviList v2026; IOC v15.2. Exact source repository commit is unverified; consult `NOTICE.md` and the official dataset README for licence details.
- The report and AI use declaration are **working drafts** requiring student review, actual prompt log details and personalized reflection before submission.

## Run locally

`python3 -m http.server 8000`

Then open `http://localhost:8000/`. Opening `index.html` as a `file://` URL is not sufficient because browsers block some JSON fetch requests.

## Package data

`data/corpus.json`, `data/corpus.csv`, `data/qc_50.json`, `data/qc_50.csv`, `data/contrast_cases_40.json`, `data/contrast_cases_40.csv`, `data/summary.json`, `data/manifest.json`.

## Submission-review update — 2026-12-03

- Added English translations of all 40 preliminary qualitative explanations and their cautions. The language toggle now displays the appropriate-language explanation; no semantic verification was inferred from translation.
- Added `FINAL_CODEBOOK.md`, a consolidated bilingual coding protocol (five primary labels, OTHER subtypes, definitions, positive/negative/boundary examples, provenance and review criteria); historical `CODEBOOK_SOURCE.md` remains intact. The online Codebook links to the final protocol.
- Replaced the empty Reflection prompt in both site languages with an evidence-based draft grounded in the actual documented 211 → 55 OTHER revision; the student must personally confirm and adapt it.
- All previously validated search, filtering, Plotly graphics, sharing, exporting, and 500/50/40 record content retained.
- Only modified site text, app presentation logic and the 40-case companion files. Source data `corpus.json` and `qc_50.json` were not changed.

**Before final academic submission:** verify the 40 interpretations yourself, confirm personal reflection and one concrete AI error, and review final Codebook classification examples and source attribution.
