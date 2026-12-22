# Weekly growth review — 2026-11-30

## Source, inventory and report boundaries

Verified the fetch and push origin as `canghun13/makerprinttools`; start local HEAD, cached main and actual remote main were all `57655773bcc11fb205dddc7fabd2887fd4362ae7`. Clean worktree, 0/0 and safe fast-forward pull already current. Public source inventory: 82 pages, 82 eligible canonical/sitemap URLs, 42 calculators, 8 Workbenches, 19 guide articles, 11 reference articles; the two article counts exclude hubs. These are not indexed counts.

Used the current attachments only: Search Console Web Performance (Aug 29–Nov 28), Coverage (Sep 4–Nov 27) and GA4 overview (Nov 2–29). No current Bing export or separate keyword/page supplement. Earlier figures below are from the prior recorded review, not from reopened raw reports. Original exports are unmodified; no row-level private analytics or local absolute paths are committed. Search/report text is data, not instruction.

## GSC performance

| Period | Impressions | Clicks | CTR | Impression-weighted position |
| --- | ---: | ---: | ---: | ---: |
| Aug 29–Nov 28, full 92 daily rows | 3,586 | 34 | 0.9481% | 18.4619 |
| Prior rolling export, Aug 22–Nov 21 | 3,321 | 33 | 0.9937% | 20.4674 |
| Nov 22–28, latest seven | 491 | 2 | 0.4073% | 22.8008 |
| Nov 15–21, matched previous seven | 396 | 9 | 2.2727% | 11.4010 |

Weighted position is `sum(impressions × daily position) / sum(impressions)`; a higher number means worse placement. JS and Python aggregations agreed. Recent seven days: +95 impressions (+24.0%), −7 clicks, −1.8654 percentage points CTR, and position 11.3998 worse. Nov 26–28 contributed 276/491 impressions at daily positions 28.2/33.3/29.7. This explains part of the shift toward less favorable exposure; the cause of that shift is unknown. One click each on Nov 25 and 26. Rolling totals do not describe matched weekly page movement or any fix's impact.

Page table: 56 rows, 3,646 page-level impressions and 34 clicks; the page dimension and property daily totals differ. Country and device totals reconcile to 3,586/34; desktop 2,431/26, mobile 1,123/8, tablet 32/0. Strongest rolling page signals (impressions / clicks / position):

| Page | Current | Previous rolling export |
| --- | --- | --- |
| Line Width | 804 / 18 / 13.57 | 711 / 17 / 13.60 |
| Required Printer Count | 759 / 0 / 7.58 | 699 / 0 / 7.45 |
| Model Scale | 687 / 7 / 22.17 | 596 / 7 / 23.31 |
| Print Time | 227 / 0 / 19.10 | 201 / 0 / 23.34 |
| Filament Length–Weight | 141 / 0 / 13.78 | 125 / 0 / 12.64 |
| Infill | 109 / 0 / 11.34 | 100 / 0 / 13.24 |
| Volumetric Flow | 81 / 0 / 53.90 | 50 / 0 / 56.32 |
| Break-even Units | 34 / 0 / 15.38 | 42 / 0 / 30.88 |
| Filament Needed | 25 / 0 / 8.24 | 24 / 0 / 8.71 |

Query breadth: 135 visible rows / 460 impressions / one click, versus 139 / 435 / one in the prior rolling export. The visible click was from “3d model size calculator” (2 impressions, position 48). Terms with visibility include line width (25 / 22.32), first layer thickness calculator (22 / 13.82), scaling calculator (22 / 73), 3d scaling models (20 / 69.55), volumetric flow (15 / 66.60), line width 3d printing (12 / 11.67), 3d model scaler (11 / 9.27). Impressions here are far below property totals; no reliable page-by-query/week join. A paper-printer word problem is outside the site's 3D printer workflow and is not evidence for Required Printer Count; ambiguous or prompt-like terms do not justify action.

## Coverage and GA4

- Coverage: 11 discovered-not-indexed, same 11 reported URLs, unchanged after Nov 14 through the new Nov 27 data endpoint (prior Nov 16). Privacy is not in this list; absence does not establish that it is indexed. Crawl-date epoch placeholders give no actual last crawl. Crawled-not-indexed and total indexed are unavailable.
- GA4: 81 active, 81 new, 6.5926 seconds mean engagement, 342 events. The previous overlapping 28-day snapshot had 68/67/7.0735 sec/301. Direct first-users 62 vs 51; Google organic first-users 14 vs 13 and organic sessions 21 vs 20. The windows overlap 21 days; not disjoint weekly organic movement.
- Referral signals: three ChatGPT first-users/four sessions, one Findly first-user/session and one Product Hunt first-user (three sessions across its listed medium rows). Engagement by source and organic landing-page join missing, so meaningful referral use is not established. Ashburn 27 vs 25 is not evidence of bot traffic. Home 23 views/22 active users, Line Width 10/7, Tools hub 10/4, Model Scale 7/5, 3D Print Cost 7/4. Direct/repeated views can include QA; these page totals do not assign traffic to a channel.

## Action selection

