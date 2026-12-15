# Portfolio 2026

Static portfolio site for Ricardo Verduguez: **Deno + Fresh 2** rendering
server-side Preact, with **Dune** mounted headless as the content CMS and a
static export (`deno task ssg`) deployed to GitHub Pages.

## Language

- Write code, identifiers, comments, test names, docs and commit messages in
  English.
- Site copy lives in Dune frontmatter under `content/`: Spanish is the source
  (`default.md`), with English (`default.en.md`) and Catalan (`default.ca.md`)
  translations next to it.
- UI chrome strings live in `lib/ui-strings.ts`; never hard-code translated
  strings inside components.

## Architecture

- `routes/` are Fresh file-system routes. They load content through
  `lib/content.ts` and compose presentational components from `components/`.
- `lib/content.ts` is the only module that reads Dune content. Frontmatter
  shapes live in `lib/content-types.ts`; keep them in sync when adding fields.
- Only `islands/Header.tsx` ships public client JS (plus the Dune admin bridges
  in `islands/dune-admin/`). Keep public pages server-rendered and static.
- Styles are per-component CSS files under `static/styles/`, imported by the app
  shell.
- `deno.json` excludes `content/` from `deno fmt`; content is still validated by
  `scripts/check-translations.ts`.

## Editing projects

Project cards and their `/projects/<slug>/` pages are discovered from
`content/05.projects/<nn>.<slug>/`. The numeric folder prefix sets display
order; it is not configured in code.

- **Order:** projects are listed newest first (descending update time). Keep the
  prefix order contiguous; use `git mv` when reordering or renaming folders so
  history follows the move.
- **Current order:** `01.betterdsget`, `02.stemruner`, `03.todo-rune`,
  `04.phenomorph`, `05.overlyric`, `06.mixology`, `07.brazo-robotico`,
  `08.moodle`, `09.rebost-api`, `10.red-segmentada`, `11.password-manager`,
  `12.petsalut`.
- **Files:** every project needs `default.md` (Spanish), `default.en.md` and
  `default.ca.md` with matching structure: `slug`, `name`, `kind`, `year`,
  `summary`, `tags`, `period`, `links`, `problem`, `decisions`, `gallery`.
- **Translations:** `deno task i18n` checks structural drift and invariants
  (URLs, slugs, image `src`, `kind`, technology tag names must stay identical;
  only prose is translated). Keep arrays the same length across languages.
- **Images:** store project screenshots under `static/projects/<slug>/` as WebP
  and reference them root-relative (`/projects/<slug>/shot.webp`). Convert
  PNG/JPG with `magick input.png -strip -quality 84 output.webp`; keep the
  repository's existing repo screenshots rather than inventing captures.
- **Technology tags:** when adding a new tag, wire its brand glyph in
  `lib/tech-icons.ts` (`ICONS` + `TAG_ICONS`) and its official page in
  `lib/tech-links.ts`. Tags without a glyph fall back to a monogram in
  `components/TechTags.tsx`; prefer adding a real glyph. Glyphs are inline SVG
  paths so the static export makes no third-party image requests. Record the
  source/provenance in the header comment of `lib/tech-icons.ts`.

## Writing code

- Check an existing helper, component or convention before adding a new one;
  make the smallest complete change, including callers and translations it
  breaks.
- Keep markup and CSS conventions from surrounding components; no new dependency
  or client-side framework is needed.
- Keep public HTML accessible: meaningful `alt` text on screenshots, labels on
  controls, semantic headings.
- Do not edit generated output (`dist/`, `_fresh/`) or local Dune state
  (`data/`, `.dune/`); both are git-ignored.

## File size

- 150–300 lines: ideal for one module. Do not split further if it loses
  cohesion.
- 300–500: usual sweet spot, one clear responsibility.
- Over 500: look for natural split points (state, view, i18n, actions).
- If a file needs unrelated tasks joined with "and" to describe it, split it.

## Commands

```bash
deno task dev       # local dev server with live reload
deno task check     # deno fmt --check . && deno lint . && deno check
deno task i18n      # translation structural/invariant check
deno task ssg       # static export + link verification into dist/
deno task build     # production build into _fresh/
deno task fmt       # format source files
```

## Finishing a task

- Verify with `deno task check`, `deno task i18n` and `deno task ssg` (the
  static export verifies internal URLs and copies assets).
- When touching project content, confirm the generated `/projects` order and
  that new pages/assets exist in `dist/`.
- Report in the final message what was verified and how; don't claim a live
  deployment was checked unless it was.

## Commits

- Atomic commits: one logical change per commit, describable in one sentence
  without "and".
- Only commit a working state that passes checks.
- Messages in English, short and imperative (for example
  `feat(projects): add ...`, `fix(projects): order ...`).
- Before any commit/reset/rebase: run `git status` and `git log`.

## Gotchas that bite

- Project display order comes from the numeric folder prefix, not from
  frontmatter or route code.
- `scripts/check-translations.ts` enforces matching list lengths across
  languages; adding a decision or screenshot to one language requires adding it
  to all three.
- Assets referenced from frontmatter are root-relative under `static/`, e.g.
  `/projects/stemruner/preview.webp`; a typo is not caught by type-checking, so
  run `deno task ssg`.
- `deno fmt` skips `content/`, so check YAML indentation and quoting by hand (or
  with `deno task i18n`).
- `data/` contains Dune runtime users/permissions and is git-ignored; never
  commit it or the generated `data/initial-password.txt`.

## Recent development (December 2026)

- Added three projects with Spanish/English/Catalan entries and WebP galleries
  from their repository screenshots: **BetterDSGet** (1 tablet + 4 mobile
  captures), **StemRuner** (2 desktop captures) and **Todo for OpenCode /
  todo-rune** (2 desktop captures).
- Reordered all project folders so the newest projects appear first
  (`01.betterdsget` … `12.petsalut`).
- Added official tech links and inline brand glyphs for **Kotlin, Android,
  Jetpack Compose, Material 3, OkHttp, Glance, Rune, cpal, Symphonia,
  signalsmith-stretch, yt-dlp, MSIX and Psychoscript**; removed the placeholder
  monograms from `TAG_MONOGRAMS` once real glyphs existed. The Rune glyph uses
  the Anomaly GitHub avatar mark. Provenance is recorded in `lib/tech-icons.ts`
  (Simple Icons, Fluent UI System Icons, project SVGs and traced official
  marks).
- Verified all changes with `deno task check`, `deno task i18n` and
  `deno task ssg`; latest commits on `master` cover project additions, ordering,
  technology icons and the Rune icon update.
