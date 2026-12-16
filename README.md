# Bridging Legislation and Execution

**Normative Gap Matrix and Maturity-Aligned Implementation Roadmap**
An interactive compliance prototype for Mozambican data protection.

Design Science Research artefact accompanying an MSc dissertation at the University of Liverpool.

| | |
|---|---|
| **Author** | Ivan Onofre Tembe |
| **Student number** | 200052852 |
| **Dissertation** | *Bridging Legislation and Execution: A Comparative Framework for Harmonising Mozambican New Legal Cybersecurity Ecosystem with Global Privacy Standards* |
| **Advisor** | Sheikh Tahir Bakhsh |
| **Instructor** | Andrea Corradini |
| **Legal position as at** | July 2026 |
| **Stack** | Vanilla HTML, CSS and JavaScript. No backend, no build step, no dependencies. |

---

## 1. What this is

The prototype has two working modules behind a landing overview.

**Overview** states the problem and reports four computed metrics (gaps identified, high-severity gaps, controls in catalogue, maturity tiers), a severity distribution bar, a three-step guide and the provenance statement.

**Normative Gap Matrix** presents twelve divergences between the Mozambican instruments — Law 13/2026, Law 14/2026, Law 34/2014 and the draft LPDP of 20 November 2025 — and global benchmarks. It supports free-text search, multi-select filters on severity, divergence type and legal instrument, three sort orders, a live result count, a stacked severity bar for the filtered set, a dense table that collapses to stacked cards below 720px, and a detail drawer with the full record and the controls that remediate the gap.

**Implementation Roadmap** takes an entity through a five-question maturity self-assessment (or a direct tier override), an entity profile, and a generated plan. Controls are filtered to the selected tier with the four baseline controls always included, scored by the priority formula, and ordered into dependency-respecting phases. Progress is tracked with a sticky bar, two SVG charts and live recalculation, persisted in `localStorage`, and exported to print (PDF) or CSV.

---

## 2. Package contents

```
bridging-legislation-execution/
├── index.html                      Entry point (links the assets below)
├── assets/
│   ├── css/
│   │   └── styles.css              All styling, responsive rules, print stylesheet
│   └── js/
│       ├── data.js                 The data module — tiers, gaps, controls, strings
│       └── app.js                  Application logic: routing, filtering, engine, charts, exports
├── data/                           The same data as flat files, generated from data.js
│   ├── mozambique-normative-gap-matrix.csv
│   ├── mozambique-control-catalogue.csv
│   ├── mozambique-maturity-tiers.csv
│   └── mozambique-gap-coverage.csv
├── tools/
│   └── build-csv.js                Regenerates data/*.csv from assets/js/data.js
├── standalone/
│   └── bridging-legislation-execution-standalone.html
├── README.md                       This file
├── LICENSE
└── .nojekyll                       Tells GitHub Pages to serve files verbatim
```

The `standalone/` build is the same application with CSS and both scripts inlined into one file. Use it when you need to email a single attachment, present from a USB stick, or open the tool where a folder cannot be copied. It is functionally identical and needs no network access.

The CSVs in `data/` are generated from `data.js` by the same scoring logic the interface uses, so they cannot drift from what the application displays. They are provided for the dissertation appendices and for reuse in later work.

---

## 3. Running it

### Locally, without a server

Open `index.html` in any modern browser. Every path is relative and no fetch requests are made, so `file://` works fully — including `localStorage` in Chrome, Firefox, Safari and Edge.

If your browser restricts storage on `file://` origins, progress simply will not persist between reloads; the application still works.

### Locally, with a server (recommended for testing under real origin rules)

```bash
cd bridging-legislation-execution
python3 -m http.server 8080
# then open http://localhost:8080
```

### GitHub Pages

1. Create a repository and copy the **contents** of this folder into it, so that `index.html` sits at the repository root.
2. Commit and push to `main`.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set *Source* to **Deploy from a branch**, *Branch* to `main`, folder `/ (root)`. Save.
5. The site publishes at `https://<username>.github.io/<repository>/` within a minute or two.

No workflow file, no build step and no `npm install` are required. The `.nojekyll` file ensures GitHub serves the files exactly as they are.

If you would rather keep other material at the repository root, put the package in a `docs/` folder instead and select `/docs` as the publishing folder in step 4.

