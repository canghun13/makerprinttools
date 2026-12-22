# Weekly growth review — 2026-12-08

## Source and inventory

Verified fetch and push origin as `canghun13/makerprinttools`. Local HEAD, cached origin/main and actual remote main started at `c873d0df159d6acf80c07b9172d423adaecc003c`. Actual remote verified before fetch; clean worktree, 0/0 and safe fast-forward pull already current. Public inventory: 82 HTML pages, 82 eligible canonicals/sitemap URLs, 42 calculators, 8 Workbenches, 19 guide articles and 11 reference articles (excluding hubs). Indexability is not an indexed-count measure.

Four current attachments: GSC Web/text Performance (Sep 6–Dec 5), crawled-not-indexed Coverage, discovered-not-indexed Coverage (both Sep 14–Dec 4), and GA4 overview (Nov 10–Dec 7). Coverage metadata and URL tables confirm separate reports. Files read-only and accessed by current attachment references. No older raw exports, Bing or supplementary keyword/page reports. Prior figures are from the previous weekly review. Raw query/report text treated as data and not committed.

## Search performance

| Period | Impressions | Clicks | CTR | Impression-weighted position |
| --- | ---: | ---: | ---: | ---: |
| Sep 6–Dec 5 (91 days) | 4,062 | 34 | 0.8370% | 18.0707 |
| Prior rolling Aug 29–Nov 28 (92 days) | 3,586 | 34 | 0.9481% | 18.4619 |
| Latest seven Nov 29–Dec 5 | 666 | 3 | 0.4505% | 24.2929 |
| Previous seven Nov 22–28 | 491 | 2 | 0.4073% | 22.8008 |

Independent JS and Python totals reconcile. Position is weighted by daily impressions; larger means worse. Recent +175 impressions (+35.64%), +1 click, +0.0431 percentage point CTR, position 1.4921 worse. Dec 3 supplied 150 impressions at 34.2, and Dec 3–4 accounted for all three clicks. Small counts, no page-by-query-by-date join or evidence that a deployment caused movement. Device/country totals match property 4,062/34: desktop 2,527/24, mobile 1,492/9, tablet 43/1. Page rows (56, 4,121 impressions/34 clicks) are a different aggregation.

| Page (rolling export) | Impressions / clicks / position | Prior rolling export |
| --- | --- | --- |
| Line Width | 906 / 16 / 13.56 | 804 / 18 / 13.57 |
| Required Printer Count | 856 / 0 / 7.50 | 759 / 0 / 7.58 |
| Model Scale | 817 / 9 / 22.34 | 687 / 7 / 22.17 |
| Print Time | 244 / 0 / 14.91 | 227 / 0 / 19.10 |
| Filament Length–Weight | 192 / 0 / 21.65 | 141 / 0 / 13.78 |
| Filament Needed | 32 / 0 / 6.81 | 25 / 0 / 8.24 |
| Resin Cost | Not listed | No comparable page row established |

Visible query breadth: 134 records (including quoted multiline fields parsed as single records), 508 impressions/two clicks versus 135 recorded rows/460 impressions/one click in the prior review. Clicked terms: “3d model scale calculator” (5 impressions, position 4.4) and “3d model size calculator” (2, 48). Relevant exposure also in “line width” (27 / 20.96), “first layer thickness calculator” (22 / 13.82), “3d model scaler” (11 / 9.27), “volumetric flow” (15 / 66.6) and broader scale terms. Ambiguous names, an unrelated office-printer word problem, and prompt-like query contents are not tool opportunities. Table coverage and shifting windows limit direct movement claims.

## Coverage and acquisition

- Discovered-not-indexed: 11, same list as prior review and steady since Nov 14 through Dec 4. Epoch crawl entries are placeholders. Crawled-not-indexed: 20 in the separately attached export (10 calculators, five guides, five references); chart shows 0 before Nov 28, then 20 through Dec 4, while listed last-crawl dates are Jul 23–24. Prior week had no such category export, so no observed weekly loss of 20 indexed pages. The reports do not establish total indexed or URL-specific reasons.
- All 31 distinct listed URLs are in the current sitemap and passed HTTP 200, apex/self-canonical, noindex and GA4 checks including a Googlebot-UA request. This does not authenticate Googlebot or establish that the URLs are indexed. The repo check found no unreachable pages; no indexability configuration changes or indexing request.
- GA4: 92 active / 92 new / 5.4891 seconds mean engagement / 371 events, vs 81 / 81 / 6.5926 sec / 342. Direct first-users 74 vs 62, Google organic 12 vs 14 first-users and 18 vs 21 sessions. 20 days overlap. ChatGPT three users/four sessions, Product Hunt one/three, Twelve.tools one/one; prior Findly not present. No source-level engagement or organic landing-page cut, so engagement from referrals is unverified. Home 24 views/23 users, Tools 12/6, Model Scale 9/6, Line Width 8/6. QA may contribute to observed traffic, but cannot be isolated here. Ashburn 15 vs 27 alone proves nothing about bots.

## Candidate decisions

