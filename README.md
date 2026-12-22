# MakerPrintTools

Practical 3D printing calculators for personal makers and small print operations.

- Production: https://makerprinttools.com (GitHub Pages from `main`, Cloudflare DNS)
- Stack: static HTML, CSS, and vanilla JavaScript. No build step, API, database, or package install.
- Current state, rules, and next priorities: `handover.md`. Older session logs: `docs/history/`.

## Source of truth

The published HTML files are the source of truth. Edit them directly.

Do **not** run the `scripts/generate-*.mjs` or `scripts/normalize-header-navigation.mjs` scripts on the repository. They were used to create the first versions of the pages and no longer reproduce them: for example, `generate-calculator-pages.mjs` removes the Guides menu link from 21 calculator pages. Several QA suites load a generator in memory to check that one target page still matches, so keep a generator in step when you change a page it covers.

## Checks before every push

With Node.js installed, from the repository root:

```text
for f in scripts/*qa*.mjs; do node "$f" || break; done
node scripts/update-sitemap-lastmod.mjs
```

The second command sets each sitemap `<lastmod>` to the date the page last changed (it needs full git history: `git fetch --unshallow origin main` in a shallow clone).

Serve the repository root with any static HTTP server to test in a browser, e.g. `python3 -m http.server 8765`.

## Do not change

- The directory badge area under the homepage footer is managed by the site owner. Do not edit, move, or remove it (this includes its markup quirks).
- GA4 tag `G-T6DZFFQJP3`, exactly once per page.
- Domain, URLs of existing pages, and `CNAME`.