---

## 4. Architecture

Three files, one dependency direction: `data.js` → `app.js` → `index.html`.

### `assets/js/data.js` — the data module

Declares its records as plain globals so that it can be loaded with a bare `<script>` tag and inspected from the console. No module system, no bundler.

Every user-facing string is a `{ en, pt }` pair produced by the `T()` helper, so a single record carries both languages:

```js
{ id: 'G-01', inst: 'lpdp', type: 'procedural', sev: 'High',
  moz:   T('No breach notification timeframe specified',
           'Não existe prazo definido para a notificação de violações de dados'),
  bench: T('GDPR Art. 33: 72-hour notification to supervisory authority', '…'),
  impl:  T('Implement incident response procedure with 72-hour escalation', '…') }
```

Exports: `TIERS`, `GAPS`, `CONTROLS`, `ASSESSMENT`, `INSTRUMENTS`, `DIVERGENCE_TYPES`, `SEVERITIES`, `CONTROL_TYPES`, `ENTITY_TYPES`, `SECTORS`.

### `assets/js/app.js` — the application

A single IIFE; nothing is leaked into the global scope beyond the browser's own objects. Sections:

| Section | Responsibility |
|---|---|
| UI strings (`S`) | Every interface label, as `{ en, pt }` |
| State | Tier, entity, sector, implemented controls, focused gaps, answers, filter state |
| Persistence | `saved()` / `persist()` against one `localStorage` key |
| Derived model | `applicableControls()`, `scoreOf()`, `gapAddressed()`, `buildRoadmap()` |
| Router | Hash routing on `#overview`, `#matrix`, `#roadmap` |
| Views | `viewOverview()`, `viewMatrix()`, `viewRoadmap()` and their renderers |
| Charts | `donutSVG()`, `phaseBarsSVG()` — hand-rolled SVG, no library |
| Export | `printReport()` (a print-only DOM tree) and `exportCsv()` (Blob download) |
| Events | One delegated `click`, one `change`, one `input`, one `submit` listener |

No framework and no virtual DOM. Views are built as strings and assigned to a single `#app` container. Sub-regions are re-rendered individually: typing in the search box does not lose focus, and ticking a checkbox updates only the derived numbers — the progress bar, the two charts and the print report — leaving the checkbox itself in place.

### `assets/css/styles.css`

Design tokens as custom properties on `:root`, then layout, components, responsive rules, and a `@media print` block that hides all chrome and reveals `#printReport`.

---

## 5. The data model

### Maturity tiers

Three tiers, ranked 1–3, each defined across five dimensions — personnel, budget, process formalisation, tooling and governance — both in the `TIERS` record and in the five `ASSESSMENT` questions, where answer index 0, 1, 2 maps to Basic, Intermediate and Advanced.

| Tier | Rank | Applicable controls | Of which baseline |
|---|---|---|---|
| Basic | 1 | 4 | 4 |
| Intermediate | 2 | 14 | 4 |
| Advanced | 3 | 20 | 4 |

### Gaps — `GAPS`

| Field | Meaning |
|---|---|
| `id` | `G-01` … `G-12` |
| `moz` | Mozambican provision, as observed |
| `bench` | Benchmark provision (GDPR, Convention 108+, EDPB guidance) |
| `type` | `categorical` · `definitional` · `procedural` · `institutional` · `substantive` |
| `sev` | `High` · `Medium` · `Low` |
| `inst` | `l13` · `l14` · `lpdp` · `l34` |
| `impl` | Technical control implication |

Distribution as embedded: **6 High** (G-01, G-02, G-03, G-04, G-10, G-11), **5 Medium** (G-05, G-06, G-07, G-08, G-09), **1 Low** (G-12). The application never hardcodes these three numbers — it counts them from the array at render time, so the overview metrics and both severity bars stay correct if a record changes.

### Controls — `CONTROLS`

| Field | Meaning |
|---|---|
| `id` | `C-01` … `C-20` |
| `name`, `desc` | Bilingual name and description |
| `type` | `governance` · `process` · `technical` |
| `gaps` | Array of gap IDs the control remediates |
| `tier` | Minimum tier at which the control applies |
| `effort` | Estimated effort in person-days |
| `cost` | Bilingual cost band in USD |
| `dep` | ID of the control this one depends on, or `null` |
| `baseline` | `true` for the four non-negotiable controls |

