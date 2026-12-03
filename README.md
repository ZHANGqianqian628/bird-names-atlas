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
- Semantics of the 40 purposive case comments remain labelled pending independent student review. The Chinese explanatory notes remain written in Chinese even on the English-language interface to preserve the supplied draft; translation of these case notes should be completed before a final English-only report is claimed.
- The 500-row semantic alignment fields are UNRESOLVED. English-name category proportions are **not** Chinese naming difference rates.
- Source compilation: World Bird Species v2.3.1; AviList v2026; IOC v15.2. Exact source repository commit is unverified; consult `NOTICE.md` and the official dataset README for licence details.
- The report and AI use declaration are **working drafts** requiring student review, actual prompt log details and personalized reflection before submission.

## Run locally

`python3 -m http.server 8000`

Then open `http://localhost:8000/`. Opening `index.html` as a `file://` URL is not sufficient because browsers block some JSON fetch requests.

## Package data

`data/corpus.json`, `data/corpus.csv`, `data/qc_50.json`, `data/qc_50.csv`, `data/contrast_cases_40.json`, `data/contrast_cases_40.csv`, `data/summary.json`, `data/manifest.json`.
