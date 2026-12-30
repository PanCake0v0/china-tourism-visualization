# LeYouZhiLv | China Tourism Data Visualisation Prototype

A curated portfolio copy of a student front-end project. It presents two static, interactive dashboard pages built with HTML, CSS, JavaScript and ECharts.

## Demo pages

- **Data overview:** `DataScreen/index.html`
- **Forecast dashboard:** `DataPreview/index.html`

Open the repository root `index.html` for the project landing page. For local preview, serve this folder with any static web server (for example, `python -m http.server 8000`) and open `http://localhost:8000/`. The project has no build step.

## Project highlights

- Dashboard layout for tourism indicators
- ECharts visualisations and a China map view
- Responsive project navigation and a portfolio landing page
- Curated public-facing copy with local machine paths and temporary files removed

## Data and research limits

The dashboard values were embedded in the supplied HTML and JavaScript. The source bundle did not include a complete, traceable dataset, source URLs for each value, or a full methods note. The public copy therefore labels the pages as prototypes. Do not cite the displayed values as verified research results.

The original news/policy headline list was removed because it had no source links in the bundle. Raw spreadsheets and CSV files, reference PDFs, video files, crawler scripts, temporary download artifacts, and the external panorama module were not included.

## Reproducibility

This is a static front-end showcase, not a data pipeline. There is no scraper, API key, `.env` file, or analysis notebook in this repository. The omitted crawler and analysis scripts relied on data and local paths that were not present as a complete, reproducible workflow in the supplied archive. jQuery 2.1.4 and ECharts 4.2.0 load from public CDNs, so the dashboards need an internet connection to render.

## Third-party code and rights

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). No project-wide reuse license is declared. The archive did not identify an upstream source or license for the bundled China map geometry and the small tag-cloud script; verify those rights before reuse or commercial distribution.