The four baseline controls are **C-01** (processing inventory), **C-02** (designated data protection contact), **C-03** (documented breach response with 72-hour escalation) and **C-04** (basic access control and authentication). They apply at every tier regardless of the tier filter.

---

## 6. The recommendation engine

Three steps, each reproducible by hand from the data.

**1 — Applicability.** A control applies if `control.baseline` is true **or** `rank(control.tier) ≤ rank(selectedTier)`.

**2 — Priority score.**

```
score = Σ over the gaps a control remediates of  (High 3 · Medium 2 · Low 1)
        × 1.5   if the control remediates at least one Procedural or Institutional gap
```

The multiplier is applied once per control, where any of its gaps is procedural or institutional — not once per gap. The score is displayed on every card and written to the CSV so that the ordering can be audited.

**3 — Phasing.** Sequencing follows dependencies, not scores:

- **Phase 1** — baseline controls whose dependency is either absent or outside the applicable set.
- **Phase 2** — controls whose dependencies are satisfied by Phase 1.
- **Phase 3** — the remainder, including controls that depend on Phase 2 outputs.

Within a phase, a dependency is always emitted before its dependent; among the controls that are ready at any point, the higher score goes first.

**Gap closure.** A gap counts as closed only when **every applicable control that remediates it** is marked implemented. A gap whose remediating controls all sit above the selected tier therefore stays open, which is the intended behaviour: at Basic tier the entity genuinely cannot close G-02, G-04, G-11 or G-12, and the chart says so.

---

## 7. Bilingual behaviour

Default is English. The `EN` / `PT` toggle in the header switches:

- every interface label in the `S` map,
- every gap, control, tier, instrument and assessment option through its `{ en, pt }` pair,
- the `lang` attribute on `<html>` (`en` / `pt-MZ`), the chart labels and the footer.

The choice is persisted with the rest of the state, so a Portuguese user returns to a Portuguese interface. Where a term has no translation (GDPR, EDPB, Convention 108+, the statute numbers) the Portuguese text keeps the original and uses Portuguese legal citation form — *RGPD Art. 33.º*, *Lei 13/2026*.

---

## 8. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`, `aside`), one `h1` per screen, ordered headings.
- Skip link to `#main`.
- Every control is a real `button`, `input`, `select` or link. No click-handled `div`.
- Visible `:focus-visible` ring on every focusable element.
- The drawer is a labelled `role="dialog"`; `Escape` closes it and focus moves to its close button on open.
- Filters use `aria-pressed`; the result count and the toast are `aria-live="polite"`.
- Charts carry `role="img"` with an `aria-label` listing their values, so the information survives without sight of the SVG.
- Severity is never colour alone: every pill carries the word *High*, *Medium* or *Low* (or *Alta*, *Média*, *Baixa*) and a dot.
- Severity colours sit on tinted washes with darker ink (`#9B0C22` on `#FBE9EC`, `#7A5A08` on `#FBF3DF`, `#1F5C24` on `#E8F3E9`) rather than the raw brand red on white, which would fail AA at small sizes.
- Progress is a `role="progressbar"` with `aria-valuenow`, and is also stated as text.

---

## 9. Performance

| Metric | Value |
|---|---|
| Total transfer, split build | ~115 KB uncompressed |
| Total transfer, standalone | ~115 KB |
| Approximate gzipped total | ~25 KB |
| External requests | 0 |
| Images | 0 |
| Web fonts | 0 (system stack only) |
| Third-party scripts | 0 |
| Render-blocking resources | 1 stylesheet |

Charts are inline SVG generated at render time, not images. Nothing is fetched after the initial document, so the tool works on a slow 3G connection and offline once loaded. The layout is verified at 360px and reflows with no horizontal scrolling.

---

## 10. Persistence

One key: `ble-prototype-v1`.

```json
{ "lang": "en", "tier": "Intermediate", "entity": 0, "sector": 0,
  "implemented": ["C-01", "C-03"], "focus": ["G-02"], "self": { "personnel": 1 } }
```

Reads are defensive: an unknown control ID, a malformed payload or unavailable storage all fall back to defaults rather than throwing, so a half-written value cannot break the page.