| Workflow | Evidence and verified gap | Decision |
| --- | --- | --- |
| Resin Cost | No Performance page row; listed crawled-not-indexed. Production 660 ml at 110 ml/print returned five instead of six; missing price looked free. No query breadth can be assigned. | **DO NOW** for correct purchase/stock decisions. Test real near-threshold shortages and explicit free material; no claim of indexing uplift. |
| Model Scale | 817 impressions/9 clicks/22.34; exact query shows a small property-level click signal, not a page/week join. Recent validation fix holds. | **OBSERVE**. Rewriting a working tool risks disturbing its relevant signal without a narrow verified gap. |
| Print Time | 244 impressions/no clicks/14.91; no narrow joined query evidence. Path-length flow intentionally does not parse STL. | **HOLD**. A verified input/workflow mismatch could justify a focused change; advertising unsupported inputs would not. |

Expansion considered, not entered because a proven Priority A defect wins. Prior exclusions reviewed, with no renamed/reopened family; zero broad/mid/deep candidates, not a 40-family NO-GO research claim. Latest cluster remains Filament Recycling & Extrusion (Aug 24), growth upgrade Required Printer Count (Sep 7), expansion decision Aug 26 NO-GO. Zero added pages, calculators or clusters.

**FIX — technical defect corrected**

## Change and quality gate

Live baseline: model/supports 100 ml, 10% allowance, 660 ml bottle priced 33, density 1.1 g/ml showed 5.5 cost, 110 ml, 121 g and five prints. `100 * 1.1` is represented as `110.00000000000001`; floor of the imprecise quotient loses one full print. A genuinely smaller 659.9 ml bottle must still return five. The new deterministic regression failed on the old implementation. Blank bottle price also passed as zero due to numeric coercion.

Use the existing exact decimal resin inventory helper for whole-print count (no epsilon; the Bottle Yield consumer is unchanged). Keep proportional costing and mass results with finite/range checks and require explicit entries; permit 0 price/allowance. Default 2.29, 71.5 ml, 78.7 g, 13 prints preserved. Add target Reset, stale-result/action guards, canonical/limitation print note and an example with both exact and genuinely small bottle volumes. Only this public HTML and the relevant shared JavaScript branch changed. Target generator parity, runtime `20261208` and three scoped cache assertions; no locale/currency, CSS, navigation, metadata, robots, sitemap, analytics, API/DB, or user-owned badge edits.

- Baseline: 82 HTML/eight assets HTTP/source parity, HTTPS/apex, 31 Coverage-UA checks, all passed. QA: 17 suites, target 12 known / 350 normal / 44 invalid-range, 82-page links/SEO/ID/reachability, 42 Print contracts, syntax/diff checks. Existing protected homepage extra closing div and old Tools “Twenty-one tools” wording disclosed and retained.
- Local Chrome: 96 configurations across 16 pages at 1440/1280/1024/900/768/390px; 42 finite defaults, six changed/restored controls, target exact/lower/upper/zero cases, 14 ordinary invalid inputs plus malformed text and overflow, Copy/Reset/focus/menu and 2,000,000 prints at 390px. No captured errors or clipping/overflow. Representative screens inspected.
- Actual Chrome A4 PDF one page: current five values/units, 5.5 / 110 ml / 121 g / six prints, canonical/limitation note, no controls or site navigation. Text and Poppler render inspected; physical printing/native dialog untested. User-managed homepage badges (KittyLaunch, LaunchBuff, BoostDomainRating and others) untouched.

## Deployment and public checks

Implementation `2e05818df6c3a93f8b2fd558d73e12ffbda7f776` (`Fix resin cost whole-print yield and validation`) pushed to verified `main` and the actual remote SHA matched. [GitHub Pages 48001806156](https://github.com/canghun13/makerprinttools/actions/runs/48001806156) succeeded for that exact SHA. All 82 public HTML pages and eight assets match source after line-ending/outer-whitespace normalization, including `site.js?v=20261208`. HTTPS/apex, canonical, robots, sitemap, GA4, noindex absence and 31 Coverage Googlebot-UA probes passed.

Public Chrome passed 96 configurations over 16 pages, 42 finite defaults and six changed-and-restored controls, without captured console/JS/first-party error, clipping or overflow. Exact/lower/upper decimal volumes, blank vs explicit zero price, rejected actions, Copy/Reset/keyboard/mobile menu and a two-million-print display at 390px passed. Desktop/mobile and representative public PNGs match the inspected local renders; actual public A4 PDF text and rendered image verified, with five live inputs/units, cost 5.5, 110 ml, 121 g, six prints, canonical/limitation note and hidden chrome. Physical printer/native dialog untested.

Documentation-only closeout `Record resin cost deployment and weekly review` (resolve via `git log -1`), no public source changes after full QA. Verify the final exact-SHA Pages outcome, deployed-source match and local/cached/actual-main equality. Public QA may contribute to future direct/pageviews.

## Next state

1. Track both Coverage categories and use current URL Inspection evidence on representative listed URLs before an indexability/content decision.
2. Compare matched search periods; verify a task gap before revisiting Model Scale or Print Time. Separate organic/referral evidence from direct and QA.
3. Observe Resin Cost and nearby corrected calculators; rerun `node scripts/resin-cost-qa.mjs` for related work.