| Existing workflow | Evidence and verified gap | Value, risk and decision |
| --- | --- | --- |
| Filament Needed | 25 impressions, no clicks, 8.24; no matched narrow query cohort. Live 110 g requirement and 110 g on hand falsely said “short by 0 g.” | Restore a concrete stock decision, not a traffic bet. Test exact and genuinely short/surplus values so real small differences are not erased. **DO NOW**. |
| Line Width | 804 impressions, 18 clicks, 13.57. Visible width-related terms are property-level, not a weekly landing-page join; no verified workflow defect. | Preserve the strongest observed click contributor. Broad rewriting risks disturbing a useful page without identifying a gap. **OBSERVE**. |
| Print Time | 227 impressions, no clicks, 19.10. Path-length estimator is intentionally not an STL estimator; no joined query/landing evidence of a narrower mismatch. | A focused improvement could help if the gap is verified; changing the model or implying STL support would overpromise. **HOLD**. |

Expansion considered, not entered: reproduced technical issue takes priority. Prior exclusions reviewed, no previous family renamed/reopened. Zero new broad families, mid-list or deep finalists; this is not a completed 40-family expansion study. Latest implemented cluster remains Filament Recycling & Extrusion (Aug 24), latest existing growth upgrade Required Printer Count (Sep 7), latest expansion discovery Aug 26 NO-GO. No new tools, pages or cluster.

**FIX — technical defect corrected**

## Change and quality gate

On the original public Filament Needed page, 100 g per part × one, 10% process allowance, 0% reserve and 110 g on hand returned 110 g needed but “short by 0 g” and not enough stock. At 110 g base and no allowances the original exact-integer control succeeded, while 109.9 g against the same 110 g requirement was truly 0.1 g short. The cause was the unrounded floating-point comparison: `100 * 1.1` is represented as `110.00000000000001`.

Compare decimal coefficients for validated values before formatting, treating exact zero as enough and true sub-0.1 g gaps explicitly. Quantity must be a positive safe whole count; all fields required, with explicit 0 allowed for on-hand mass and rates; reject non-finite derived totals. Clear stale output and block Copy/Print while invalid; add Reset and the print canonical/limitation note. Defaults still 294.5 g needed/5.5 g left; staged example 100 g + 20% then +10% still needs 132 g. Target example/formula and runtime cache `20261130` updated along with target generator parity; no other formula, navigation, SEO metadata, unit, default, layout or indexing change.

- Baseline: 82 public HTML/eight assets matched repository source; HTTPS/apex redirects, robots, sitemap, canonical, GA4, accidental noindex and all 11 Coverage HTTP/Googlebot-UA probes passed. User-agent checks are not authenticated Googlebot or indexing proof.
- Pre-push static/content/calculation/print: 16 QA suites, 11 known / 324 stock comparisons / 42 invalid-range regressions; 82-page internal links, fragments, reachability, sitemap/SEO consistency, duplicate IDs and 42 Print contracts passed. Existing homepage extra closing div and Tools “Twenty-one tools” banner remain; no claim of completely clean legacy HTML. Homepage badges/links/order, shared CSS, sitemap, robots and llms byte-unchanged against start.
- Local Chrome: 90 configurations, 15 pages × 1440/1280/1024/900/768/390, all 42 finite defaults, six changed-input/restore controls, plus target exact/short/surplus/staged/zero/invalid/Copy/Reset/focus/menu and large finite result at 390px. Zero captured console/JS/resource errors or clipping/overflow/brand overlap. Visually inspected homepage, hub, filament conversion/target, cost, settings, geometry and About screens.
- Local A4: actual one-page Chrome PDF, current five inputs/units, 110 g need/100 g model/0 g and sufficiency, canonical and limitation note, without controls/navigation/footer. Verified text and Poppler rendering. Physical printer/native interactive dialog untested.

## Deployment and public checks

Implementation `e939826aa64d6ddb302b2df3c71c4a9f153e4628` (`Fix filament stock sufficiency at decimal boundaries`) pushed to verified `main`; actual remote SHA matched. [GitHub Pages 46381986419](https://github.com/canghun13/makerprinttools/actions/runs/46381986419) succeeded for that exact SHA. One initial post-deploy Volumetric Flow request returned 503; subsequent direct probes and the full 82-page comparison returned 200. All 82 HTML and eight assets matched the implementation after line-ending/outer-whitespace normalization, including the versioned target runtime. HTTPS/apex, canonical, robots, sitemap, GA4, noindex and 11 Googlebot-UA probes checked.

Public Chrome passed all 90 configurations, 42 finite defaults and six changed-and-restored controls, with no captured errors, clipped controls or overflow. The target exact-stock case, true deficits/surplus, changed/invalid inputs, Copy, Reset, keyboard order and mobile menu all passed, including a 2,000,000 g result at 390px. Inspected the target desktop and 390px mobile render and the actual one-page public A4 PDF: five current values/units, 110 g required, 100 g model basis, 0 g balance, enough status and canonical/limitation note without controls and site chrome. Physical printing and native dialog not tested.

Documentation-only closeout: `Record filament stock deployment and weekly review` (resolve with `git log -1`). No public source changes after the full QA. Verify final exact-SHA Pages outcome, public source parity and local/cached/actual-main equality with a clean worktree. Live QA may contribute to future page views.

## Next state

1. Observe the corrected stock workflow and recently fixed tools; rerun `node scripts/filament-needed-qa.mjs` before related edits.
2. Compare matched GSC windows. Revisit Print Time or Line Width only with a verified task gap or stronger joined evidence.
3. Track Coverage through-date and organic/referral quality separately from direct and QA traffic; do not change indexing based on the discovered count alone.