**Reset progress** in the roadmap clears only `implemented`, after a confirmation. To clear everything, run `localStorage.removeItem('ble-prototype-v1')` in the console or clear site data.

`focus` is the "Add to my roadmap" list from the matrix. It does not filter the plan — the plan is always the full applicable set — it flags the controls that close a prioritised gap with a **Prioritised** badge, so a reader can see why they came to the tool.

---

## 11. Exports

**Print / Export plan** calls `window.print()`. The `@media print` block hides the header, footer, controls, charts and progress bar, and reveals a print-only report built from the current state: title block, entity profile, tier, progress, high-severity gaps open, then a table per phase with ID, control, score, effort, gaps and implemented flag. Black on white, `@page` margins set, `break-inside: avoid` on phase blocks. Choose *Save as PDF* in the print dialog.

**Export as CSV** builds the file in memory and downloads it through `URL.createObjectURL`. Columns: control ID, control, type, minimum tier, phase, priority score, gaps remediated, effort, cost band, dependency, baseline, implemented, entity type, sector, selected tier. The file is written with a UTF-8 BOM and CRLF line endings so Excel opens the Portuguese text correctly.

---

## 12. Changing the data

All content lives in `assets/js/data.js`. Edit a record there and the interface, the charts, the counts, the exports and — after one command — the CSVs all follow.

```bash
node tools/build-csv.js     # rewrites data/*.csv from data.js
```

- **A new gap** — add an object to `GAPS` with a unique `id`. The metrics and both severity bars recount automatically.
- **A new control** — add an object to `CONTROLS` whose `gaps` reference existing gap IDs and whose `dep` references an existing control ID or is `null`. Set `baseline: true` only if it must appear at every tier: the engine reads the flag, but the dissertation's methodology fixes that set at four, so changing it changes the claim being made.
- **A new tier or assessment question** — extend `TIERS` and `ASSESSMENT` together. The modal computation walks `ASSESSMENT` and indexes into `TIERS` by answer position, so the two must stay aligned.

`tools/build-csv.js` needs Node 14 or later and no packages. It is a convenience for the author, not part of the deployed site — the site itself never runs Node.

---

## 13. Browser support

Chrome, Edge, Firefox and Safari, current and one version back. Uses `localStorage`, `URL.createObjectURL`, `Element.closest`, CSS custom properties, CSS Grid, and `:has()` for the selected-option highlight (with a graceful fallback — the radio itself still shows selection where `:has()` is unsupported). No polyfills needed for that set.

Verified end to end in headless Chromium, against both the split build and the standalone file, loaded over `file://`: filtering, search, sorting, the drawer, keyboard dismissal, all three tiers, ticking through to 100%, chart recalculation, reload persistence, CSV download, print media, and the Portuguese pass. No console errors, no failed requests, no horizontal overflow at 360px.

---

## 14. Known limitations

- **The control catalogue is a research construction.** Names, descriptions, effort estimates and cost bands are the author's synthesis for the framework, not figures drawn from a field survey. They are defensible as estimates for a maturity model but must not be presented as measured costs.
- **Statute references reflect the position as at July 2026.** The draft LPDP of 20 November 2025 remains subject to parliamentary amendment. If the law changes, `data.js` and the dissertation must change together.
- **The tool does not give legal advice.** It encodes one comparative reading of the instruments. A qualified Mozambican lawyer should confirm any specific obligation before an entity relies on it.
- **No multi-user or server state.** Progress is per browser, per device, with no sync, by design — the constraint is a static site with no backend.

---

## 15. Licence and citation

Code is released under the MIT Licence (see `LICENSE`). The dissertation text, the gap analysis and the control catalogue are the author's academic work; if you reuse the datasets in `data/`, cite the dissertation rather than the repository.

> Tembe, I. O. (2026) *Bridging Legislation and Execution: A Comparative Framework for Harmonising Mozambican New Legal Cybersecurity Ecosystem with Global Privacy Standards*. MSc dissertation. University of Liverpool.

Confirm the licence terms with the University before publishing the repository publicly, in case the dissertation regulations impose a deposit or embargo condition.

---

*Research prototype. Provided for research and guidance purposes and does not constitute legal advice.*

