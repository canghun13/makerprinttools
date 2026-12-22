# MakerPrintTools Handover

## Latest operational state — 2026-12-22 (Claude, 1/3: blank-input fix)

- Maintainer change: from 2026-12-22 this site is maintained by Claude (Anthropic) in a chat session with the owner. Codex history below is kept as-is.
- Start: local/remote main `89fb840` (Dec 8), clean. Pages deployment of `89fb840` succeeded; live Resin Cost page matched the Dec 8 change.
- **FIX — blank inputs silently calculated as 0.** `Number('')` is 0, so 17 of the 26 calculators run by `site.js` treated an empty box as zero (reproduced live: 3D Print Cost with a blank spool price returned 6.71 with material cost 0 instead of an error). Only the nine calculators fixed one by one since Oct 15 rejected blanks.
- Change (`assets/js/site.js` only): `siteCalculators` set (the 26 types `site.js` owns); `blankRequiredField()` rejects any empty/whitespace visible number input before calculating. Optional exceptions: Model Scale `weight`; `density` when a preset material (not `custom`) is selected. Error clears the result and disables Copy/Print on all 26 (previously only 10). Reset button now added to all 26 (previously 11). Forms owned by `production-planning.js`, `motion-mechanics.js`, `filament-recycling.js` are no longer touched by `site.js` (those scripts already treat blanks as NaN). No formula, default, URL, SEO or HTML change; HTML cache query strings left unchanged.
- New `scripts/blank-input-qa.mjs`: parses every `site.js` calculator page, checks the default result, then blanks each number field: 26 calculators / 216 blank cases rejected / 2 optional blanks accepted. Fails against the previous `site.js`.
- QA: all **18 suites PASS**. Local Chrome (Playwright): 82 pages × 1440/1024/390 = 246 loads, no JS error or horizontal overflow; 42 calculators show a default result; 193 in-browser blank/restore cases pass.
- Repeat with `node scripts/blank-input-qa.mjs`.

## Previous operational state — 2026-12-08

- Weekly operations: **FIX — technical defect corrected**, Resin Cost Calculator only. Live 100 ml + 10% allowance, 660 ml bottle at 33 and 1.1 g/ml returned five full prints (should be six); blank bottle price silently calculated zero. Reused existing exact decimal bottle-count helper before flooring, required every field, preserved explicit zero price and original default 2.29 / 13 prints, guarded derived values, cleared stale results and blocked invalid Copy/Print. Added Reset and canonical/limitation print note.
- Start local HEAD, cached origin/main and actual remote main: `c873d0df159d6acf80c07b9172d423adaecc003c`. Verified fetch/push origin before fetch, clean 0/0, safe fast-forward pull already current. Handover and prior research/exclusion history reviewed; all user work preserved.
- Actual inventory **82 public/indexable / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonicals and sitemap URLs**. Article counts exclude hubs. New pages/tools/clusters **0/0/0**. Google indexed total unknown.
- Four current reports accessible, read-only: GSC Web/text **Sep 6–Dec 5**, both Coverage exports **Sep 14–Dec 4**, GA4 **Nov 10–Dec 7**. Coverage ZIPs are distinct categories, not duplicates. No Bing or supplementary keyword/page export; no old raw export lookup/private data committed. [Weekly review](research/weekly-growth-review-2026-12-08.md).
- GSC latest seven **666 impressions / 3 clicks / 0.4505% CTR / 24.2929 weighted position** (Nov 29–Dec 5) vs **491 / 2 / 0.4073% / 22.8008** (Nov 22–28); impressions +35.64%, clicks +1, position 1.4921 worse. Full **4,062 / 34 / 0.8370% / 18.0707**, 91 days; 134 visible query records/508 impressions/two clicks (quoted multiline rows parsed as single records), 56 page rows/4,121 impressions/34 clicks. JS/Python agree; no matched page/query join or causal uplift conclusion.
- Coverage: **11 discovered-not-indexed**, same set unchanged since Nov 14; **20 crawled-not-indexed**, newly supplied category, chart 0→20 on Nov 28 with inspected crawl dates Jul 23–24, not a new crawl-date or deindexing claim. Both through Dec 4, 31 distinct sitemap URLs all baseline HTTP/Googlebot-UA/selfcanonical/noindex checks passed. No site-side blocking evidence or request indexing; actual indexed total unknown.
- GA4 **92 active / 92 new / 5.4891 sec / 371 events**; Google organic 12 first-users/18 sessions vs 14/21 prior, direct 74 vs 62, ChatGPT 3/4, Product Hunt 1/3, Twelve.tools 1/1 (first-users/sessions). Overlap 20 days; engagement by source/organic landing pages unavailable, do not attribute direct to organic/QA/bots.
- Target-only HTML formula/example and cache version `20261208`, owning generator target parity, new Resin Cost regression and three cache assertions. Other formulas/metadata/links/units/defaults/CSS/infrastructure unchanged. No broad generation, API/DB, dependencies or settings changes.
- Pre-push: **17 suites PASS**, Resin Cost **12 known / 350 cost/yield / 44 invalid/range**. 82-page integrity/reachability, 42 Print contracts. Local Chrome **96 combinations / 16 pages / six widths 1440/1280/1024/900/768/390**, 42 finite defaults, six changed/restored controls. No captured JS/console/resource error or overflow/clipping. Target exact/smaller/larger/decimal/zero cases, 14 invalid browser cases plus malformed text/overflow, Copy/Reset/focus/mobile menu and 2,000,000 prints at 390px passed. Required screenshots inspected. A4 one-page, five live fields/units, 5.5/110 ml/121 g/6 prints with canonical/note and no controls/navigation; actual PDF extracted and Poppler image inspected. Physical printing/native dialog untested.
- Protected homepage closing div and old Tools “Twenty-one tools” wording retained/disclosed. All homepage badges/footer links/order/styles, shared CSS, sitemap, robots and llms unchanged; no claim of flawless legacy markup. Baseline all 82 HTML/eight assets match start.
- Candidates: Resin Cost **DO NOW** for correctness, no Performance page row; Model Scale 817/9/22.34 **OBSERVE**; Print Time 244/0/14.91 **HOLD**, narrow intent gap unverified. Expansion considered/not entered because Priority A wins, no broad/mid/deep entrants or new family; not a fresh 40-family NO-GO study. Latest cluster Filament Recycling (Aug 24), growth upgrade Required Count (Sep 7), discovery Aug 26 NO-GO, previous corrective deployment Filament Needed (Nov 30).
- Implementation **`2e05818df6c3a93f8b2fd558d73e12ffbda7f776`**, `Fix resin cost whole-print yield and validation`, pushed with actual remote SHA match. [Pages run 48001806156](https://github.com/canghun13/makerprinttools/actions/runs/48001806156) succeeded for exact SHA. All 82 deployed HTML/eight assets matched source after line-ending/outer-whitespace normalization; target runtime `site.js?v=20261208`. HTTPS/apex, canonical, GA4, accidental noindex, robots, sitemap and all 31 Coverage Googlebot-UA probes passed.
- Public Chrome **96/96 combinations / 16 pages / six widths**, 42 finite defaults and six changed/restored controls passed without captured console/JS/resource errors or overflow/overlaps. Target 660 ml → six, 659.9 ml → five, both at 5.5 rounded cost; explicit 0 vs blank price, invalid/range guards, Copy/Reset/keyboard/menu, large finite 390px output passed. Public representative PNGs matched inspected local renders byte for byte. Actual public A4 1-page PDF text and Poppler rendering verified, retaining all five inputs/units/5.5/110 ml/121 g/six prints/canonical/note and hiding site controls. Physical print/native dialog untested.
- Final closeout: documentation-only `Record resin cost deployment and weekly review`; resolve via `git log -1`, verify exact-SHA Pages and local/cached/actual remote equality with clean tree. No product change after full public QA; owned browser/server instances closed. Public QA can affect future direct/pageview reports.
- Next: track both Coverage cohorts and obtain current URL Inspection evidence before indexing changes; observe rolling and matched search/organic evidence separately; retain corrected calculator behavior. Repeat with `node scripts/resin-cost-qa.mjs`.

## Previous operational state — 2026-11-30

- Current phase: weekly operations, **FIX — technical defect corrected**, Filament Needed stock sufficiency. Public 100 g × 1 with 10% process allowance, 0% reserve and 110 g in stock incorrectly displayed “short by 0 g.” Exact decimal balance now returns 110 g needed, 0 g after allowances and enough stock; 109.9 g remains 0.1 g short. Default 294.5 g needed / 5.5 g left.
- Start local HEAD, cached origin/main and actual remote main all `57655773bcc11fb205dddc7fabd2887fd4362ae7`. Verified fetch/push origin and actual remote before fetch; clean and 0/0, safe fast-forward pull already current. Full handover and relevant weekly research/exclusions reviewed; existing user work preserved.
- Recounted **82 public/indexable pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonicals and sitemap URLs**. Guide/Reference counts exclude hubs. Actual indexed total unknown. New pages/tools/clusters **0/0/0**.
- Three current reports accessible: GSC **Aug 29–Nov 28**, Coverage **Sep 4–Nov 27**, GA4 **Nov 2–29**. Exact supplied files only; no older raw export search, private analytics committed or report-text instructions followed. No Bing/supplementary page or keyword report. See [weekly research](research/weekly-growth-review-2026-11-30.md).
- GSC latest seven **491 impressions / 2 clicks / 0.4073% CTR / 22.8008 weighted position** (Nov 22–28) versus **396 / 9 / 2.2727% / 11.4010** (Nov 15–21): impressions +24.0%, clicks −7, position 11.3998 worse. Whole **3,586 / 34 / 0.9481% / 18.4619**, 92 daily rows; 135 visible queries/460 impressions/one click; 56 page rows/3,646 impressions/34 clicks. Independent JS/Python aggregation agrees. No weekly page/query join or evidence that a recent fix caused movement.
- Coverage **11 discovered-not-indexed**, same URL set, through Nov 27. Indexed and crawled-not-indexed totals unavailable; epoch dates are placeholders. All 11 HTTP/Googlebot-UA/canonical/noindex checks pass, not authenticated crawl or indexing proof. GA4 **81 active / 81 new / 6.5926 sec / 342 events**; Google organic 14 first-users/21 sessions, direct 62 first-users, ChatGPT three, Findly one, Product Hunt one. Earlier 28-day window overlaps 21 days, and most of the active-user increase is accompanied by more direct first-users. No source engagement/organic landing-page breakdown.
- Scope: Filament Needed only, exact allowance-and-reserve stock comparison before display rounding (no epsilon), true sub-0.1 g balances, required/finite/safe whole count guards, stale-result clearing, invalid Copy/Print blocking, Reset and print URL/limitation note. Target HTML example/formula and runtime version `20261130`, owning generator target parity, one regression suite and three existing cache-assertion updates. Other formulas, URLs, SEO, units, defaults, CSS, internal links and infrastructure unchanged. No broad generation, API/DB, dependency or setting change.
- Pre-push QA: **16 suites PASS**, target 11 known / 324 stock decisions / 42 invalid-range cases, 82-page integrity/reachability, 42 Print contracts. Baseline 82 public HTML/eight assets matched starting source; 11 Coverage-UA/HTTPS/robots/sitemap checks passed.
- Local Chrome **90 combinations / 15 representative pages / 42 finite defaults / six changed-and-restored controls**, widths **1440/1280/1024/900/768/390**. No captured JS/console/resource errors, overflow, clipped header or brand overlap. Target exact/small real gaps/compound/zero, 15 ordinary invalid inputs plus text/overflow, Copy/Reset/focus/menu and 390px large finite result passed. Required representative screens inspected. Local Chrome A4 PDF one page, five live inputs/units, 110 g needed/100 g model/0 g balance/status/canonical/note; text and Poppler rendering checked, controls and site chrome hidden. Physical print/native dialog untested.
- Existing protected homepage stray closing div and Tools “Twenty-one tools” wording retained. Homepage, badge/footer links and order/styles (KittyLaunch, LaunchBuff, BoostDomainRating and other directories), shared CSS, sitemap, robots and llms unchanged.
- Candidates: Filament Needed 25/0/8.24 **DO NOW** for correctness; Line Width 804/18/13.57 **OBSERVE**; Print Time 227/0/19.10 **HOLD** for lack of a verified narrow intent gap. Expansion considered/not entered: priority technical fix, zero broad/mid/deep discovery, not a new expansion NO-GO study. Latest cluster Filament Recycling (Aug 24), latest growth upgrade Required Count (Sep 7), latest expansion decision Aug 26 NO-GO, previous corrective deployment Break-even (Nov 23).
- Implementation **`e939826aa64d6ddb302b2df3c71c4a9f153e4628`**, `Fix filament stock sufficiency at decimal boundaries`, pushed successfully with local/cached/actual remote SHA equality. [Pages run 46381986419](https://github.com/canghun13/makerprinttools/actions/runs/46381986419) succeeded for that exact SHA. A single initial Volumetric Flow probe returned 503 immediately after deployment; subsequent direct probes and complete HTTP comparison passed. All 82 live HTML/eight assets match the implementation after line-ending/outer-whitespace normalization; target runtime `site.js?v=20261130`. HTTP/canonical/GA4/noindex/11 Coverage-UA/HTTPS/robots/sitemap checks passed.
- Deployed Chrome: **90/90 combinations over 15 pages/six widths, 42/42 finite defaults, six changed-and-restored controls**. No captured JS/console/resource errors, overflow or clipping/header overlap. Target exact, true 0.1 g and sub-0.1 g deficits/surplus, compound and zero stock, 15 ordinary invalid cases plus text/overflow, Copy/Reset/focus/menu and 390px 2,000,000 g checks passed. Desktop and mobile target visually checked. Actual public A4 one-page PDF with five live values/units, 110 g, 100 g basis, 0 g and enough status, canonical/note; controls and site chrome hidden. Text and rendered PDF inspected; physical print/native dialog untested.
- Final closeout is the documentation-only commit `Record filament stock deployment and weekly review`; resolve with `git log -1`, then verify actual remote SHA and the exact-SHA Pages run. No product change after public QA; user-managed areas unchanged. Owned QA browsers/servers closed. Public QA can affect future direct/pageviews.
- Next: observe Filament Needed and other corrected tools; compare matched GSC cohorts without changing Line Width or Print Time on rolling totals alone; track Coverage and organic/referrals apart from direct/QA. Repeat with `node scripts/filament-needed-qa.mjs`.

## Previous operational state — 2026-11-23

- Current phase: weekly operations, **FIX — technical defect corrected**, Break-even Units decimal ceiling. Public setup185/price3/variable1/fee5% returned101 units instead of100. Exact decimal contribution/ceiling now returns100 with contribution1.85 and revenue300; true above-boundary still101. Default12 preserved.
- Start local HEAD/cached origin/main/actual remote main all **`a073b1d92c041ee5a7d658790579c3a6f84b00e6`**. Origin verified, actual remote queried before fetch, clean tree, ahead/behind0/0, safe FF pull already up to date. Full handover/relevant latest research/exclusion history read; user work preserved.
- Recounted **82 public/indexable pages /42 calculators /8 Workbenches /19 Guides /11 References /82 canonical/sitemap URLs**. Articles exclude hubs; actual Google indexed total unknown. New pages/tools/clusters **0/0/0**.
- Three current reports accessible, exact supplied files only; originals unchanged/not committed, no folder search/old raw report lookup. GSC **Aug22–Nov21**, Coverage **Aug28–Nov16**, GA4 **Oct26–Nov22**. No current Bing export. Prompt-like query text treated as data. [Weekly research](research/weekly-growth-review-2026-11-23.md).
- GSC recent **396 impressions/nine clicks/2.2727% CTR/11.4010 weighted position** (Nov15–21) versus **390/one/0.2564%/15.2764** (Nov8–14): impressions **+1.5385%**, clicks+8, position3.8754 better. Whole **3,321/33/0.9937%/20.4674**,92 consecutive days;139 visible queries/435 impressions/one click;57 page rows/3,381 impressions/33 clicks. Small positive signal, no durable-growth/fix-impact claim. Moving windows and missing page/query joins matter. Independent JS/Python aggregation agrees.
- Coverage **12→11 discovered-not-indexed on Nov14**, throughNov16; Privacy no longer listed, not proven indexed. Total indexed/crawled-not-indexed unknown. All11 current HTTP/Googlebot-UA checks PASS, not authenticated crawler proof. GA4 **68 active/67 new/7.0735sec/301 events**, organic first-user13/sessions20, direct51, ChatGPTtwo,Findlyone,ProductHuntone first-user. Prior window overlaps21days; organic changes are overlapping snapshots, not disjoint weekly gains. Meaningful source engagement unavailable; QA/direct caution retained.
- Scope: target-only exact decimal ceiling without epsilon, required blanks/finite/safe count guards, invalid Copy/Print blocking, Reset,singular wording,print URL/note. Target HTML cache **20261123** and target-only print style hide existing Production navigation only in print. Screen links preserved; shared CSS unchanged. Owning Phase5 generator parity checked in memory with historical header/post-generator Production integration; ScaleFit cache assertion extended; new `scripts/break-even-qa.mjs`. Other formulas/SEO/input defaults/units/content/links unchanged. No broad generation/API/DB/install/settings change.
- Pre-push QA **15 suites PASS**, Break-even **12 known/144 exact decimal boundaries/36 invalid-range cases**,82-page integrity/reachability,42 Print contracts. Baseline82 public HTML/eight assets match starting source;11 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Final local Chrome **84 combinations across14 pages/six actual widths**,42 finite defaults,six changed/restore controls PASS. Widths **1440/1280/1024/900/768/390**; zero captured JS/console/resource errors,overflow/clipping/header overlap. Target boundaries/Copy/Reset/13 ordinary invalid cases plus text/unsafe arithmetic/focus/menu/390px million-unit result PASS. Full matrix rerun after print correction; required representative screenshots inspected.
- Final local actual A4 Chrome PDF **one page**,four current inputs/percentage unit,100units/1.85contribution/300revenue,canonical/note;controls/nav/footer/Production links hidden. Text and Poppler rendering inspected. Physical printer/native interactive dialog untested.
- Protected homepage extra closingdiv and Tools“Twenty-one tools” wording retained/disclosed. Homepage badges/footer links/order/styles,CSS,sitemap/robots/llms unchanged; no flawless-all-markup claim. Latest cluster Filament Recycling(Aug24),growth upgrade RequiredCount(Sep7),previous fix ResinYield(Nov16),expansion discoveryAug26NO-GO. Candidates Break-even42/zero/30.88 DO NOW,LineWidth711/17/13.60 OBSERVE,PrintTime201/zero/23.34 HOLD. Expansion considered/not entered because PriorityA wins;0 broad/mid/deep/new cluster,not a40-family discovery NO-GO claim.
- Implementation **`3e538e62086cad51a77d551247a1152db5d369ae`**, `Fix break-even decimal threshold and print record`, pushed successfully; local/cached/actual remote matched. [Pages run45137578314](https://github.com/canghun13/makerprinttools/actions/runs/45137578314) completed successfully for that exact SHA. All82 public HTML/eight infrastructure/runtime assets match committed source after line-ending/outer-whitespace normalization; target runtime `site.js?v=20261123`. HTTP/canonical/GA4/noindex/11 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Public Chrome QA **84/84 combinations across14 pages/six actual widths**,42 finite defaults,six changed/restore controls PASS; zero captured JS/console/resource errors,overflow/clipping/header overlap. Target default12,corrected100/1.85/300,true over/under controls,zero/singular/high-fee cases,13 ordinary invalid cases plus text/unsafe arithmetic,Copy/Reset/focus/menu/390px million-unit result PASS. Public A4 PDF one page with four current inputs/percentage unit,title/result/breakdown/canonical/note; controls/nav/footer/Production links hidden. Text and final rendered page inspected; target desktop/mobile inspected. Physical printer/native interactive dialog untested.
- Final closeout is the documentation-only research/handover commit after implementation, titled `Record break-even deployment and weekly review`; resolve with `git log -1`, compare local/cached/actual remote and verify its exact-SHA Pages outcome. No product change after public QA. Homepage/badges/shared CSS/sitemap/robots/llms unchanged; owned QA browser/server instances closed. Public QA can affect future direct/pageviews. Next: observe corrected/recent tools, matched search cohorts and Coverage/organic/referral separate from direct/QA. Repeat `node scripts/break-even-qa.mjs`; other14 suites remain in `scripts/`.

## Previous operational state — 2026-11-16

- Current phase: weekly operations, **FIX — technical defect corrected**, Resin Bottle Yield decimal boundary. Public 660 ml / 100 ml / 10% / six planned prints incorrectly returned five prints and two bottles; exact decimal inventory arithmetic now returns six and one. Genuine over-boundaries still return five/two. Default 13 prints preserved.
- Start local HEAD, cached origin/main and actual remote main all **`0f7f258158e0e81309ea47a35e2c7f301511ce58`**. Origin verified, actual remote queried before fetch, clean tree, ahead/behind 0/0, safe pull already up to date. Full handover and relevant research/exclusion history read; existing user work preserved.
- Recounted **82 public/indexable pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonical and sitemap URLs**. Article counts exclude hubs; actual Google indexed total unknown. New pages/tools/clusters **0/0/0**.
- Three current reports accessible: GSC **Aug14–Nov13**, Coverage **Aug21–Nov13**, GA4 **Oct19–Nov15**. Exact supplied files only; originals unchanged, no folder search/old raw reports/private analytics committed. No current Bing/Keyword/PageTraffic report supplied. Query prompt text treated as data. See [weekly research](research/weekly-growth-review-2026-11-16.md).
- GSC recent seven days **384 impressions / two clicks / 0.5208% CTR / 14.9224 weighted position** (Nov7–13) versus **373 / three / 0.8043% / 13.2078** (Oct31–Nov6): impressions **+2.9491%**, clicks −1, position 1.7146 worse. Whole **3,236 / 25 / 0.7726% / 25.8901**, 92 consecutive days; 156 visible queries / 462 impressions / one click; 59 page rows / 3,294 impressions / 25 clicks. Rolling windows and absent page/query joins prevent causal claims. Independent JS/Python aggregation agrees.
- Coverage **12 discovered-not-indexed**, stable since Sep22, newly through Nov13, same 12 URLs. Indexed/crawled-not-indexed totals unknown. All 12 HTTP/Googlebot-UA probes PASS, not authenticated crawler proof. GA4 **59 active / 58 new / 3.7627 sec / 214 events**, first-user organic 12 / organic sessions 14, direct 46, Findly one. Prior window overlaps 22 days; active +17 is mostly direct (+18), not organic growth. Source/date/city joins absent; QA/bot caution is not proven attribution.
- Scope: Resin Yield only, exact decimal floor/ceiling without epsilon, required fields, whole quantity 1–100,000, finite/safe-count guards, invalid Copy/Print blocking, Reset, singular wording and print URL/note. Target HTML cache **20261116**; owning generator parity checked in memory; three existing cache assertions extended; new `scripts/resin-yield-qa.mjs`. Other formulas/content/SEO/links/defaults/units/CSS/sitemap/homepage unchanged. No broad generation/API/DB/install/settings change.
- Pre-push QA **14 suites PASS**, Resin **12 known / 180 ordinary / 37 invalid-range** cases, 82-page integrity/reachability, 42 Print contracts. Baseline public 82 HTML/eight assets match starting source; 12 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Local Chrome **78 six-width combinations across 13 pages / 42 finite defaults / six changed-and-restored controls PASS**. Widths **1440/1280/1024/900/768/390**. Zero captured JS/console/resource errors, overflow, clipped controls/brand or header overlap. Target boundaries/Copy/Reset/13 ordinary invalid cases plus text/overflow/focus/menu/390px million-print result PASS. Required representative screenshots inspected.
- Actual local A4 Chrome PDF **one page**, four current inputs/units, six prints / 110 ml / 660 ml / one bottle, canonical/note; controls/nav/footer hidden. Text and Poppler rendering inspected. Physical printer/native interactive dialog untested.
- Existing protected homepage extra closing div and Tools “Twenty-one tools” wording retained/disclosed. Homepage badges/footer links/order/styles, CSS, sitemap/robots/llms unchanged; no flawless-all-markup claim. Latest cluster Filament Recycling (Aug24), growth upgrade Required Count (Sep7), previous fix Support Material (Nov10), expansion discovery Aug26 NO-GO. Candidates Resin Yield 33/zero/15.97 DO NOW; Line Width 622/15/14.43 OBSERVE; Print Time 198/zero/28.75 HOLD. Expansion considered/not entered because Priority A wins; zero broad/mid/deep/new cluster, not a 40-family NO-GO study.
- Implementation **`2cf8fb0855b6d10e2897cfdf02421b13847fa3d6`**, `Fix resin bottle yield decimal inventory boundaries`, pushed successfully; local/cached/actual remote matched. [Pages run43820538327](https://github.com/canghun13/makerprinttools/actions/runs/43820538327) completed successfully for that exact SHA. All 82 public HTML pages/eight infrastructure/runtime assets match committed source after line-ending/outer-whitespace normalization; target runtime `site.js?v=20261116`. Current HTTP/canonical/GA4/noindex/12 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Public Chrome QA **78/78 combinations across 13 pages /42 finite defaults /six changed-and-restored controls PASS**, zero captured JS/console/resource errors, overflow/clipping/header overlap. Target default13, exact six/one boundary, genuine over/under controls, singular/zero yield, 13 ordinary invalid cases plus text/overflow, Copy/Reset/focus/menu/390px million-print result PASS. Actual public A4 PDF one page with four current values/units/title/six prints/110ml/660ml/one bottle/canonical/note; text/rendering and target desktop/mobile inspected. Physical printer/native interactive dialog untested.
- Final closeout: documentation-only research/handover commit after implementation, titled `Record resin yield deployment and weekly review`; resolve with `git log -1`, compare local/cached/actual remote and verify its exact-SHA Pages outcome. No product change after public QA; homepage/badges/CSS/sitemap/robots/llms unchanged, owned QA browser/server instances closed. Public QA may affect future direct/pageviews. Next: observe corrected/recent tools, matched GSC cohorts, Coverage actual through-date and organic versus direct/QA. Repeat `node scripts/resin-yield-qa.mjs`; other 13 suites remain in `scripts/`.

## Previous operational state — 2026-11-10

- Current phase: weekly operations, **FIX — technical defect corrected**, Support Material compound-allowance breakdown. Public100g base/20% interface/10% reserve returned132g but claimed30%; corrected to32% with20g/12g additions. Default27g retained; target-only blank/range/action guards, Reset and print canonical/limitation note added.
- Start local/cached/actual remote main all **`bb5bbf1e5efb277740070a2c12a3f45ef4021571`**. Origin verified, actual remote queried before fetch, clean tree, ahead/behind0/0, safe pull already up to date. Full1,083-line handover and relevant latest research/exclusion history read. All user work preserved.
- Recounted **82 public/indexable source pages /42 calculators /8 Workbenches /19 Guides /11 References /82 canonical/sitemap URLs**. Article counts exclude hubs; actual Google indexed total unknown. New pages/tools/clusters **0/0/0**.
- All five current reports accessible. GSC **Aug8–Nov7**, Coverage **Aug14–Nov6**, GA4 **Oct13–Nov9**; supplementary page/query CSV period/platform unverified. Exact supplied files only, no folder search/old raw report lookup, originals unchanged and not committed. Instruction-like query text treated as data. See [weekly research](research/weekly-growth-review-2026-11-10.md).
- GSC recent7 **367 impressions/four clicks/1.0899% CTR/13.5937 weighted position** (Nov1–7) vs **328/three/0.9146%/14.5299** (Oct25–31): impressions **+11.89%**, clicks+1, position0.9361 better. All four recent clicks fall on Nov6–7, not a stable daily trend. Whole **3,065/25/0.8157%**,92 consecutive days;171 visible query rows/477 impressions/zero query clicks;59 page rows/3,124 page impressions/25 clicks. Shifted three-month snapshots and visible-query reduction are not causal growth/deindexing evidence; no page/query join.
- Coverage **12 discovered-not-indexed**, stable sinceSep22 throughNov6, genuinely newer than priorOct23; same URL set. Crawled-not-indexed/total indexed unknown. All12 current HTTP/Googlebot-UA probes PASS, not authenticated Googlebot/indexing proof. GA4 **42 active/41 new/6.5sec mean engagement/163 events**, first-user organic13/sessions14, direct28 and Findlyone. Prior28-day window overlaps21days; +22active is not +22organic. Ashburn14 and direct increases need source/date joins; QA/bot caution, not proven attribution.
- Scope: support-material-only consistent allowance/staged breakdown, required blanks/finite guards, Reset/error actions/print note in shared JS. Target-only formula, sequential/double-counting explanation/worked example and runtime **20261110**. Phase5 generator target parity checked in memory; ScaleFit QA cache-version assertion extended. New `scripts/support-material-qa.mjs`. Other formulas/URLs/SEO/inputs/defaults/units/links/CSS/sitemap/homepage unchanged; no broad generator run/API/DB/install/settings change.
- Pre-push QA PASS: all **13 suites**, Support **eight known/192 ordinary/35 invalid-range cases**,82-page integrity/reachability,42 Print contracts. Baseline all82 public HTML/eight infrastructure/runtime assets match starting source;12 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Local Chrome QA PASS: **78 combinations across13 distinct pages/six actual widths**,42 finite defaults,six existing changed-input/restore controls,targetCopy/Reset/12 ordinary invalid cases plus text/unsafe arithmetic/focus/menu/390pxlarge finite1,320,000g. Widths **1440/1280/1024/900/768/390**;zero captured JS/console/resource errors,overflow/clipping/header overlap. Required representative screenshots inspected.
- Actual local A4 Chrome PDF one page, four current inputs/units,132g with100g/20g/12g/32% breakdown,canonical/limitation note; controls/nav/footer hidden. Text and rendered units/layout checked; superscript text extraction artifact only. Physical printer/native interactive dialog untested.
- Protected existing homepage extra closing div and Tools “Twenty-one tools” wording preserved/disclosed. Homepage badges/footerlinks/order/styles,CSS,sitemap/robots/llms unchanged. No flawless-all-markup claim.
- Latest implemented cluster Filament Recycling & Extrusion(Aug24), latest growth upgrade Required Printer Count(Sep7), previous technical fix Wall Thickness(Nov3), latest expansion discovery Aug26NO-GO. Candidates Support13/one/5.15 **DO NOW correctness**,LineWidth557/15/14.63 **OBSERVE**,PrintTime197/zero/34.50 **HOLD intent gap**. Expansion considered/not entered because PriorityA wins;0 broad/mid/deep,newcluster0,not a claimed40-family NO-GO study. No prior family renamed.
- Implementation **`cd3e469df24b5c87334ebd0d41b29a122b116db1`**, `Fix support material compound allowance breakdown`, pushed successfully; local/cached/actual remote matched. [Pages run42731823886](https://github.com/canghun13/makerprinttools/actions/runs/42731823886) completed successfully for that exact SHA. All82 public HTML/eight infrastructure/runtime assets match committed source after line-ending/outer-whitespace normalization; target runtime `site.js?v=20261110`. Current HTTP/canonical/GA4/noindex/12 Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Public QA PASS: **78/78 six-width combinations across13 distinct pages,42/42 finite defaults,six existing changed-input/restore controls**, zero captured JS/console/resource errors, overflow/clipping/header overlap. Target default27g/20.75%, changed132g with100g/20g/12g/32% breakdown, zero/single/max-rate controls,12 ordinary invalid cases plus text/unsafe arithmetic, Copy/Reset/focus/menu and390px1,320,000g finite result PASS. Public A4 PDF one page with four current values/units/title/result/breakdown/canonical/note; text/rendering and target desktop/mobile inspected. Physical printer/native interactive dialog untested.
- Final numeric review avoids intermediate base×percent overflow when a final total is still finite; separate1e308 finite-result fixture passes. All13 suites and full local78-case browser matrix reran against the final implementation before push. No product change after public QA.
- Final closeout is the documentation-only research/handover commit immediately after implementation, titled `Record support material deployment and weekly review`; resolve with `git log -1`, verify local/cached/actual remote and exact-SHA Pages outcome. Homepage/badges/CSS/sitemap/robots/llms unchanged; owned QA browsers/servers closed. Next: observe corrected/recent tools and matched GSC cohorts; keep stable Coverage and organic/referral separate from direct/QA. Repeat `node scripts/support-material-qa.mjs`; other suites remain in `scripts/`.

## Previous operational state — 2026-11-03

- Current phase: weekly operations, **FIX — technical defect corrected**, Wall Thickness decimal ceiling and invalid-record guards. Public2.1mm/.3mm/min2 returned8walls instead of7;target-only exact decimal ratio now returns7,while genuinely above-boundary values still return8. Defaultfour unchanged;error Copy/Print guards,Reset,singular wording and print canonical/limitation note added only for this calculator.
- Start local/cached/actual remote main **`ceeb7de4b65fb9d65e2215c34e0b11fb94d1f85c`**. Origin verified,clean tree,actual remote queried before fetch,ahead/behind0/0,safe pull already up to date. Full handover/relevant latest research/exclusion history read;all user work preserved.
- Recounted **82 public/indexable source pages /42calculators /8Workbenches /19Guides /11References /82canonical/sitemap URLs**;article counts exclude hubs. Actual indexed total unknown. New pages/tools/clusters **0/0/0**.
- All five current reports accessible,exact supplied files only,no folder search. GSC **Aug1–Oct31**,Coverage **Aug5–Oct23**,GA4 **Oct6–Nov2**. Coverage data-through unchanged from previous attachment despite Nov3 filename. Supplementary page/query CSVs lack verified platform/period. Raw reports unchanged/not committed;report query instructions treated only as data. See [weekly research](research/weekly-growth-review-2026-11-03.md).
- GSC recent7 **328impressions/three clicks/0.9146%CTR/14.5299weighted position** (Oct25–31) vs **332/three/0.9036%/22.2663** (Oct18–24):impressions−1.20%,clicksflat,position7.7364better. Whole **2,890/21/0.7266%**,92continuous days;199visible queries/517impressions/zero query clicks;68page rows/2,990page impressions/21clicks. Shifted three-month window and unmatched page/query snapshots are not causal growth evidence.
- Coverage12discovered-not-indexed stable sinceSep22 throughOct23;crawled-not-indexed/total indexed unknown. All12current HTTP/Googlebot-UA probes PASS,not authenticated crawler proof. GA4 **20active/18new/7.05sec mean engagement/80events**,Google organicfirst-user10/sessions10,Findlyoneuser/session engagementunverified. Prior28-daywindow overlaps22days;not weekly organic loss. Public QA may affect future direct/pageviews.
- Scope:wall-only decimal ceiling/safe result/error actions/Reset/print note in shared runtime;only target HTML/generator cache version **20261103**. New `scripts/wall-thickness-qa.mjs`;Layer/Flow/ModelScale generator-version assertions extended. No other formula,SEO/link/content/CSS/sitemap/homepage change,no broad generator run/API/DB/install/settings change.
- Pre-push QA PASS:all **12suites**,Wall **14known/1,818decimal-grid/28invalid-range**,82-page integrity/reachability,42Printcontracts. Public baseline all82HTML/eightinfrastructure/runtimeassets match starting source;12CoverageUA/HTTPS/robots/sitemap checks PASS. Local **72six-width combinations across12distinctpages/42finite defaults/six existing interaction controls**,target boundaries/errors/Reset/Copy/focus/menu/390pxlarge finite result PASS,zero captured JS/console/resource errors or overflow/clipping/header overlap. Widths1440/1280/1024/900/768/390. Required representative screenshots inspected.
- Actual local A4 Chrome PDF one page,current2.1mm/.3mm/min2→7walls,resultbreakdown/canonical/limitation note;controls/nav/footerhidden. Text and Poppler rendering inspected. Physical printer/native interactive dialog untested.
- Protected existing homepage extra closingdiv and old Tools “Twenty-one tools” wording retained/disclosed. Homepage/badges/footerlinks/order/styles,CSS,sitemap/robots/llms unchanged against start. No flawless-all-markup claim.
- Latest cluster Filament Recycling & Extrusion(Aug24),latest growth upgrade Required Printer Count(Sep7),prior technical fix Model Scale(Oct28),latest expansion discovery Aug26NO-GO. Candidates WallThickness30/zero/31.83 **DO NOW correctness**,LineWidth521/13/16.77 **OBSERVE**,PrintTime189/zero/38.84 **HOLD intent gap**. Expansion considered/not entered because PriorityAwins;0broad/mid/deep,newcluster0,not a claimed40-familyNO-GOstudy. No prior family renamed/reopened.
- Implementation **`59c510937445d1b576a4bdb70e8aeba0838534a3`**, `Fix wall thickness decimal boundary and record guards`, pushed successfully. Local/cached/actual remote matched. [Pages run41591716023](https://github.com/canghun13/makerprinttools/actions/runs/41591716023) completed successfully for that exact SHA. All82 public HTML pages/eight infrastructure/runtime assets match committed source after line-ending/outer-whitespace normalization; target runtime is `site.js?v=20261103`. HTTP/canonical/GA/noindex/12Coverage-UA/HTTPS/robots/sitemap checks PASS.
- Public QA PASS: **72/72 six-width combinations across12 distinct pages,42/42 finite defaults,six changed-input/restore controls**, zero captured JS/console/resource errors, overflow, clipping or header/H1 overlap. Target seven-wall decimal boundary, true above/below boundaries, singular case, nine ordinary invalid cases plus text/minimum21/unsafe count, Reset/Copy/focus/menu and actual390px five-million-wall finite result PASS. Public A4 Chrome PDF one page with current three inputs/units/result/breakdown/canonical/note; text/rendering and target desktop/mobile/error screenshots inspected. Physical printer/native interactive dialog untested.
- Final closeout: documentation-only handover/research commit immediately after implementation, titled `Record wall thickness deployment and November weekly review`; resolve its SHA with `git log -1`, compare local/cached/actual remote after push and inspect exact-SHA Pages outcome. No product changes after public QA. Homepage/badges/CSS/sitemap/robots/llms unchanged; owned QA browser/server instances closed. Next: observe corrected/recent tools and matched search cohorts; Coverage needs a truly newer data-through date. Repeat regression with `node scripts/wall-thickness-qa.mjs`; all other suites remain in `scripts/`.

## Previous operational state — 2026-10-28

- Current phase: weekly operations, **FIX — technical defect corrected**, Model Scale invalid-result Copy/Print guards and non-finite derived results. Public blank/zero required dimension showed an error while Copy/Print stayed enabled; extreme finite inputs also produced infinity. Target-only fix clears output and blocks invalid records; optional blank/zero weight remains valid, default150% unchanged. Reset and print URL/note added only for this calculator.
- Start local/cached/actual remote main **`09f3b0b8235f647e11afdcb18f1ba8d2cc4c58cc`**; verified origin, clean tree, actual remote before fetch, ahead/behind0/0, safe pull already up to date. Full handover and relevant research/exclusion history reviewed; all user work preserved.
- Inventory recounted: **82 public/indexable source pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonical/sitemap URLs**, excluding Guide/Reference hubs. Actual indexed total unknown. New pages/tools/clusters **0/0/0**.
- All five current attachments accessible. GSC **Jul26–Oct25**, Coverage **Aug5–Oct23**, GA4 **Sep30–Oct27**; supplementary query/page CSVs lack verified platform/period. Exact files only; no folder search/old raw report/private analytics committed. Report query text, including instruction-like wording, was treated as data, not instructions. See [weekly research](research/weekly-growth-review-2026-10-28.md).
- Recent GSC **330 impressions/four clicks/1.2121% CTR/20.0915 weighted position** (Oct19–25) vs **329/three/0.9119%/19.9830** (Oct12–18): impressions **+0.30%**, clicks+1, position essentially flat. Whole chart **2,775/21/0.7568%**, 92 continuous days; **213 visible queries/553 impressions/zero query clicks**, **68 page rows/2,880 page impressions/21 clicks**. Prior export startsJul21, currentJul26: rolling-window changes, not cumulative growth or matched weekly page changes. No page/query join.
- Coverage **12 discovered-not-indexed**, stable sinceSep22 throughOct23; all12 current HTTP/Googlebot-UA/canonical/noindex/GA probes passed. Indexed/crawled-not-indexed unknown; epoch crawl dates are placeholders. GA4 **24 active/20 new/230 events**, first-user Google organic **12**, organic sessions **14**, Findly attribution one user/session with engagement unverified. Prior28-day snapshot overlaps23days; not weekly organic movement. Live QA can affect future direct/pageviews.
- Scope: Model-Scale-only arithmetic range checks, action guards, Reset and print URL/note in shared JS; only its HTML/generator runtime version **20261028**. New `scripts/model-scale-qa.mjs`; existing Layer Count/Flow generator-version assertions updated. No other formula, URL/SEO/content/link/CSS/sitemap or homepage edit; no broad generator run/API/DB/install/settings change.
- Pre-push QA PASS: all **11 suites**, Model Scale **eight known/100 normal/29 invalid-range cases**, 82-page integrity/reachability,42 Print contracts, local **66 six-width combinations/42 finite defaults/six interaction controls** plus target Copy/Reset/focus/menu/errors/optional weight/large finite checks. Widths **1440/1280/1024/900/768/390**; zero captured JS/console/first-party resource errors. Actual A4 Chrome PDF one page, three current input values/units,200%/800%/400g result breakdown,canonical/note; text and rendered page inspected. Physical printer/native interactive dialog untested.
- Existing protected findings retained: homepage extra closing `div`, Tools old “Twenty-one tools” wording. User-managed badges/links/order/styles,homepage and CSS unchanged against start. No flawless-all-markup claim.
- Latest cluster remains Filament Recycling & Extrusion(Aug24), latest growth upgrade Required Printer Count(Sep7), latest prior technical fix Scale to Fit(Oct23), latest expansion discovery Aug26 NO-GO. Candidates: Model Scale **286/three/28.14 — FIX**, Line Width **490/14/18.45 — OBSERVE**, Required Printer Count **366/one/8.26 — OBSERVE** (impressions/clicks/position). Expansion considered but not entered: PriorityA wins;0 new discovery families, not a claimed expansion NO-GO study. No previous family renamed/reopened.
- Implementation **`75a9626fba694fb1e9c2a88a2cd4faed6102b041`**, `Fix model scale result validation and print guards`, pushed successfully; local/cached/actual remote matched. [Pages run40647806358](https://github.com/canghun13/makerprinttools/actions/runs/40647806358) completed successfully for that exact SHA. Public target/runtime HTTP200 and public JS equals committed source after line-ending normalization.
- Public QA PASS: **66/66 combinations across11 distinct pages/six verified widths,42/42 finite defaults,six interaction/restore controls**, zero captured JS/console/first-party resource errors or overflow/clipping/header overlap. Target default150%, changed200%/800%/400g,Copy/Reset/focus/menu, seven ordinary invalid cases plus text/unsafe arithmetic, optional blank/zero weight and actual390px large finite150,000% result PASS. Public A4 PDF one page, three live values/units,title/result/breakdown/canonical/note; text/rendering inspected. Required local representative screenshots and public target desktop/error/mobile/A4 inspected. Physical printer/native interactive dialog untested.
- Final closeout commit: this documentation-only handover/research update; resolve with `git log -1`, compare local/cached/actual remote after push and inspect exact-SHA Pages outcome. No product change after public QA. Homepage/badges/CSS/sitemap/robots/llms unchanged; temporary QA servers/browser instances closed. Repeat new regression with `node scripts/model-scale-qa.mjs`; other ten suites remain under `scripts/`. Next: observe corrected/recent calculators and the flat search signal using matched periods; no automatic repeat rewrite or indexing change.

## Previous operational state — 2026-10-23

- Current phase: weekly operations, **FIX — technical defect corrected**, Scale to Fit Build Volume zero/blank-dimension validation and non-finite result protection. Public all-zero model dimensions produced infinity/NaN with Copy/Print enabled; now rejected, stale output cleared and actions disabled. Clearance zero remains valid; target Reset added.
- Source-of-truth start: local/cached/actual remote main `09f4935b23665ddde253b0a2c312836c6946b699`; clean, ahead/behind 0/0, safe pull already up to date. All existing user work preserved.
- Inventory unchanged: **82 public/indexable source pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonical/sitemap URLs**, excluding Guide/Reference hubs. Actual indexed total unknown; no new page/tool/cluster.
- Five exact supplied reports accessible after the delayed Performance supplement arrived: GSC **Jul 21–Oct 20**, Coverage **Aug 5–Oct 16**, GA4 **Sep 25–Oct 22**, supplementary page/query CSVs with unverified platform/period. Initial missing-Performance item is resolved from the newly supplied ZIP, not an old raw export. See [weekly research](research/weekly-growth-review-2026-10-23.md).
- GSC latest **336 impressions/four clicks/1.1905% CTR/22.1071 weighted position** (Oct 14–20) vs **268/zero/0%/13.3642** (Oct 7–13): impressions **+25.37%**, clicks +4, position **8.7430 worse**, a mixed small-sample signal. Entire chart **2,592/18/0.6944%**, 92 continuous days; **209 visible queries/549 impressions/zero query clicks**, **68 page rows/2,698 page impressions/18 clicks**. Property totals, page totals and visible-query totals are not interchangeable; no week-by-page/query join. The 68 performance rows do not change the 82-page inventory. Data ends Oct 20, before Oct 23 Scale to Fit deployment; no impact claim.
- Coverage **12 discovered-not-indexed** stable since Sep 22 through Oct 16; 12 exported URLs all passed current HTTP/canonical/noindex/GA probes. Total indexed/crawled-not-indexed unknown; epoch dates are placeholders. GA4 **23 active / 19 new / 228 events**, Google organic first-user **11** and sessions **15**. Prior overlapping 28-day snapshot 22/17/10/14; not disjoint weekly growth. Findly referral one user/session has no verified engagement breakdown. Live QA can affect direct/pageview reports.
- Scope: this calculator's positive dimensions/explicit blanks/finite arithmetic, Reset, invalid action guards and print URL/note; target-only HTML/Phase 5 generator runtime cache version `20261023`; new deterministic regression test. Other formulas, public content/SEO/links, CSS/sitemap unchanged. No broad generator run.
- Pre-push QA PASS: all **ten suites**, Scale to Fit **six known / 108 normal / 61 invalid-range cases**, 82-page integrity/reachability, 42 Print contracts; local **66 six-width combinations / 42 finite defaults / six interaction controls** plus target Copy/Reset/focus/menu/invalid checks. Widths **1440/1280/1024/900/768/390**; zero captured browser JS/console/resource errors after permitted-network rerun. A4 Chrome PDF one page, live seven inputs/result/units/URL/note; rendered page visually inspected. Physical printer/native interactive dialog untested.
- Known issues preserved: protected homepage extra closing `div`, old Tools utility “Twenty-one tools.” User-managed badges/links/order/styles, homepage and CSS unchanged. No API/DB/install/environment setting change or raw analytics/local absolute paths committed.
- Latest cluster Filament Recycling & Extrusion (Aug 24), latest growth upgrade Required Printer Count (Sep 7), latest expansion discovery Aug 26 NO-GO. Expansion considered but not entered because Priority A wins: zero discovery families, not an expansion NO-GO research claim. Current GSC: Scale to Fit **14/zero/35.43**, Model Scale **222/two/27.98 — HOLD / next focused review**, Line Width **454/12/19.02 — OBSERVE**. Page figures are cumulative impressions/clicks/position, not matched weekly cohorts. Delayed data does not add a second product change to the completed fix.
- Implementation **`880767e88f5bad00aedb82baf50cd343246741de`**, `Fix scale-to-fit validation and non-finite results`, pushed successfully; local/cached/actual remote matched. [Pages run 39882861225](https://github.com/canghun13/makerprinttools/actions/runs/39882861225) completed successfully for that exact SHA. Public target/runtime HTTP 200 and public JS equals committed source after line-ending normalization.
- Public QA PASS: **66/66 six-width combinations, 42/42 finite defaults, six interaction/restore controls**, target Copy/Reset/focus/mobile menu and 20 invalid-input cases. Zero captured JS/console/first-party resource errors. Additional actual 390px million-mm normal result and all-three-zero invalid result passed without overflow; stale output cleared, Copy/Print disabled. Required representative screenshots visually inspected. Public A4 Chrome PDF one page, all seven current inputs/units, 200% result/breakdown, canonical/note; text/rendering inspected. Physical printer/native interactive dialog untested.
- Original implementation closeout **`b8624b1512d4fee9c3ab97fb3bbbcff2f342bab8`**; [Pages run 39883189995](https://github.com/canghun13/makerprinttools/actions/runs/39883189995) succeeded. This delayed-Performance follow-up updates research/handover only. Clean start local/cached/actual remote all `b8624b1`, actual remote queried before fetch, 0/0, safe pull already up to date; all user work preserved. JS/Python calculations independently agree, property/country/device totals reconcile. No product change after full public QA, no raw report committed. Supplement commit is this documentation-only update: resolve with `git log -1` and compare local/cached/actual remote after push. Next: observe the mixed recent search signal and corrected/recent tools; reconsider Model Scale only with a narrow verified gap. Performance analysis is no longer pending.
- Repeat the new regression with `node scripts/scale-to-fit-qa.mjs`. Other current suites: `qa`, `content-qa`, `calculator-qa`, `layer-count-qa`, `volumetric-flow-qa`, `production-planning-qa`, `motion-mechanics-qa`, `filament-recycling-qa`, `print-qa` under `scripts/` with `.mjs` extension. No package installation needed.

## Previous operational state — 2026-10-15

- Weekly decision: **FIX — technical defect corrected**, Volumetric Flow zero/blank-height validation and non-finite output guard. Public zero/blank layer height produced `0 mm³/s` and `∞ mm/s` with Copy/Print enabled; explicit validation now rejects this, clears output and blocks actions. Known limit `0` still means unknown.
- Start local/cached `8a2b00d6711b536fd4f7ce75147f3c75b44af66c`; actual remote `36bc09e8bf62ab89b160f1928ed141fe5b5f5005`. Clean, 0 ahead / 2 behind; safe fast-forward pull. Oct 9 Layer Count and all existing work preserved.
- Recounted **82 public/indexable source pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonicals/sitemap URLs**, excluding Guide/Reference hubs. No new page/tool/cluster; indexed total unavailable.
- All five exact current attachments accessible. GSC **Jul 21–Oct 12**, Coverage **Jul 24–Oct 9**, GA4 **Sep 17–Oct 14**. Supplementary query/page CSVs lack verified platform/date metadata. No folder search or raw analytics committed. See [weekly research](research/weekly-growth-review-2026-10-15.md).
- GSC recent **242 impressions / zero clicks / 13.7967 weighted position** (Oct 6–12) vs **208 / four / 19.5740** (Sep 29–Oct 5): impressions **+16.35%**, clicks −4, position 5.78 better; mixed small-sample signal. Whole export **2,201 / 14 / 0.6361% CTR**; 195 visible queries, 67 page rows. No weekly page/query join or causal uplift claim.
- Coverage **12 discovered-not-indexed**, stable since Sep 22 through Oct 9; crawled-not-indexed / total indexed unknown. All 12 URLs passed current Googlebot-UA/HTTP/canonical/noindex/GA probes; not authenticated crawler/indexing proof.
- GA4 **22 active / 17 new**, first-user Google organic **10 users**, organic **14 sessions**; prior overlapping window had 23 / nine / 14. Not disjoint weekly cohorts; direct/repeated tool views may include Oct 1/9 QA. This session's live QA can affect future reports.
- Scope: Flow-only validation, arithmetic range checks, Reset, action guards and print URL/note in shared runtime; Flow-only HTML/generator cache version `20261015`; new Flow regression suite and existing Layer Count generator-version assertion. Formula, defaults, SEO, links, CSS/sitemap/other public HTML unchanged.
- QA PASS: six known / 96 positive / 37 invalid Flow cases; all nine suites, 82-page integrity/reachability, 42 Print contracts, local **66 six-width combinations / 42 finite defaults / six existing interaction controls**, target Copy/Reset/focus/menu/error checks. Widths **1440/1280/1024/900/768/390**. Actual headless Chrome A4 PDF one page, current inputs/result/URL/note; Poppler rendering visually inspected. Physical printer/native interactive dialog untested.
- Protected existing homepage closing-tag warning and old Tools utility wording preserved. Homepage badges/links/order/styles unchanged, including KittyLaunch, LaunchBuff and BoostDomainRating. No API/DB/dependency/environment change.
- Latest cluster remains Filament Recycling & Extrusion (Aug 24), latest growth upgrade Required Printer Count (Sep 7), latest expansion discovery Aug 26 NO-GO. Expansion considered but not entered because Priority A wins: zero new discovery families, not an expansion research NO-GO claim. Model Scale HOLD (146/1/26.91), Line Width OBSERVE (382/10/20.49).
- Deployment complete: implementation `e6d5bad6a814588f75e7a37ab729984968ca9099` — `Fix volumetric flow validation and non-finite results`; successful push and exact actual remote SHA verified. [Pages run 38690798586](https://github.com/canghun13/makerprinttools/actions/runs/38690798586) succeeded. Public HTML/JS HTTP 200; public runtime matches committed source after line-ending normalization.
- Public QA PASS: **66/66 six-width combinations, 42/42 finite defaults, six changed-input/restore controls**, target known/changed/blank/zero/negative/text/large/unsafe cases, Copy/Reset/focus/mobile menu, zero captured console/page/resource errors. Actual public A4 Chrome PDF **one page**, current inputs/units/result/breakdown/URL/note intact; text and Poppler-rendered image checked. Physical printer/interactive dialog untested.
- Final closeout commit: this documentation-only update, resolve with `git log -1` and verify against actual remote. No product change after public QA; temporary QA browser instances and servers closed. Next: observe matched search cohorts; reconsider Model Scale only with narrow evidence; track Coverage/organic without QA attribution errors.

## Previous operational state — 2026-10-09

- Weekly decision: **FIX — technical defect corrected**, Layer Count decimal-boundary rounding. Public 0.8 mm height / 0.2 mm first layer / 0.2 mm regular layer returned five instead of four; integer decimal arithmetic fixes this without snapping truly higher inputs down.
- Start local/cached SHA `13c98f6871fcd099ba63f8f85612f029d0cdbca4`, actual remote `8a2b00d6711b536fd4f7ce75147f3c75b44af66c`; clean tree, 0 ahead / 6 behind, safe fast-forward to actual remote before work.
- Recounted inventory: **82 public/indexable source pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References / 82 canonicals / 82 sitemap URLs**, excluding Guide/Reference hubs. Actual indexed count unavailable.
- All five current-session reports accessible; GSC daily **Jul 21–Oct 6**, Coverage **Jul 24–Oct 4**, GA4 **Sep 11–Oct 8**. Supplementary keyword/page reports lack verified platform/period metadata. Exact files only; raw analytics not committed. See [weekly research](research/weekly-growth-review-2026-10-09.md).
- GSC latest **214 impressions / 3 clicks / 18.65 weighted position** (Sep 30–Oct 6) versus **191 / 3 / 13.87** (Sep 23–29): impressions **+12.04%**, clicks unchanged, weighted position worse by 4.78. Whole export **1,988 / 14 / 0.7042% CTR**; 190 visible queries, 67 page rows. Page/query totals are not substituted for property totals.
- Coverage **15 → 12 discovered-not-indexed on Sep 22**, stable through Oct 4; crawled-not-indexed and total indexed unavailable. Epoch crawl values are placeholders. GA4 **23 active users / 18 new**, first-user Google organic **9 users**, session Google organic **14**; prior 28-day ranges overlap, so no disjoint weekly organic comparison. Direct/QA views do not establish tool demand.
- Existing candidates: Layer Count DO NOW for reproduced correctness; Model Scale HOLD (118 impressions / one click / 28.85; no weekly page/query join); Line Width OBSERVE (329 / ten / 22.15 after recent improvement). Required Printer Count remains a control after Oct 1 fix. Expansion considered but not entered: Priority A wins, **0 new discovery families/cluster/pages**, not an expansion NO-GO research claim.
- Scope: Layer Count arithmetic, safe-count error, Reset, error Copy/Print guards, singular result and target-only print URL/note in shared runtime; target-only runtime cache version in HTML/generator; new Layer Count QA. No title/H1/canonical/GA4/content/link/CSS/sitemap or other public-page edit.
- Pre-push QA PASS: 13 known / 732 decimal-grid cases, all existing formula/static/reachability suites, **42 Print contracts**, **60 responsive browser combinations** across 1440/1280/1024/900/768/390 and **42 finite calculator defaults**, target Copy/Reset/focus/mobile/error checks. A4 CSS/current-record preview PASS, native print dialog/pagination not certified. Temporary ASCII QA copy accommodates the existing path-sensitive runner.
- Latest cluster stays Filament Recycling & Extrusion (Aug 24); latest growth upgrade stays Required Printer Count (Sep 7); latest expansion NO-GO stays Aug 26. Historical exclusion boundaries remain in force; no family was renamed/reopened.
- User-managed Homepage KittyLaunch, LaunchBuff, BoostDomainRating and all other directory badges/links/order/styles remain unchanged. Protected legacy homepage closing tag and old Tools utility wording are not repaired in this one-action scope.
- Deployment complete: implementation `b64c38cbc40d451b6d3c9cad440a4fc8d2c475c1`; push succeeded without timeout, actual remote SHA verified. [Pages run 37870161502](https://github.com/canghun13/makerprinttools/actions/runs/37870161502) succeeded for that exact SHA. Public HTML/JS 200; public runtime matches committed source.
- Public QA PASS: corrected four-layer boundary and genuine five-layer over-boundaries, default/single/large result, error/stale-result/action guards, Reset, Copy, keyboard focus, mobile menu; **60/60 six-width representative combinations and 42/42 calculator defaults**, no overflow or captured console/resource error. Public 390px and A4 CSS/current-record screenshots inspected; native print dialog/pagination remains unverified.
- All **12 Coverage URLs** passed Googlebot-UA 200/self-canonical/no-noindex checks; HTTP apex and HTTPS www end at HTTPS apex, robots allows `/`, sitemap 82. UA probes do not certify authenticated Googlebot crawling or actual indexing.
- Final closeout commit: this documentation-only update; resolve its SHA via `git log -1` and compare to actual remote. No product change after successful public QA. Next: observe matched search cohorts and Coverage, revisit Model Scale only with confirmed narrow evidence. This session's public QA may contaminate future direct/pageview reports.

## Previous operational state — 2026-10-01

- Current phase: weekly operations, **FIX — technical defect corrected**, targeted Required Printer Count cycle-allocation fix. Implementation and public deployment verification complete; see the closeout below.
- Current inventory: **82 public/indexable pages / 42 calculators / 8 Workbenches / 19 Guides / 11 References**, excluding the two Guide/Reference hubs. No new public page or cluster.
- Source-of-truth start: `a4d969d6692d4851b64dbd169f91176e35523660`; clean main; local/cached/actual remote equal; safe pull already up to date.
- Current-session reports were successfully read: GSC through **Sep 28**, Coverage through **Sep 21**, GA4 **Sep 3–30**. Originals became inaccessible on a later re-read; no folder search or report reconstruction was performed. See [weekly research](research/weekly-growth-review-2026-10-01.md) for sources/ranges/limitations.
- GSC actual recent/prior windows: **189 impressions / 2 clicks / 14.02 weighted position** (Sep 22–28) versus **99 / 0 / 17.21** (Sep 15–21), impressions **+90.9%**. Whole export **1,751 / 10 / 0.5711% CTR**. Visible query breadth **170**, not the full query universe; weekly page/query segmentation unavailable.
- Coverage: **15 discovered-not-indexed**, stable since Aug 18; crawled-not-indexed and total indexed unavailable. All 15 exported URLs passed current HTTP/Googlebot-UA/canonical/GA/noindex checks. Indexing delay alone does not justify SEO edits.
- GA4: **27 active users**; first-user google/organic **5 users**; session google/organic **9 sessions**. Direct/QA pageviews are not organic demand. No matched prior GA4 window.
- Reproduced production defect: nine good units / four parts per six-hour cycle / one nine-hour window was **two printers**, but only **three** can complete three cycles. Fixed by flooring cycles per printer before rounding the required fleet up. No-cycle windows clear output and block Copy/Print. Default remains four printers; spare cycle capacity and unusable time fragments are now separate.
- Quality gate: all existing automated suites, new 12 fixtures/250 allocation cases, 82-page indexability/link checks, 42 Print contracts, 90 responsive browser combinations across six widths, and five Production interaction controls PASS. Exact A4 print CSS/current-input record preview PASS; connected native print dialog could not be automated, so no native pagination PASS is claimed.
- Known protected finding: homepage's user-managed badge block is followed by one extra closing `div`; current browser layout normal, source preserved. Tools hub utility text still says “Twenty-one tools”; preserved in this single technical-fix scope. These prevent claiming a flawless full-site content/markup audit.
- Latest implemented cluster remains Filament Recycling & Extrusion (Aug 24); latest growth upgrade remains Required Printer Count (Sep 7). Latest expansion NO-GO remains Aug 26. This session did not enter discovery or reopen exclusions.
- Next priorities: observe corrected planner and Line Width with fresh segmented exports; consider Model Scale only when page/query evidence supports a small upgrade; touch protected homepage markup only with explicit user authorization.

### Deployment closeout — 2026-10-01

- Implementation commit: `879151d7ba35d7f026a7ce3e2468ba573060306d` — `Fix per-printer cycle allocation for deadlines`; pushed to `main`. GitHub Pages [run 36798771478](https://github.com/canghun13/makerprinttools/actions/runs/36798771478) completed successfully for that exact SHA.
- Public target HTML and `assets/js/production-planning.js?v=20261001` both returned HTTP 200 with the corrected implementation. Public browser passed the nine-unit/three-printer boundary, eight-unit/two-printer control, singular one-printer case, decimal boundary, infeasible/fractional/blank validation, Copy and Reset. No console error was captured.
- Public viewport dimensions were explicitly confirmed at **1440 / 1280 / 1024 / 900 / 768 / 390px**; no overflow or clipped control at any width, one GA4 loader and unchanged canonical. One-billion-unit valid result remains finite and fits at actual 390px. Local 90 responsive checks and A4 CSS/record preview remain documented above; native print pagination is not certified.
- User-managed homepage source and badge links/styles/order remain byte-for-byte unchanged against the starting commit. No new page, dependency, API, DB, environment setting, or analytics configuration.
- Oct 1 live QA can add direct/QA pageviews to future analytics. Do not attribute those to organic growth.
- This documentation-only closeout follows the implementation commit; resolve its final SHA with `git log -1`. Historical prior commit: `a4d969d6692d4851b64dbd169f91176e35523660`.

Historical sections below retain their original dated inventory and decisions; use this latest state and the deployment closeout for current counts.

## 1. 프로젝트 개요

- 프로젝트명: MakerPrintTools
- 도메인: https://makerprinttools.com
- 목적: 글로벌 개인 사용자, 메이커, 3D 프린팅 취미 사용자, 소규모 판매자/프린트팜을 위한 3D Printing Tools & Maker Workbench
- 핵심 방향: 단순 정보 블로그가 아니라 실제 숫자를 입력하고 결과를 얻는 계산기/도구 중심 사이트
- 언어: 영어
- 타겟: 글로벌
- 기술 스택: Static HTML + CSS + Vanilla JavaScript
- 호스팅: GitHub Pages
- DNS/CDN: Cloudflare
- DB/API: 원칙적으로 사용하지 않음
- 이미지 정책: 불필요한 스톡 이미지 사용 금지. 계산기/정보 전달은 CSS, 아이콘, 간단한 도식 위주
- 운영 목표: 최소 유지보수, 장기 검색 유입, AdSense 중심 수익화 + 향후 제휴 가능성 확보

---

## 2. 확정 인프라

### Domain
- makerprinttools.com
- HTTPS 정상 작동 확인 완료

### Google Analytics 4
Measurement ID:

`G-T6DZFFQJP3`

모든 색인 가능 공개 페이지의 `<head>`에 아래 코드를 정확히 삽입한다.

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-T6DZFFQJP3"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-T6DZFFQJP3');
</script>
```

중복 삽입 금지.

### Search Console
- 연결 여부는 초기 개발 완료 후 확인
- 검증용 파일 또는 메타태그가 제공되기 전까지 임의 생성 금지

---

## 3. 작업 연속성 규칙 — 매우 중요

이 프로젝트는 회사/집 등 여러 PC에서 이어서 작업해야 한다.

GitHub 저장소를 유일한 Source of Truth로 사용한다.

모든 작업 시작 시:

1. 현재 Git 상태 확인
2. 원격 최신 상태 pull
3. `handover.md` 전체 확인
4. 현재 단계 / 마지막 완료 작업 / 다음 우선순위 확인
5. 기존 작업을 임의로 되돌리거나 재작성하지 말 것

모든 작업 종료 시:

1. 자동 QA 실행
2. 브라우저 렌더링 샘플 확인
3. 변경사항 정리
4. `handover.md` 갱신
5. commit
6. push

새 PC나 새 Codex 세션에서도 `git pull` + `handover.md`만으로 즉시 이어갈 수 있어야 한다.

`handover.md`에는 항상 아래를 최신 상태로 유지한다.

- 현재 개발 단계
- 완료된 작업
- 다음 작업 우선순위
- 공개 페이지 수
- 계산기 수
- 가이드/레퍼런스 수
- 알려진 문제
- 보류된 아이디어
- QA 결과
- 최근 커밋
- 중요한 설계 결정
- 절대 변경 금지 규칙

---

## 4. 사이트 포지셔닝

단순한 "3D Printing Calculator" 사이트로 만들지 않는다.

포지션:

**3D Printing Tools & Maker Workbench**

핵심 사용자:

- FDM 3D printer 사용자
- Resin/SLA/MSLA 사용자
- 취미 메이커
- 프린트팜 운영자
- Etsy 등 소규모 3D 프린트 판매자
- 프로토타이핑 사용자
- 초보자부터 중급 사용자

주요 가치:

- 재료량 계산
- 비용 계산
- 출력 설정 계산
- 모델 크기/스케일 계산
- 레진 계산
- 판매/프린트팜 수익 계산
- 실용 reference와 guide

---

## 5. 경쟁 전략

메인 키워드 몇 개만 정면승부하지 않는다.

초기 SEO 구조:

- 대형 핵심 키워드: 장기 허브 역할
- 중간 경쟁 툴: 카테고리별 전문 페이지
- 롱테일 계산기: 초기 유입 핵심

중복/얇은 페이지 양산 금지.

예:
- `3D Printing Cost Calculator` 하나를 복제해 PLA/PETG/ABS별 얇은 페이지를 만드는 방식 금지
- 검색 의도, 입력값, 계산 로직, 결과 해석이 실제로 다를 때만 독립 페이지 생성

---

## 6. 초기 정보 구조

권장 기본 구조:

```text
/
├─ index.html
├─ tools/
│  ├─ index.html
│  ├─ filament/
│  ├─ cost/
│  ├─ print-settings/
│  ├─ resin/
│  ├─ geometry/
│  └─ business/
├─ guides/
├─ reference/
├─ about/
├─ contact/
├─ privacy/
├─ assets/
│  ├─ css/
│  ├─ js/
│  └─ icons/
├─ partials/
│  ├─ header.html
│  └─ footer.html
├─ robots.txt
├─ sitemap.xml
├─ llms.txt
├─ CNAME
└─ handover.md
```

실제 기존 저장소 구조가 있다면 먼저 분석하고 충돌 없이 조정한다.

---

## 7. 초기 핵심 툴 후보

### Filament
- Filament Length to Weight Calculator
- Filament Weight to Length Calculator
- Filament Spool Remaining Estimator
- Filament Cost Calculator
- Filament Needed Calculator
- Material Density Reference
- Multi-color / Purge Waste Estimator

### Print Cost
- 3D Print Cost Calculator
- Electricity Cost Calculator
- Machine Depreciation Calculator
- Failed Print Cost Calculator
- Batch Print Cost Calculator
- Selling Price Calculator
- Profit Margin Calculator
- Print Farm Break-even Calculator

### Print Settings
- Layer Count Calculator
- Layer Height Calculator
- Volumetric Flow Calculator
- Flow Rate Calculator
- Line Width Calculator
- Wall Thickness Calculator
- Nozzle / Layer Ratio Helper
- Extrusion Multiplier Helper

### Resin
- Resin Volume Calculator
- Resin Cost Calculator
- Resin Bottle Yield Calculator
- Hollow Model Resin Savings Calculator
- Resin Print Cost Calculator

### Geometry
- 3D Model Scale Calculator
- Percentage Resize Calculator
- Volume Scaling Calculator
- Weight After Scaling Calculator
- Shrinkage Compensation Calculator
- Tolerance / Clearance Helper

초기에는 전부 만들지 않는다.
1차는 사이트 기반 + 대표 핵심 툴 5~8개만 완성한다.

---

## 8. 디자인 원칙

기존 프로젝트의 디자인을 복사하지 않는다.

MakerPrintTools만의 독립적인 시각 체계를 만든다.

목표 인상:

- maker/workbench
- technical but friendly
- 개인 사용자도 부담 없이 사용 가능
- 전문적이지만 공학 사이트처럼 딱딱하지 않음

필수:

- 명확한 typography hierarchy
- 충분한 spacing
- 모바일 우선
- 계산기 입력/결과 영역이 한눈에 구분
- 버튼과 인터랙션 상태 명확
- 카드 남발 금지
- 과도한 둥근 모서리/템플릿형 SaaS 디자인 금지
- 첫 화면에서 사이트가 무엇을 하는지 즉시 이해되어야 함
- 헤더 로고/브랜드 영역이 반응형에서 깨지지 않도록 보호
- 1440 / 1280 / 1024 / 390px 주요 폭 확인

---

## 9. 공통 SEO 요구사항

모든 색인 가능 페이지:

- 고유 `<title>`
- 고유 meta description
- canonical
- robots meta
- viewport
- Open Graph 기본 메타
- 의미 있는 H1 1개
- 구조화된 heading hierarchy
- 내부 링크
- breadcrumb 필요 시 사용
- 날짜/업데이트 정보는 실제 관리 가능한 방식으로만 표시
- thin content 금지

필수 파일:

- robots.txt
- sitemap.xml
- llms.txt

사이트맵에는 색인 가능 canonical URL만 포함한다.

---

## 10. 계산기 품질 원칙

계산기는 단순 숫자 출력으로 끝내지 않는다.

가능하면:

- 입력값 설명
- 단위 선택
- 실시간 validation
- 결과 요약
- 계산 과정 또는 공식 설명
- 결과 해석
- 사용 예시
- 관련 툴 링크
- copy / print 기능이 유용한 경우 제공

잘못된 입력:
- 음수
- 0 불가 항목
- 비현실적 범위
- NaN / Infinity
처리 필수.

Metric / Imperial 단위는 해당 계산기에 필요할 경우 지원.

통화는 특정 국가에 고정하지 않고 사용자 입력 또는 일반 통화 기호 중립 설계 우선.

---

## 11. 초기 개발 1차 범위

1차 목표:

1. 저장소 현황 분석
2. 폴더 구조 정리
3. `handover.md` 저장
4. 공통 header/footer
5. 공통 CSS/JS
6. GA4 `G-T6DZFFQJP3` 삽입
7. favicon/기본 브랜드 요소
8. 홈페이지 완성
9. Tools 허브 완성
10. About
11. Privacy
12. Contact
13. 대표 핵심 계산기 5~8개
14. robots.txt
15. sitemap.xml
16. llms.txt
17. 기본 SEO/canonical
18. 모바일 반응형
19. 자동 QA
20. commit/push

대표 핵심 계산기 추천:

- 3D Print Cost Calculator
- Filament Length ↔ Weight Calculator
- Filament Spool Remaining Calculator
- Layer Count Calculator
- Volumetric Flow Calculator
- Model Scale Calculator
- Shrinkage Compensation Calculator
- Resin Cost Calculator

실제 구현 전 경쟁/검색 의도와 계산 로직을 검토하여 최대 8개로 조정 가능.

---

## 12. Mandatory Quality Gate Before Commit / Push

매 작업 완료 전 반드시 검사한다.

### 자동 검사
- broken internal links
- malformed HTML
- duplicate id
- JS syntax/runtime errors
- missing canonical
- sitemap/internal link mismatch
- accidental noindex
- GA 코드 중복 또는 누락
- calculator 기본 동작
- 모바일 overflow
- 화면에 `.html">`, 잘못된 href, 템플릿 문자열 등 깨진 마크업 노출 여부

### 시각 샘플
최소:

- Homepage
- Tools hub
- Filament 대표 계산기
- Cost 대표 계산기
- Print Settings 대표 계산기
- Resin 또는 Geometry 대표 계산기
- About/Privacy 중 1개

폭:
- 1440px
- 1280px
- 1024px
- 390px

계산기 샘플은 입력 구조가 서로 다른 페이지를 최소 5개 테스트한다.

---

## 13. 절대 금지

- 기존 HVAC / Plastics / Reliability 사이트 디자인 복사
- 의미 없는 대량 페이지 생성
- 실제 근거 없는 재료/프린터 데이터 생성
- 실시간 가격/제품 스펙을 하드코딩하여 유지보수 부담 생성
- API/DB 의존 구조 임의 도입
- GA 코드 임의 변경
- 도메인 변경
- handover 갱신 없이 commit/push
- QA 없이 commit/push
- 작업 시작 시 원격 최신 상태 확인 없이 대규모 수정
- 사용자가 직접 수정한 코드를 임의로 되돌리기

---

## 14. 현재 상태

- 도메인 구매: 완료
- GitHub Pages: 설정 완료
- Cloudflare DNS: 설정 완료
- HTTPS: 정상
- GA4: 발급 완료 (`G-T6DZFFQJP3`)
- 초기 개발: **Phase 7 — Comparison & Practical Content Cluster 완료 (2026-07-23)**
- 현재 공개 페이지 수: **57**
- 현재 계산기 수: **26**
- 가이드/레퍼런스 수: **24** (기존 Guide/Reference 12 + Comparison 6 + Practical 6, Guides/Reference hub 2개 별도)
- Search Console: 추후 연결 확인 필요

### 완료된 작업

- 독립적인 MakerPrintTools maker/workbench 디자인 시스템 및 반응형 공통 CSS
- 공통 브랜드 헤더, 모바일 메뉴, footer, SVG favicon
- 홈페이지, Tools 허브, About, Privacy, Contact
- 실제 계산 로직과 입력 검증을 갖춘 계산기 8개
  - 3D Print Cost Calculator
  - Filament Length ↔ Weight Calculator
  - Filament Spool Remaining Calculator
  - Layer Count Calculator
  - Volumetric Flow Calculator
  - Model Scale Calculator
  - Shrinkage Compensation Calculator
  - Resin Cost Calculator
- 모든 13개 공개 페이지에 고유 title, description, canonical, robots, OG, H1 적용
- 모든 13개 공개 페이지에 GA4 `G-T6DZFFQJP3` 1회 구성(측정 ID 문자열 2회: loader/config)
- `robots.txt`, 13 URL `sitemap.xml`, `llms.txt`
- 계산기 정적 페이지 생성 스크립트 및 자동 QA 스크립트
- Phase 2: 공개 HTTPS 기준 homepage, Tools hub, cost/resin calculator, About 반응형·overflow 점검
- Phase 2: Filament Cost, Electricity Cost, 3D Print Selling Price Calculator 추가
- Phase 2: Tools hub, sitemap, llms.txt를 11개 계산기 기준으로 동기화
- Design QA: Homepage, Tools hub, 대표 계산기 5개를 공개 HTTPS 렌더링 기준으로 점검하고 시각·사용성만 보강
- Phase 3: 중복 없는 핵심 계산기 10개 추가 및 Tools hub, sitemap, llms.txt를 21개 계산기 기준으로 동기화
  - Filament Needed Calculator, Multi-color Purge Waste Estimator
  - Failed Print Cost Calculator, Batch Print Cost Calculator, Machine Depreciation Calculator, Profit Margin Calculator
  - Line Width Calculator, Wall Thickness Calculator
  - Resin Bottle Yield Calculator, Hollow Model Resin Savings Calculator
- Phase 4: 재료 레퍼런스 8개(PLA, PETG, ABS, ASA, TPU, Nylon, Polycarbonate, Standard vs Tough Resin), 실용 가이드 4개(Layer Height, Volumetric Flow, Wall Thickness, 3D Print Cost), Guides/Reference hub 2개 추가
- Phase 5: Print Time, Infill Material, Support Material, Scale-to-Fit Build Volume, Break-even Units Calculator 추가
- Phase 7: 계산기는 추가하지 않고 비교형 콘텐츠 6개와 문제해결형 콘텐츠 6개를 Guides 허브에 통합
  - Comparison: PLA vs PETG, PETG vs ABS, ABS vs ASA, FDM vs Resin, 0.4 mm vs 0.6 mm nozzle, fine vs standard layer height
  - Practical: warping, stringing, infill strategy, pre-print filament estimation, selling-price planning, support planning
- 공통 헤더: 모든 공개 페이지의 기본 메뉴를 Tools / Guides / About / Contact로 정규화. Guides 하위에서는 기존 Tools와 같은 active state를 적용.
- Guides hub: 전역 디자인 변경 없이 Setup & Tuning / Material & Process Comparisons / Troubleshooting & Cost의 세 작업 흐름으로 재구성. 각 흐름은 featured guide 2개와 compact links로 구분.

### 중요한 설계 결정

- GitHub Pages 호환을 위해 빌드 없는 정적 HTML/CSS/Vanilla JS 유지
- API/DB 및 빠르게 노후화되는 프린터/가격 데이터 미사용
- 통화 기호를 강제하지 않고 사용자가 동일 통화 단위로 가격을 입력하는 중립 설계
- 계산기별 검색 의도와 입력 구조가 겹치지 않도록 8개 대표 툴만 공개
- calculator 페이지는 `scripts/generate-calculator-pages.mjs`를 Source of Truth로 재생성 가능
- Phase 3은 기존 도구의 단순 역산·재료명 복제를 제외하고, 인벤토리 계획·다색 폐기물·실패/배치 비용·감가상각·실제 마진·벽/선폭·레진 수율/중공 절감처럼 입력 구조와 의사결정이 다른 도구만 추가
- Guide는 계산기와 역할을 분리해 선택 기준·트레이드오프·검증 방법을 설명하고, 재료별 고정 온도나 특정 브랜드 수치를 일반값으로 제시하지 않음

### QA 결과 (2026-07-23)

- 자동 QA PASS: 13 HTML / 13 canonical / 13 sitemap URL
- broken internal links, 중복 ID, H1 수, accidental noindex, GA 누락·중복, sitemap 불일치 없음
- `git diff --check` PASS
- `site.js` 실제 JavaScript 파싱 및 초기화 PASS
- 8개 계산기 기본값 실제 로직 PASS
- 잘못된 입력 7개 샘플(음수, 0 불가, 역전된 tare, 100% 이상 등) 모두 거부 PASS
- CSS 반응형 breakpoint: 800px / 520px, 고정 폭 대신 유동 grid와 `minmax(0, ...)`, 390px 전용 단일 열 적용
- 시각 QA 제한: Codex in-app Browser가 `data:` 및 localhost URL을 보안 정책으로 차단하여 1440/1280/1024/390px 실제 스크린샷 검사는 이번 세션에서 수행 불가. 배포 직후 공개 HTTPS URL에서 동일 폭 수동 확인 필요.

### Phase 2 QA 결과 (2026-07-23)

- 자동 QA PASS: 16 HTML / 16 canonical / 16 sitemap URL
- 11개 계산기 기본값 실제 공통 JS 실행 PASS
- 공개 HTTPS 점검 PASS: 1440px Cost, 1280px Resin, 1024px Tools, 390px Homepage 및 About에서 가로 overflow 없음
- 공개 Cost 페이지: GA ID 문자열 2개(loader/config), H1 1개, canonical, 기본 결과 `9.58` 확인
- malformed HTML, duplicate id, internal link, accidental noindex, sitemap mismatch 없음

### Design QA 결과 (2026-07-23)

- 공개 HTTPS 렌더링 점검: Homepage, Tools hub, 3D Print Cost, Filament Length ↔ Weight, Volumetric Flow, Resin Cost, Selling Price, Model Scale 화면을 1440 / 1280 / 1024 / 390px 조합으로 확인
- 모든 점검 화면에서 가로 overflow 없음. 390px에서 메뉴, Tools hub, 계산기 입력·결과가 단일 열로 전환되고, 대표 계산기 5개에서 입력·결과 영역 폭이 뷰포트 안에 유지됨
- 유지: paper/grid, workbench 번호 체계, 기존 typography 및 여백 구조는 MakerPrintTools 정체성이 충분해 전면 재설계하지 않음
- 보강: 입력 패널의 노란 작업 보드 표식, 결과 패널의 연녹색 판독 영역, 48px 입력·버튼 터치 높이, Tools hub 카테고리 색상 레일
- 기능, SEO, 계산 로직, 공개 페이지 수와 계산기 수는 변경하지 않음

### Phase 3 QA 결과 (2026-07-23)

- 자동 QA PASS: 26 HTML / 26 canonical / 26 sitemap URL
- broken internal links, duplicate ID, H1 수, accidental noindex, GA 누락·중복, sitemap 불일치 없음
- `site.js` 및 `generate-calculator-pages.mjs` 구문 검사 PASS, `git diff --check` PASS
- `scripts/calculator-qa.mjs` PASS: 신규 10개 계산기의 기본값 결과와 음수 오류 입력 거부를 모두 확인. NaN / Infinity 결과 없음
- 로컬 정적 서버는 준비했으나 Codex in-app Browser가 `127.0.0.1`을 보안 정책으로 차단하여 이번 세션의 배포 전 브라우저 렌더링/상호작용 시각 QA는 불가. push 후 공개 HTTPS에서 1440 / 1280 / 1024 / 390px 확인 필요
- 공개 HTTPS QA PASS: Homepage(1440), Tools hub(1280/390), 신규 Filament(1440), Cost(1280), Print Settings(1024), Resin(1024), Geometry(390), 신규 Batch(390)에서 가로 overflow 없음
- 공개 HTTPS 상호작용 PASS: Batch, Filament Needed, Multi-color Purge Waste, Failed Print Cost, Machine Depreciation, Profit Margin, Line Width, Hollow Resin Savings의 기본값 결과·음수 입력 오류 메시지·결과 초기화를 실제 브라우저에서 확인

### Phase 4 QA 결과 (2026-07-23)

- 자동 QA PASS: 40 HTML / 40 canonical / 40 sitemap URL
- `scripts/content-qa.mjs`로 Homepage에서 모든 공개 페이지가 내부 링크를 통해 도달 가능한지 확인
- 신규 Guide/Reference 페이지는 재료 선택, 습기/수축/뒤틀림, 설정·비용 의사결정과 관련 계산기 연결을 포함
- 공개 HTTPS 시각 QA PASS: Homepage(1440), Tools hub/Reference hub(1280), PLA(1440), Nylon/Volumetric Flow Guide(1024), Wall Thickness Guide/3D Print Cost Guide/기존 Filament·Batch 계산기(390)에서 가로 overflow 없음

### Phase 5 QA 결과 (2026-07-23)

- 자동 QA PASS: 45 HTML / 45 canonical / 45 sitemap URL, GA·robots·H1·링크·중복 ID·sitemap 불일치 없음
- Content QA PASS: 45개 공개 페이지가 Homepage에서 내부 링크로 도달 가능
- 신규 계산기 5개는 기존 21개와 중복되지 않는 시간·내부/서포트 재료 계획·빌드 볼륨 적합성·손익분기 의사결정을 담당
- 1차 완성 판정: **가능**. HIGH 위험: 없음. MEDIUM 위험: Search Console 연결·제출 상태, Contact 이메일 수신 설정. LOW 위험: 실제 사용자 데이터에 따른 다음 계산기/가이드 우선순위 조정.
- 지금 당장 추가 작업: **아니오**. 다음 추천 단계: Search Console 연결 확인과 실제 검색/사용자 피드백 기반 개선.

### Phase 6 콘텐츠 깊이 감사 (2026-07-23)

- 감사 대상: 45개 공개 페이지. 분류 결과: 충분 40개 / 보강 필요 5개 / 심각하게 얇음 0개.
- 보강 필요 5개는 Homepage, Tools hub, Guides hub, Reference hub, Contact처럼 탐색·안내 목적이 강한 페이지이며, 계산기나 장문 Guide처럼 분량을 늘릴 대상이 아님. 역할과 내부 링크는 충분히 명확해 이번 작업에서 인위적 확장하지 않음.
- 26개 계산기는 입력 설명, 공식/원리, 결과 해석, 사용 예시, 관련 도구 또는 Guide 링크를 보유. 12개 Guide/Reference는 계산기 실행 화면을 복제하지 않고 선택 기준·트레이드오프·주의사항을 분리함.
- 반복 문구는 공통 안전 고지와 계산기 공통 UI를 제외하면 과도하지 않음. title/H1/search intent 불일치, 중복 canonical, 고아 페이지, 심각한 thin-content 위험 없음.
- 실제 콘텐츠 보강: 0개. 판단 근거: 현재 구조에서 문장을 늘리면 템플릿 반복과 사용자 가치 저하 위험이 더 큼.
- AdSense 관점: 실용 도구·설명·내부 탐색 구조는 1차 수준에 도달. 남은 위험은 콘텐츠 길이가 아니라 Search Console 연결과 실제 유입 데이터 부재.

### Phase 7 QA 결과 (2026-07-23)

- 정적 QA PASS: 57 HTML / 57 canonical / 57 sitemap URL. 내부 링크, duplicate ID, H1, robots, GA, sitemap 일치 확인 완료.
- Content QA PASS: 57개 공개 페이지 모두 Homepage → Guides hub 등의 내부 링크로 도달 가능. orphan page 없음.
- 비교·실용 콘텐츠는 Material Reference의 재료 이해, Calculator의 수치 실행과 역할을 분리했다. 브랜드별 최신 사양·가격·제품 추천은 포함하지 않았다.
- 공개 HTTPS 반응형 QA PASS: Homepage(1440), Tools·Guides hub(1280), PLA vs PETG·Reduce Warping(1440), FDM vs Resin·Estimate Filament·PLA Reference(1024), Nozzle comparison·Price guide·Filament Needed·Batch Cost calculator(390)에서 H1 1개, canonical, GA loader와 가로 overflow 없음을 확인했다.
- 신규 콘텐츠 12개는 모두 Guides hub에서 연결되며, 기존 Material Reference·Calculator로 이어진다. 신규 콘텐츠끼리의 검색 의도 중복, orphan page, 기존 Reference의 단순 복제는 없음.

### 1차 콘텐츠 확장 최종 판정

- 최종 공개 페이지: **57**. Calculator: **26**. 기존 Guide/Reference: **12**. Phase 7 Comparison: **6**. Phase 7 Practical: **6**.
- 전체 thin-content 상태: 기존 Depth Audit 기준 심각하게 얇음 0개. 신규 페이지도 비교/문제 해결의 독립적인 선택·판단 흐름을 보유.
- 3D Printing 사이트 1차 완성 판정: **가능**. 지금 당장 추가 콘텐츠 작업: **아니오**.
- HIGH 위험: 없음. MEDIUM 위험: Search Console 연결·sitemap 제출 및 실제 색인/검색 의도 데이터 부재. LOW 위험: Contact 수신 설정, 실제 사용자의 질문을 반영한 후속 링크·문구 미세 조정.
- 운영 대기 전 외부 설정: Search Console에서 canonical domain과 sitemap 제출 상태를 확인하고, Contact 이메일 수신을 확인한다. GSC 데이터가 쌓이기 전에는 신규 페이지 대량 확장을 추천하지 않는다.

### Header navigation QA (2026-07-23)

- 57개 공개 페이지의 공통 헤더에 Tools / Guides / About / Contact 순서와 /guides/ 링크를 확인했다.
- 자동 QA PASS: 57 HTML / canonical / sitemap, 내부 링크·GA·H1·robots 영향 없음. Content QA로 홈페이지 기준 57개 페이지 도달성 유지.
- 공개 HTTPS QA PASS: Homepage(1440), Tools(1280), Guides hub(1024), 비교 페이지(390)에서 네 링크 순서·active state·가로 overflow를 확인했다. 390px에서는 Menu를 열어 Guides 링크가 표시되고 overflow 없이 동작함을 확인했다.

### Guides hub information-design QA (2026-07-23)

- 기존 title, canonical, GA, H1과 모든 Guide / Comparison / Practical 목적지 링크를 유지한 상태로 허브의 시각적 위계만 개선.
- 자동 QA PASS: 57 HTML / canonical / sitemap, 내부 링크·GA·H1·robots·homepage 도달성 유지.
- 공개 HTTPS QA PASS: Guides hub에서 1440 / 1280 / 1024px는 featured 2열·compact 3열, 390px는 한 열로 자연스럽게 전환. 16개 기존 Guide / Comparison / Practical 목적지 링크, header/footer, H1 유지 및 가로 overflow 없음.

### 알려진 문제

- Contact 이메일 `hello@makerprinttools.com`의 실제 수신 설정은 저장소 밖에서 확인 필요
- Search Console 연결 상태 미확인

### 보류된 아이디어

- Print Farm Break-even, Extrusion Multiplier, Tolerance / Clearance Helper 등 후속 후보

---

## 15. 다음 작업

**Post-launch 우선순위**

1. Search Console 연결 및 sitemap 제출 상태 확인(검증 파일/태그는 제공된 값만 사용)
2. 실제 GSC·사용자 피드백을 기준으로 CTR, 색인, 내부링크 개선 후보를 선정
3. 데이터가 충분히 쌓이기 전에는 신규 콘텐츠 대량 확장 대신 성과 관찰

### 최근 커밋

- `2650796` — Improve Guides hub information hierarchy
- `19cc053` — Add Guides to shared navigation
- `6223848` — Add comparison and practical content cluster
- `d471118` — Record content depth audit
- `3638cd1` — Update index.html (사용자 Contact 수정, 보존)
- 다음 커밋: Guides hub information-design QA 기록


## 2026-07-29
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://kittylaunch.com, https://sellwithboost.com/에 등록 (내가 직접함)

## 2026-07-30
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://twelve.tools/, https://findly.tools/에 등록 (내가 직접함)

## 2026-08-01 — Print Farm Production Planning

- 시작 commit: `07ee7bd`.
- 신규 클러스터: **Print Farm Production Planning**. 기존 Calculator의 비용·시간·감가상각·실패 입력을 farm-level capacity, queue, utilization, downtime, throughput, deadline 판단으로 연결한다.
- 신규 페이지 9개: `/tools/production/` 허브, Capacity / Required Printer Count / Queue Completion / Utilization / Downtime Impact / Batch Throughput 계산기 6개, `How to Schedule a Small 3D Print Farm` Guide, `Print Farm Capacity, Availability, Utilization and Throughput Reference`.
- 정확 중복: 없음. 대체 계산기 사용 없음.
- 공식 QA PASS: Capacity 448 / 403.2 / 322.56 printer-hours; Required Printers 180 required hours, 57.6 per printer, 4 printers; Queue 68.85 hours/day, 3.486 operating days (240 ÷ 68.85, 반올림); Utilization 720 gross hours, 66.667%; Downtime 6000 / 900 / 5100 hours, 180 cycles, 360 units; Throughput 57.6 effective hours/day, 7.2 cycles, 28.8 attempted, 27.36 good units/day.
- 입력 QA PASS: empty, zero, negative, NaN, Infinity, over-100% ratio, decimal values, large values, and zero-denominator cases clear the previous result and show an error.
- 기존 계산기 회귀 PASS: Print Cost, Filament, Print Settings, Geometry, Resin, Business/Pricing에서 기본값·입력 변경·오류 입력·reload reset·console error 없음 확인.
- 정적 QA PASS: 66 HTML / 66 canonical / 66 sitemap URL; broken link, orphan, duplicate ID, H1, robots, GA4, and sitemap checks pass. `production-planning.js` and all generator scripts parse cleanly.
- 통합: Homepage, Tools hub (Production Planning category), Guides hub, Reference hub, Batch Cost / Break-even / Depreciation / Print Time / Failed Print Cost related links, sitemap.xml, llms.txt 갱신.
- 사용자 관리 배지: Homepage footer 아래 KittyLaunch 및 디렉토리 배지·링크 마크업을 변경하지 않음.
- 브라우저 QA: in-app Browser는 local `127.0.0.1` 정적 서버를 security error page로 차단했다. 배포 후 public HTTPS에서 신규 9페이지 × 5 viewport 및 핵심 페이지를 재검사한다.
- 공개 페이지 수: **66**. 계산기 수: **32**. Guide/Reference/Comparison/Practical 콘텐츠: **26** (신규 Guide/Reference 포함, hubs 별도).
- 남은 위험: HIGH 없음. MEDIUM: Search Console 제출/색인과 Contact 수신 설정은 저장소 외 확인 필요. LOW: 실제 farm 운영 데이터로 availability, utilization, yield 가정을 재보정.

## 2026-08-01 Production planner validation deployment

- Blank productive-hours validation fix (`fb8eb0f`) deployed and publicly reverified: PASS. Final public pages: 66; calculators: 32; user-managed footer badges unchanged.

## 2026-08-01 Tools hub Workbench index deployment

- Implementation commit `a2f5941`: Tools hub Workbench index improvement deployed.
- Categories 01–06 and scroll/hash active state: PASS.
- Responsive layout: three columns at 800px and below; two columns at 520px and below.
- Public Tools QA at 1440 / 1280 / 1024 / 768 / 390: PASS; no horizontal overflow, header overlap, or console errors.
- Homepage, Guides hub, Reference hub, 3D Print Cost Calculator, and Printer Utilization Calculator representative regression checks: PASS.
- User-managed footer badges unchanged.


## 2026-08-06
- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://launchbuff.com/ https://boostdomainrating.com/ 에 등록 (내가 직접함)

## 2026-08-08 — 3D Printer Motion Mechanics deployment

- 시작 commit: `9ad2eb9`. 구현 commit: `93fb42f` (`Add 3D printer motion mechanics tools`). 마감 commit: 이 handover 기록 commit (`Record motion mechanics deployment QA`).
- 선정 클러스터: **3D Printer Motion Mechanics**. 기존 7개 Workbench 범주와 URL·title·H1·본문 검색 의도를 대조해 `steps/mm`, `lead screw`, `microstep`, `rotation_distance`, `timing belt`, `pulse rate` 중복이 없음을 확인했다.
- 후보 조사: UPS runtime은 배터리 모델·노화·방전곡선 의존성이 크고 일반 UPS 도구 경쟁이 강해 제외했다. Dry-box/desiccant는 누설·주변 습도·포화 상태로 정확한 건조 시간 계산이 어려워 제외했다. Enclosure ventilation은 안전 영향과 HVAC 변수 때문에 단순 도구화 위험이 높아 제외했다. Resin wash/vat 후보는 제품·재료별 편차가 크고 독립 도구 검색 의도가 약해 제외했다.
- 선택 근거: steps/mm 핵심 검색은 경쟁이 있지만 belt, lead screw, measured correction, open timing-belt sizing, pulse-rate/RPM 의도가 분산돼 있으며, 모두 사용자가 입력할 수 있는 기계값으로 결정론적 계산이 가능하다. 공식 근거는 Marlin M92/configuration, Klipper rotation_distance, Gates Timing Belt Theory, TI microstepping documentation을 사용했다.
- 신규 공개 페이지 8개: `/tools/motion/` hub, Belt Steps per mm, Lead Screw Steps per mm, Axis Steps Calibration, Timing Belt Length, Step Pulse Rate 계산기 5개, `/guides/3d-printer-motion-settings/`, `/reference/stepper-motion-reference/`.
- 공식: belt steps/mm = `(360 / angle) × microsteps × ratio / (pitch × teeth)`; lead-screw lead = `pitch × starts`; lead-screw steps/mm = `(360 / angle) × microsteps × ratio / lead`; corrected steps/mm = `current × commanded / measured`; corrected rotation distance = `current × measured / commanded`; open-belt length = `2C + π(D1 + D2)/2 + (D2 - D1)²/(4C)`; pulse rate = `steps/mm × speed`; RPM = `pulse rate × 60 / (full steps/rev × microsteps)`.
- 대표값 QA PASS: belt 80 steps/mm·rotation_distance 40 mm; lead screw 400 steps/mm·lead 8 mm; measured correction 80.402 steps/mm·39.8 mm rotation distance; timing belt 440 mm·220 teeth·200 mm adjusted center; pulse rate 16,000 steps/s·300 RPM·62.5 µs.
- 입력 QA PASS: 각 필드별 blank, invalid text, zero, negative, `NaN`, `Infinity`, 범위 초과, 큰 유한값. 오류 시 이전 결과와 detail을 지우며 `NaN`/`Infinity`를 출력하지 않는다. 입력 변경·Calculate·Reset wiring도 PASS.
- 정적 QA PASS: 74 HTML / 74 canonical / 74 sitemap URL, 홈페이지 내부 링크 도달성 74/74, broken local link·duplicate ID·H1·robots·GA4·내부 `.html` URL·sitemap 불일치 없음. OneDrive 비 ASCII 경로와 유효한 외부 Marlin `.html` URL을 오탐하는 기존 minified QA 대신 동일 검사를 경로 안전 runner로 재확인했다.
- 로컬 브라우저 QA PASS: 신규 8페이지 × 1440 / 1280 / 1024 / 768 / 390 = 40개 조합, representative existing pages 14개 조합, 신규 5개 계산기 상호작용, 기존 Print Cost / Model Scale / Printer Utilization 상호작용. 가로 overflow·control clipping·header/H1 overlap·console error 없음.
- 공개 배포 QA PASS: 신규 8 URL과 `site.css`, `site.js`, `motion-mechanics.js` 모두 HTTP 200. title/H1/canonical, sitemap 8 URL, 신규 40개 반응형 조합, 신규 계산기 5개 default/change/blank/reset, 기존 대표 페이지와 계산기 회귀, Tools `#motion` 직접 접근 및 07 active state 모두 PASS. Console error 0건.
- 최종 공개 페이지: **74**. 최종 계산기: **37**. Tools Workbench index는 **01–07**.
- 사용자 관리 영역: Homepage `index.html`은 변경하지 않았다. KittyLaunch, LaunchBuff, BoostDomainRating 및 기존 디렉토리 배지·링크가 공개 페이지에서 그대로 존재함을 확인했다.
- 위험: **HIGH 없음**. **MEDIUM**: Search Console 제출·색인 상태와 실제 기계에서의 travel/pulse-rate 검증은 저장소 밖 확인이 필요하다. **LOW**: open-belt 식은 표준 pitch-line 근사이며 실제 tension allowance·pulley geometry·구매 가능한 whole-tooth belt는 제작 전에 확인해야 한다.
- 지금 당장 추가 작업 필요 여부: **아니오**. 실제 검색·사용 데이터 또는 하드웨어 재현 문제가 생기기 전에는 이 클러스터 추가 확장을 권장하지 않는다.

## 2026-08-08 — Second search cluster research: NO-GO

- 시작 commit: `fcff5c5`. 이번 사이클 1차 신규 cluster는 이미 배포된 **3D Printer Motion Mechanics**이며, 두 번째 cluster 후보만 재조사했다.
- 최신 inventory: 공개 HTML **74**, calculator **37**, Workbench category 01–07. 기존 intent는 print cost/business, filament/material use, print settings, geometry/scaling, resin, print-farm production planning, motion mechanics 및 관련 Guide/Reference를 포함한다.
- 월간 검색량 숫자는 추정하지 않았다. 실제 SERP의 query 변형, calculator/tool 결과, 공식 기능, maker/forum 반복 질문을 근거로 Demand / Tool intent / Competition / Distinctness / Cluster depth / Calculation quality / Maintenance HARD GATE를 비교했다.

### 후보 판정

- **Bed mesh / first-layer measurement — REJECT.** Bed variance, mesh interpretation, screw turns, probe repeatability, Z-offset 질문은 반복된다. 그러나 Klipper가 bed leveling, bed mesh, probe calibration, screw adjustment와 mesh analysis를 공식 제공하고, OctoPrint Bed Visualizer·Meshvisualizer·전용 Bed Mesh Analyzer가 paste/visualization/statistics/screw correction을 이미 제공한다. Demand와 Tool intent는 통과하지만 Competition gap gate를 실패했다. 근거: https://www.klipper3d.org/Bed_Level.html, https://www.klipper3d.org/Bed_Mesh.html, https://plugins.octoprint.org/plugins/bedlevelvisualizer/, https://www.gamebob.dev/en/utilities/categories/3d-printing/bed-mesh-analyzer/
- **3D printed fit / clearance / fasteners — REJECT.** Press fit, sliding clearance, undersized holes, heat-set insert pilot holes의 반복 수요는 확인했다. 동시에 tolerance/fit/hole calculator가 다수 존재하며, 실제 보정은 printer, orientation, material, temperature, flow와 test coupon에 종속된다. 기존 Shrinkage Compensation/Geometry와도 일부 겹쳐 Competition, Distinctness, Calculation quality gates를 실패했다. 근거: https://grandpacad.com/en/tools/tolerance-fit-calculator, https://www.rmproductionsllc.com/tools/tolerance-calculator/, https://tools.creative3dp.com/tools/hole-tolerance-calculator/
- **Extrusion and filament-profile calibration — REJECT.** Flow ratio, pressure advance, retraction, E-steps 질문은 반복되지만 OrcaSlicer가 calibration workflow를 직접 제공하고 무료 calculators도 포화 상태다. 기존 Volumetric Flow, Line Width, Wall Thickness, Motion settings와 의미상 겹쳐 Competition과 Distinctness gates를 실패했다. 근거: https://github.com/SoftFever/OrcaSlicer/wiki/Calibration, https://printpal.io/tools/flow-rate-calculator, https://geoff.greer.fm/3d/estep/
- **Thermal / PSU / heater / wiring planning — REJECT.** PSU sizing, bed heat-up, current, fuse, wire gauge 질문은 반복되고 여러 도구로 나눌 수 있다. 그러나 enclosure loss, heater coupling, duty cycle, conductor insulation/bundling, connector rating, mains/DC protection을 단순 입력으로 안전하게 결정할 수 없고 동일 PSU/heated-bed calculators도 존재한다. Safety와 Calculation quality gate를 실패했다.
- **Filament dry-box environment — HOLD.** Storage humidity와 desiccant 질문은 강하지만 air-only dew-point/absolute-humidity 계산은 filament 내부 수분, box leakage, opening frequency, desiccant isotherm과 mass-transfer rate를 설명하지 못한다. Drying time을 정확한 결과처럼 제시할 수 없어 Calculation quality gate를 실패했다. Prusa도 dry box는 moist filament를 건조하지 않고 흡수를 늦추는 장치라고 구분한다. 근거: https://help.prusa3d.com/article/prusa-uss-drybox_1014382, https://help.prusa3d.com/article/first-setup-and-filament-loading-uss-drybox_1074142
- **Object photogrammetry / 3D scanning planning — HOLD.** GSD, field of view, turntable photo count 질문은 존재하지만 강한 공식 GSD/FOV tools가 있고 object capture의 overlap·photo count는 표면 texture, reflections, lens, focus와 software에 크게 좌우된다. 3D printing 핵심 intent와의 거리가 있고 자연스러운 독립 tools 4개를 확실히 구성하지 못해 Competition, Distinctness, Cluster depth gates를 통과하지 못했다. 근거: https://support.pix4d.com/hc/en-us/articles/202560249, https://www.photomodeler.com/pm-support/field-of-view-calculator/
- **3D printed gears / maker gearing — REJECT.** Spur dimensions, center distance, ratio, compound trains, rack travel은 결정론적으로 계산 가능하고 maker 질문도 반복된다. 그러나 전문 calculator hubs와 무료 STL/DXF gear generators가 이미 핵심 및 long-tail을 강하게 점유한다. Competition gap gate를 실패했다. 근거: https://evolventdesign.com/pages/calculators, https://geardxf.com/, https://meta-matic.com/en/calc/gear-center-distance/

### 종료 판정

- **SECOND CLUSTER: NO-GO — 이번 사이클 확장 종료.** 수요가 있는 후보는 있었지만 HARD GATE A–G를 모두 통과한 후보는 없었다. 특히 경쟁 빈틈, 기존 영역과의 비중복, 사용자가 제공할 수 있는 입력만으로의 결정론적 정확성 중 하나 이상이 각 후보에서 실패했다.
- 제품 파일, HTML/CSS/JS, sitemap, llms.txt, Tools index, Homepage 및 사용자 관리 footer/directory badge 영역은 변경하지 않았다. 공개 페이지 **74**, calculator **37**을 유지한다.
- 이번 판단은 영구 기각이 아니다. Search Console 또는 실제 사용자 문의에서 하나의 문제군에 반복 query가 쌓이고 현재 도구가 해결하지 못하는 명확한 gap이 확인될 때만 HOLD 후보를 재검토한다.
- 구현 commit: 없음. 최종 commit: 이 handover-only NO-GO 기록 commit (`Record second cluster no-go research`).

## 2026-08-10 — Highest-impact audit: Selling Price validation

- 시작 commit: `838cb837cdc8a1b6c681cca02b8262b9062892fd`. 시작 시 local `main`, `origin/main`, remote HEAD가 일치했고 working tree는 clean이었다.
- 최신 inventory 재계산: 공개 HTML **74**, calculator **37**, Workbench category **01–07**. Guides, Reference, Production Planning, Motion Mechanics, sitemap, robots, llms, canonical, metadata, GA4, 내부 링크, 공통 JS/CSS를 재감사했다. Repository에 GSC/GA4 export 또는 query/landing-page 데이터는 없었으며 Search Console 연결 상태도 확인되지 않았다.
- 주요 후보 판정:
  - **DO NOW — 3D Print Selling Price Calculator validation.** Production에서 fee 60% + margin 40%가 `∞`와 `NaN`, 합계 110%가 음수 가격을 출력했고 blank fee가 이전 성공 결과를 유지했다. 실제 사용자 계산 신뢰를 훼손하며 최소 수정으로 재현·검증 가능했다.
  - **HOLD — 기존 검색 노출 페이지 보강.** 실제 GSC/GA4 신호가 없어 rewrite 근거가 부족하다.
  - **HOLD — structured data 추가.** 현재 74페이지의 title/H1/canonical/indexability가 정상이고 calculator-specific rich-result 효과 근거가 약하다.
  - **REJECT — 신규 cluster.** 기존 페이지의 명확한 correctness 버그보다 기대효과가 낮고, 2026-08-08 second-cluster NO-GO를 뒤집을 새 증거가 없다.
- 선택 작업: Selling Price Calculator에서 네 필드의 blank를 거부하고, marketplace fee + target margin 합계가 100% 이상이면 계산을 중단해 이전 결과를 `—`로 지우도록 수정했다.
- 변경 파일: `assets/js/site.js`, `scripts/calculator-qa.mjs`, `scripts/qa.mjs`. Homepage와 사용자 관리 KittyLaunch / LaunchBuff / BoostDomainRating / 기타 directory badge 영역은 변경하지 않았다.
- QA infrastructure: 유효한 외부 Marlin `M092.html` URL을 malformed internal link로 오탐하던 `scripts/qa.mjs`를 내부 `.html` URL만 검사하도록 수정했다. 제품 링크를 테스트에 맞춰 변경하지 않았다.
- 정적 QA PASS: 74 HTML / 74 canonical / 74 sitemap URL, homepage 도달성 74/74, broken internal link·orphan·duplicate ID·H1·robots·GA4·sitemap mismatch 없음. 공통/Production/Motion JS syntax와 각 calculator QA PASS.
- Calculator QA PASS: default `22.22`, changed inputs `35.71`, zero rates `14`, negative·blank·combined 100%·100% 초과 거부, combined 99.99%와 큰 유한값은 finite 결과, reload reset `22.22`. 오류 시 이전 결과와 detail을 지우며 `NaN`/`Infinity`/`∞`를 출력하지 않는다.
- 로컬 브라우저 QA PASS: 변경 페이지 1440 / 1280 / 1024 / 768 / 390에서 horizontal overflow·form/result clipping·header/H1 overlap 없음, CSS 로드 및 console error 0건.
- Production baseline QA: Homepage, Tools, Guides, Reference, Printer Utilization, Belt Steps/mm에서 canonical·GA4·H1·overflow·기본 결과 정상. Selling Price의 결합 비율/blank 오류를 Production에서 재현한 뒤 수정했다.
- 구현 commit: `27bdb1298f8a82995643318a7e6fba3e5b82349e` (`Fix selling price validation boundaries`).
- 최종 공개 페이지: **74**. 최종 calculator: **37**. 신규 페이지/cluster 없음.
- 배포 상태: handover 기록 시점에는 push 및 변경 URL Production 재검증 전. 원격 반영 후 별도 closeout 기록을 추가한다.

## 2026-08-10 — Selling Price validation deployment closeout

- 구현 commit `27bdb1298f8a82995643318a7e6fba3e5b82349e`와 감사 기록 commit `dfda746db28e54d667c70587fa3d83f49252f215`를 `origin/main`에 push하고 local/remote HEAD 일치를 확인했다.
- 공개 `assets/js/site.js` HTTP 200 및 결합 비율/blank validation 코드 반영을 확인했다.
- Production Calculator QA PASS: default `22.22`; fee 60% + margin 40%와 blank fee는 결과 `—`, detail 초기화, 명확한 오류 메시지. `NaN`/`Infinity`/`∞`/음수 판매가격 없음.
- Production page QA PASS: title, H1 1개, canonical, GA4 loader/config, CSS, mobile menu, horizontal overflow, console error 0건. 1440 / 1280 / 1024 / 768 / 390에서 form/result clipping 없음; 390px 새 URL 진입에서 sticky header/H1 overlap 없음.
- 최종 공개 페이지 **74**, calculator **37**, 신규 페이지/cluster 없음. Homepage와 사용자 관리 directory badge 영역은 변경하지 않았다.
- 최종 commit: 이 Production closeout handover commit.

## 2026-08-13 — Calculator print-record audit and implementation

- Start commit: `ade2ceae2a9929d557e2deb68abf47cb4b6bacb6`. `main`, `origin/main`, and `refs/heads/main` matched before work; the working tree was clean and the fast-forward pull reported no remote changes.
- Print audit scope: **37 calculator pages**. Each uses the shared `site.js` Print control and the shared `site.css` print rules. The previous implementation printed native input controls, retained too much surrounding UI, and had only minimal layout/break handling. No calculator-specific print override was required.
- Common implementation: `site.js` now creates one screen-hidden calculation record inside each calculator result panel. It reads live input, select, checkbox, and radio values at initialization, reset, `beforeprint`, and Print-click time; the record includes the calculator title, optional lede, compact label/value input summary, existing result, and existing breakdown. The interactive screen form and JavaScript-off fallback remain intact.
- Print layout: A4 portrait `@page` rule; white background, dark text, no shadows, compact two-column input summary, and print-only hierarchy. Navigation, mobile controls, raw form controls, Calculate/Reset/Copy/Print buttons, header/footer, breadcrumbs, and secondary content are hidden only when the print record is ready. The result panel, input summary, rows, and result details use `break-inside` / `page-break-inside` avoidance so inputs and result remain together whenever their combined height fits.
- Static/automated print QA: `scripts/print-qa.mjs` checks all **37/37** calculator pages for the shared form/result/Print/runtime contract plus the common print CSS and JS contract. PASS. Browser structure QA on all **37/37** local calculator pages confirmed one ready print record, one summary row per printable input, a nonempty finite default result, Print control, and no horizontal overflow. PASS.
- Representative Chromium Print actions: 3D Print Cost, Selling Price, Model Scale, Resin Cost, Printer Utilization, Belt Steps/mm, and Filament Length ↔ Weight. The print action refreshed the live record; a changed 3D Print Cost filament value of `200` printed as `Filament used (g): 200` with recalculated result `11.49`. Select summaries retain selected visible unit/material text (for example `1.75 mm` and `PLA — 1.24`). No QA PDF artifact was added to the repository.
- Screen regression QA: Homepage, Tools hub, filament, cost, print-settings, resin, production, motion, and About at **1440 / 1280 / 1024 / 768 / 390 px** (45 checks). PASS: no horizontal overflow, brand overflow, header/H1 overlap, or calculator form/result collapse. A 390px visual check of the 3D Print Cost page passed.
- Full quality gate: `node --check assets/js/site.js`, `print-qa`, `calculator-qa`, `production-planning-qa`, `motion-mechanics-qa`, `qa`, and `content-qa` all PASS. Final static inventory remains **74 public HTML pages**, **74 canonical URLs**, **74 sitemap URLs**, and **37 calculators**. Internal links, orphan reachability, duplicate IDs, H1 count, robots, GA4 coverage/duplication, sitemap parity, calculator validation, and finite result checks PASS.
- User-managed homepage directory badge/link source, including KittyLaunch, LaunchBuff, BoostDomainRating, and existing badges, was not edited.
- Changed files: `assets/css/site.css`, `assets/js/site.js`, and `scripts/print-qa.mjs` only, plus this handover record. No API, database, screen-design rewrite, calculator logic rewrite, or user-managed badge change.
- Implementation commit: `b9cc9117b697ef80853bdb87f3c7b5f34cb67acc` (`Build shared calculator print records`).
- Final closeout commit: this handover update; verify local and remote `main` match after push.
- Current status: print records are complete for the existing 37-calculator surface. Next priority remains Search Console/sitemap indexing confirmation and user-feedback-driven improvements; do not expand the calculator cluster without evidence of a real gap.

## 2026-08-13 — Calculator print deployment verification

- GitHub Pages workflow `31678261012` (`pages build and deployment`) completed successfully for `62077c08c8dcf18300f961c30803d591257ab6fc`.
- Public production assets returned HTTP 200 and contain the deployed common implementation: `/assets/js/site.js` contains `function addPrintRecord(form)` and `/assets/css/site.css` contains the `print-record-ready` print rules. The deployed calculator HTML had `Last-Modified: Thu, 13 Aug 2026 07:34:14 GMT`.
- The in-app browser retained a previously cached production `site.js`, so its existing public tab continued to show the old page runtime after deploy. Local Chromium Print actions and all-calculator browser QA were completed against the exact committed static files; direct public asset verification confirms the new runtime and CSS are on production. No source, badge, calculator logic, or public-page inventory change was made after the implementation commit.

## 2026-08-13 — New workflow cluster research: NO-GO

- Start commit: `664bf50910561c34c23eca350c3a804e4f2cf3cf`. Local `main`, `origin/main`, and remote `refs/heads/main` matched after a clean fast-forward update. Current inventory remains **74 public HTML pages**, **37 calculators**, and Workbench categories **01–07**.
- Scope discipline: this search did not reopen bed mesh/first layer, fit/tolerance/clearance, fasteners, extrusion/flow/pressure advance/retraction, thermal/PSU/power, dry-box/desiccant, photogrammetry/3D scanning, printed gears, or any implemented Cost, Filament, Print Settings, Geometry, Resin, Production Planning, or Motion Mechanics variation. Search-volume numbers were not invented; decisions use observable queries, community questions, tool-shaped results, and actual competing products.
- **Printer maintenance operations — REJECT.** Demand and tool intent are real: users repeatedly ask for hour-based service schedules, logs, and reminders. It is a distinct workshop workflow, but the useful product is persistent and telemetry-driven rather than a set of four independent one-shot static tools. Printago, SimplyPrint, Extrudix, Gyroid, Spoolr, and 3D Print Log already track hours/jobs, recurring tasks, history, and reminders. Manufacturer-specific service intervals also weaken accuracy and raise ongoing data maintenance. Gates **A/B/D/I pass; C/E/F/G/H fail**. Evidence: https://docs.printago.io/docs/printing/maintenance-tracker, https://simplyprint.io/features/printer-maintenance, https://www.extrudix.com/, https://www.reddit.com/r/BambuLab/comments/14n0skp/hoursbased_maintenance_schedule/
- **Small-batch quality inspection and traceability — REJECT.** Industrial additive workflows clearly use first-article and dimensional reports, and FAI/Cp-Cpk/AQL/job-traveler tools can look like a four-tool cluster. However, free general-manufacturing tools already provide each high-value interaction, including FAI report generation, raw-data process capability, and standards-table sampling. The core dimensional/tolerance branch is also explicitly outside this cycle, while standards interpretation, sampling assumptions, and revision tracking create accuracy and maintenance burdens for a hobby/maker-focused static site. Gates **A/B/D/E/G pass; C/F/H/I fail**. Evidence: https://www.protolabs.com/inspection-reports/, https://www.rivcut.com/resources/fai-checklist-generator, https://spceasy.com/, https://tetrainspection.com/aql-calculator/
- **Post-processing and finishing planning — REJECT.** Sanding, filling, priming, painting, and cure-time questions recur and form a distinct post-print workflow. Tool intent is weaker than guide intent, an exact post-processing time calculator already exists, and a natural four-tool set collapses into user-estimated time/coverage/coat conversions. Shape, starting surface, technique, product coverage, ambient conditions, and desired finish dominate the result, so a deterministic static tool would overstate accuracy. Gates **A/D/G/I pass; B/C/E/F/H fail**. Evidence: https://3dprintcalcs.uk/cost-and-time/post-processing-time-calculator/, https://3dcentral.ca/art-3d-print-post-processing-sanding-painting-finishing/, https://www.reddit.com/r/3Dprinting/comments/u3d4ov/zero_experience_need_help_with_choosing_tools_and/
- **Packaging and shipping for printed products — REJECT.** Sellers do ask about box choice, quantity packing, dimensional weight, and packaging consumption, so demand, tool intent, distinctness, and nominal four-tool depth exist. The SERP is already crowded with polished free box finders, 3D packing, DIM-weight, and packaging-quantity tools serving the same seller job. Carrier divisors/rules change, damage protection is product-specific, exact multi-item packing is materially more complex than a simple calculator, and the workflow is generic e-commerce rather than a strong MakerPrintTools fit. Gates **A/B/D/E/G pass; C/F/H/I fail**. Evidence: https://packagingvista.com/box-size-calculator, https://packrift.com/pages/tools, https://whatboxsize.com/, https://boxvolume.com/en
- Broad-screened but not shortlisted: **printed-master mold/casting planning** has exact silicone-volume and STL-to-mold competitors (https://moldstudio3d.com/tools/silicone-mold-calculator/, https://splicestl.com/mold/) and its apparent tool depth is mostly repeated volume/mix-ratio arithmetic; **failed-print diagnostics** has strong demand but is crowded by deterministic and photo/AI tools (https://moosepunch.com/fixmyprint, https://www.dx3d.app/, https://printara3d.com/tools/) and would substantially reopen excluded first-layer/calibration/retraction topics.
- **NEW WORKFLOW CLUSTER: NO-GO — 강한 비중복 workflow 없음.** No candidate passed all HARD GATE A–I. The decision is based on concrete competition and implementation constraints, not lack of ideas. Revisit only when Search Console or repeated direct user requests identify one narrow workflow where existing free tools demonstrably fail and four independent, accurate, maintenance-light static tools can be defined.
- Product files, HTML/CSS/JS, sitemap, llms.txt, calculator logic, common Print runtime, and the user-managed homepage KittyLaunch/LaunchBuff/BoostDomainRating/other directory badge area were not changed. Public inventory remains **74 pages / 37 calculators**. This handover-only record is the sole repository change.

## 2026-08-20 — New workflow cluster research: NO-GO

- Start commit: `ce9ee3b2a7eb3d08a5a6d2da4caa85bd7a950440`. A clean working tree was fast-forwarded from `origin/main`; local `main`, `origin/main`, and remote `refs/heads/main` matched before research. Recounted inventory: **74 public HTML pages**, **37 calculators**, and Workbench categories **01–07**.
- Existing-workflow map: material/filament use; cost/pricing; slicer settings; scale/build geometry; resin use; print-farm capacity/queue/throughput; and printer motion mechanics. The excluded bed-mesh, fit/tolerance/fastener, extrusion calibration, thermal/power, dry-box, scanning, gear, maintenance, quality/traceability, finishing, packaging, mold/casting, and failed-print-diagnostic families were not reopened.

### New shortlist comparison

- **Local model-file preflight and repair — REJECT.** Demand and repeated tool intent are strong (`STL checker`, `manifold checker`, `STL repair`, `will this STL print`). A natural product would combine bounding-box/unit inspection, manifold/normal checks, wall/overhang checks, repair, and estimates; splitting those into four URLs would be artificial because they rely on one uploaded-model analysis report. Direct free, in-browser competitors already cover the full combined workflow: STLRepair reports mesh issue families and repair preview; 3Dash combines mesh health, walls, overhangs, orientation, repair, weight, cost, and time; iamRapid and 3DPrintMetric cover repair and preflight. This also reopens geometry/material/cost outputs that MakerPrintTools already provides as user-input tools. Gates **A/B/G/H/I pass; C/D/E/F fail**. Evidence: https://stlrepair.app/, https://3dash.in/tools/print-check, https://iamrapid.com/tools/repair-3d-file/, https://3dprintmetric.com/stl-checker/
- **Print orientation and support decision workflow — REJECT.** Community questions and search variations (`best STL orientation`, `support calculator`, `overhang analyzer`) confirm repeat demand. However, a credible recommendation must parse a model and score many orientations, then remains a slicer/process-dependent heuristic. iamRapid already does local STL overhang mapping, candidate orientation comparison, support-volume estimates, build height, and a recommended orientation; Print Doctor checks walls/overhangs against user printer limits; current slicers provide the final support/orientation validation. Independent URLs would collapse into one geometry engine, while part strength/surface-finish trade-offs cannot be safely reduced to a deterministic universal score. Gates **A/B/G/H/I pass; C/D/E/F fail**. Evidence: https://iamrapid.com/tools/support-estimator-overhang-analyzer/, https://3d-lithophane.com/print-doctor.php, https://www.reddit.com/r/3Dprinting/comments/1u9ct0f/whats_the_best_orientation_for_this_print/
- **Modular workshop-storage / Gridfinity planning — REJECT.** The drawer-layout workflow has very strong repeat use and clear queries (`Gridfinity layout planner`, `drawer organizer calculator`, `baseplate generator`); likely independent functions are layout, bin design, baseplate splitting, print list, and labels. The exact free workflow is already served by Gridfinity Layout Tool, GridfinityStudio, Binforge, MakerX, and several open-source planners, including layout, baseplate generation, bin design, printing estimates, exports, and local persistence. It also depends on a branded ecosystem and broader organizer CAD workflow rather than a distinct 3D-print decision gap. Gates **A/B/D/G/H pass; C/E/F/I fail**. Evidence: https://github.com/andymai/gridfinity-layout-tool, https://gridfinitystudio.com/, https://binforge.app/, https://makerxdesigns.com/utilities/gridfinity-planner.html
- **Multi-part print-project record / BOM workflow — REJECT.** A project-level part list, print checklist, and consolidated cost/time summary has recognizable demand (`3D printing project planner`, `print checklist`, `multi-part print cost`). The highest-value product is persistent: versioned parts, material inventory, settings history, task state, links, purchases, and repeat project templates. Tooolshed already provides maker project parts, cost, task, order, and template tracking; a dedicated 3D Printing Project Planner already aggregates multi-part weight, cost, time, and failure allowance. A static one-session output would overlap existing material/cost/production calculators and degrade into a generic form/checklist. Gates **A/D/G/H/I pass; B/C/E/F fail**. Evidence: https://tooolshed.com/, https://completecalculators.com/calculators/3d-printing/3d-printing-project-planner-calculator, https://www.etsy.com/listing/4416272218/3d-printing-project-planner-pdf-3-page

- **NEW WORKFLOW CLUSTER: NO-GO — 강한 신규 workflow 없음.** Every new family has observable demand, but none passes all HARD GATE A–I: either an exact complete free competitor already covers the workflow, a useful result requires one shared parser rather than four independent tools, or persistence/model-specific judgement is the real product. No candidate is strong enough to justify an eighth Workbench category.
- Product HTML/CSS/JS, calculators, sitemap, llms.txt, shared Print runtime, and the homepage/user-managed KittyLaunch, LaunchBuff, BoostDomainRating, and other directory badge area remain untouched. Public inventory remains **74 pages / 37 calculators**. This research record is the only intended change.

## 2026-08-20 — Line Width Calculator opportunity upgrade

- Start commit: `d5946c817f8708c67523eb4753abd5038f01ed17`. The clean repository was fast-forwarded to the remote source of truth; local `main`, `origin/main`, and remote `refs/heads/main` matched before implementation. Recounted inventory: **74 public HTML pages**, **37 calculators**, **74 canonical URLs**, **74 sitemap URLs**, and Workbench categories **01–07**.
- Search/traffic evidence: no GSC, GA4, Bing, CSV, spreadsheet, or other analytics export exists in the repository or current session, so no new metrics were invented. The decision used the latest supplied reference signal—Line Width about **99 impressions / average position 30.6**—only as a candidate selector, then required a reproducible Production and SERP gap before editing.
- Candidate comparison: **Line Width — DO NOW** because the live page calculated a number but linked to unrelated Cost and Model Scale pages instead of the immediate wall and flow decisions exposed by current search intent. **Required Printer Count — HOLD** because its small reference sample already lands on a complete page with formula, interpretation, worked example, limitations, and workflow links. **Printer Utilization — HOLD** because roughly eight reference impressions are too small and no page defect was found. **Timing Belt Length — HOLD** because it is a recent discovery-stage page with complete method and limitations. **Print Time Estimator — HOLD** because content is comparatively thin but no current page/query export establishes that it should outrank Line Width work.
- SERP/intent comparison: current results commonly connect line/extrusion width to nozzle ratio, wall/perimeter planning, and volumetric flow. MakerPrintTools already owns the matching Wall Thickness and Volumetric Flow tools and guides, but the Line Width result did not lead users into them. Evidence: https://covertitall.com/converters/extrusion-width-calculator.html, https://superglobalcalculator.com/calculators/3d-printing/line-width/, https://www.gamebob.dev/en/utilities/categories/3d-printing/wall-perimeter-optimizer/, https://help.prusa3d.com/article/creating-profiles-for-different-nozzles_127540
- Selected upgrade: preserve the URL, title, H1, meta description, canonical, formula, defaults, and calculation logic. Clarify that line width is also called extrusion width; explain feature-specific slicer widths; make the result actionable through Wall Thickness and Volumetric Flow next steps; add a worked example, assumptions, adaptive-width/gap-fill limitation, and five directly related Tool/Guide links. Remove the unrelated Cost and Model Scale result links.
- Tool UX: add one `line-width`-scoped Reset control through the existing shared runtime. It is created only when `data-calculator="line-width"` is present and no reset control exists; other calculators receive no new DOM or behavior. Reset restores 0.4 mm / 112% / 3 walls and recalculates `0.448 mm`. The common Print record continues to exclude reset controls from its input summary.
- Functional QA PASS: default `0.448 mm`; changed 0.4 mm / 125% / four walls = `0.5 mm` and `2 mm`; Reset restores defaults; blank, invalid text, zero, and 201% clear the previous result and show validation; no `NaN`, `Infinity`, or stale result.
- Browser QA PASS: changed page at **1440 / 1280 / 1024 / 768 / 390** with no horizontal overflow, clipped controls/links, header/H1 overlap at page top, hidden Print record leakage, asset error, or console error. Keyboard focus on Reset is visible; the Wall Thickness link navigates to the intended calculator. A stale localhost-origin CSS cache was isolated by testing the exact committed files on a fresh local origin rather than changing product code.
- Regression QA PASS: Homepage, Tools hub, Guides hub, Reference hub, Line Width, 3D Print Cost, Printer Utilization, and Belt Steps/mm at 1440 and 390. Canonical, H1, CSS, default calculator results, mobile layout, and console state remain normal. Automated `node --check`, static QA, content reachability, calculator QA, six Production Planning calculators, five Motion calculators, and **37/37** shared Print contracts PASS.
- Production QA PASS: GitHub Pages workflow `32368848481` completed successfully for implementation commit `4df0bde50fc9c8412b78c390b853960b90097dee`. Public HTML and `site.js` return HTTP 200 and contain the new guidance, workflow links, and scoped Reset runtime. Public default/change/Reset behavior, title, H1, canonical, CSS, 1440/390 overflow and overlap, and console error state PASS. Canonical and URL are unchanged.
- Changed product files: `tools/print-settings/line-width-calculator/index.html` and `assets/js/site.js`. Implementation commit: `4df0bde50fc9c8412b78c390b853960b90097dee` (`Improve line width result guidance`). Final public inventory remains **74 pages / 37 calculators**.
- Homepage source and the user-managed KittyLaunch, LaunchBuff, BoostDomainRating, Sell With Boost, Twelve Tools, Findly, and other directory badge/link area were not edited, moved, reordered, restyled, or refactored. Final commit: this handover closeout commit. Immediate next work: **observe** updated GSC query/page data before changing another existing page.

## 2026-08-24 — Filament Recycling & Extrusion workflow cluster: GO / implementation

- Start commit: `b29eb878433e4c2be5e788d88a51dd84f0c8725e`. The working tree was clean, `origin` matched `https://github.com/canghun13/makerprinttools.git`, `main` was fast-forwarded, and local HEAD matched remote `main` before research.
- Starting inventory, recounted from source: **74 public HTML pages**, **37 calculators**, **74 canonical URLs**, **74 sitemap URLs**, and Workbench **01–07**. Existing workflows were cost/pricing, filament use, print settings, geometry/scaling, resin, print-farm production, and motion mechanics.
- Exclusion discipline: the search did not reopen Print Farm, Motion Mechanics, bed mesh/first layer, fit/tolerance/clearance/fasteners, extrusion/flow/pressure-advance/retraction calibration, thermal/PSU/power, dry-box/desiccant, photogrammetry/scanning, gears, maintenance, quality/traceability/FAI/Cp-Cpk/AQL, finishing, packaging, mold/casting, failed-print diagnostics, STL preflight/repair/printability, orientation/support, Gridfinity, or multi-part project planning. Existing Cost, Filament consumption, Settings, Geometry, Resin, Production, and Motion variations were not counted as new families.

### Broad exploration — 37 genuinely new workflow/search families

- **PROMISING:** filament recycling/extrusion; post-slice G-code inspection and editing; printable labeling/identification; build-plate nesting and sequential-print arrangement; electronics enclosure/front-panel planning; image-to-lithophane/relief generation.
- **MAYBE:** 3MF metadata/project inspection; slicer-profile diff/portability; firmware configuration migration/linting; braille/tactile-accessibility fabrication; topographic/city-map generation; craft cutter/stamp/stencil generation; cable-routing component generation; hose/duct/vacuum adapter generation; printable measuring gauges; fabrication jigs/templates; print-monitoring camera geometry; print timelapse planning; printer workspace/operating-envelope planning; vibration/noise-isolation planning; spool rewinding/level-wind mechanics; filament-painting/color-layer scheduling; light-diffuser/lampshade design; vase/spiral/surface generators; workshop shadow-board/layout inserts; board-game insert/tray planning; foam/inlay layout; printable textile/chainmail panels; physical-data-to-3D visualization; educational/scientific model generation; tabletop base/terrain layout; architectural/site-model preparation; ceramic/paste extrusion planning; pellet-fed direct-extrusion planning; continuous-fiber/composite path planning; product-photo turntable/display-stand generation; assembly-instruction/part-identification generation.
- **DROP after fast screen:** families requiring a product/device database or version-sensitive firmware schemas; safety-critical structural/thermal results; generic photography/engineering tools with weak 3D-print intent; one-off parametric objects without four independent problems; and families that collapsed into excluded fit, geometry, project-record, or finishing workflows.
- Macro areas covered: file/output verification, fabrication preparation, material production, accessibility, reusable design generation, assembly/workshop aids, machine ownership/setup outside prior calibration, small-maker fabrication, visualization, education, and hybrid fabrication.

### Mid validation — 12 genuinely new families

1. **Filament recycling and extrusion — PROMISING / advanced to deep validation.** Repeated questions cover recycled/virgin ratios, puller speed, diameter consistency, yield, and winding. Manufacturer, education, research, and community sources describe a real shred → blend → extrude → measure → wind workflow. Existing search results are mostly equipment pages, ROI/waste calculators, or generic reel tools rather than one neutral 3D-printing calculation workbench.
2. **G-code post-slice verification/editing — REJECT.** Demand and repeat use are strong, but a recent free browser tool already combines 3D visualization, simulation, pause/filament-change injection, firmware notes, measurement, and export. Splitting the same parser into four pages would be artificial and editing executable machine instructions raises safety/firmware-maintenance risk. Evidence: https://github.com/little-did-I-know/Gcode, https://printpal.io/tools/gcode-viewer
3. **Printable labeling and identification — REJECT.** Text, QR, batch label, nameplate, and tag demand is strong, but FontStamp and ShapeLabel already bundle real-time 3D preview, raised/engraved modes, batch generation, QR tags, and STL export. Braille is a distinct rule set, but it does not create four additional independent tools. Evidence: https://fontstamp.com/, https://shapelabel.app/, https://www.7bindustries.com/docs/braille_label_generator/index.html
4. **Build-plate nesting and sequential arrangement — REJECT.** Repeated community complaints confirm demand, but PackMyPlate already parses 3MF/G-code, accounts for brim/support clearance, nests mixed parts, preserves paint, and produces color-swap plans; slicers also auto-arrange. A simpler static implementation would overlap existing Production and Geometry workflows. Evidence: https://www.packmyplate.com/, https://www.reddit.com/r/3Dprinting/comments/yp2sjr
5. **Electronics enclosure and front-panel planning — REJECT.** Strong maker fit, but the useful product is one integrated CAD generator, not four independent pages. PrintCasing and CaseMaker already provide dimensions, wall cutouts, PCB standoffs, lids, vents, text, preview, and STL/3MF export. Evidence: https://www.printcasing.com/, https://github.com/SlyWombat/CaseMaker
6. **Image-to-lithophane/relief — REJECT.** Clear tool intent and repeat projects, but multiple free local-browser tools already convert images to watertight STL with thickness, resolution, preview, and relief/lithophane modes. Independent depth collapses into one shared image-heightmap engine. Evidence: https://www.fileflip.org/tools/image-to-lithophane, https://flip3d.app/image-to-stl/
7. **Topographic/city-map generation — REJECT.** Demand is visible, but Make3DMap, TerrainMaker, and Map2Model already combine location search, live elevation, routes/labels, preview, and STL/3MF export. Global map/elevation data also makes API/data maintenance central. Evidence: https://make3dmap.com/create-map, https://terrainmaker.com/, https://www.map2model.de/
8. **Craft cutters/stamps/stencils — REJECT.** Cookiecad and Cookieform cover image tracing, cutter, stamp, stencil, combined outputs, live preview, and print-ready export. The apparent tool count is modes of one outline engine. Evidence: https://cookiecad.com/designer, https://www.cookieform.com/
9. **Cable-management component generation — REJECT.** Custom cable clips have repeat value, but natural extensions are mostly the same diameter/clearance extrusion with different mounting shapes and would reopen excluded fit/tolerance decisions. An exact free cable-clip STL generator already exists. Evidence: https://3dprintcalcs.net/tools/cable-clip-generator
10. **Printable gauges and fabrication jigs — HOLD.** Community use is real and radius/chamfer/drill templates are repeatedly printed, but a coherent four-tool cluster spans unrelated trades, while credible fixtures need workpiece geometry, bushings, clamping, and fit decisions. Existing dedicated gauge models and jig generators cover the strongest cases. Evidence: https://subsite.github.io/rad/, https://jiggenerator.com/
11. **Print monitoring and timelapse planning — REJECT.** Users revisit interval, frames, storage, and camera-angle questions, but the calculations are generic photography and collapse into one formula family; polished free timelapse calculators already cover all modes. Camera placement adds one FOV relation, not four 3D-print-specific tools. Evidence: https://starlighttools.org/studio/timelapse-calculator, https://www.reddit.com/r/3Dprinting/comments/jsrj40
12. **3MF/profile and filament-painting inspection — REJECT.** 3MF viewers/converters, HueForge, HueForge Helper, ColorStack, and free browser alternatives already provide the valuable file and color-layer workflow. Slicer-specific schemas and filament transmission data add ongoing maintenance. Evidence: https://flip3d.app/3mf-viewer/, https://hueforgehelper.com/, https://printpal.io/tools/hueforge-painter

### Deep validation — top five comparison

| Candidate | Demand / repeat / long-tail | Competition gap | Independent tools | Accuracy / static / maintenance | Overlap / fit | Decision |
|---|---|---|---|---|---|---|
| Filament Recycling & Extrusion | Repeated scrap-to-spool, blend, puller, diameter, yield, winder questions; every batch changes | Competitors are fragmented across equipment, ROI, generic extrusion, and reel calculators | **5**: blend, staged yield, extrusion rate, diameter QC, winder traverse | Deterministic mass balance, geometry, statistics, and kinematics; static; no DB/API | New material-production workflow with strong advanced-maker fit | **GO — A–J pass** |
| G-code post-slice audit/edit | Strong repeat use and many tool queries | One free browser tool covers the complete workflow | Natural value is one parser/editor; separate URLs are artificial | Firmware variation and executable-code safety weaken G/I | Distinct, strong fit | **REJECT — D/F/G/I fail** |
| Printable labels/identification | Strong project-by-project demand | FontStamp/ShapeLabel and other generators cover text, QR, batch, shapes, preview, STL | Text/batch/tag variants share one generator; Braille alone is distinct | Static feasible, but robust font mesh export is a shared CAD engine | Distinct, strong fit | **REJECT — D/F fail** |
| Build-plate arrangement | Strong repeated packing problem | PackMyPlate plus slicer auto-arrange cover the workflow | Nesting, sequential clearance, and plate split rely on the same geometry engine | Feasible only with materially more parsing/geometry complexity | Partial Production/Geometry overlap | **REJECT — D/E/F fail** |
| Electronics enclosures | Strong maker need and long-tail by cutout/lid/mount | Free integrated generators already cover the complete job | Four pages would split one enclosure CAD state | Accurate export needs one sophisticated parametric CAD engine | Distinct and excellent fit | **REJECT — D/F/H fail** |

### Final GO rationale and search opportunity

- **NEW WORKFLOW CLUSTER: GO — Filament Recycling & Extrusion.** It is the only candidate to pass HARD GATES A–J. Users return for each material batch and machine run because recipe, losses, line speed, samples, and spool dimensions change.
- Natural query families include `recycled filament blend calculator`, `virgin recycled plastic ratio for filament`, `filament recycling yield calculator`, `filament extruder output calculator`, `filament puller speed diameter`, `filament diameter tolerance checker`, `filament ovality calculator`, `filament winder traverse speed`, and `spooler pitch calculator`.
- Competition is real but dispersed. Waste/ROI tools estimate money; generic extrusion calculators do not document a 3D-print filament batch; reel calculators are not linked to diameter QC or extrusion; equipment manufacturers explain their own machines. MakerPrintTools can own the neutral workflow bundle without product profiles or price data.
- Core evidence: https://materialseducation.org/educators/matedu-modules/docs/2022/3D_Printing_Filament_Recycling_Reuse.pdf, https://arxiv.org/abs/2012.00191, https://4595257.fs1.hubspotusercontent-na1.net/hubfs/4595257/Filament%20Maker%20User%20Manual%2010-2023.pdf, https://www.amacoil.com/news-articles/traverse-selection-winding-system/, https://www.reddit.com/r/3Dprinting/comments/1plkicy/im_building_a_diy_filament_recyclerextruder/, https://www.reddit.com/r/3Dprinting/comments/1potynv/diy_filament_extrusion_at_home_first_real_tests/

### Implemented cluster

- New Workbench category: **08 / Filament recycling**.
- New public pages: **8**.
  - Hub: `/tools/recycling/`
  - Tool 1: `/tools/recycling/recycled-filament-blend-calculator/` — target usable mass + recycled polymer share + additive + measured loss → weighed recycled, virgin, additive, and total input.
  - Tool 2: `/tools/recycling/filament-recycling-yield-calculator/` — scrap mass + four sequential stage losses → stage masses, usable output, yield, full spools, and remainder.
  - Tool 3: `/tools/recycling/filament-extrusion-rate-calculator/` — cooled diameter + density + line speed + batch mass → area, volume/mass rate, run time, and length.
  - Tool 4: `/tools/recycling/filament-diameter-quality-checker/` — one- or paired-axis measurement lists + target/tolerance → equivalent diameter, mean, population standard deviation, range, pass rate, and ovality.
  - Tool 5: `/tools/recycling/filament-winder-traverse-calculator/` — filament/pitch/line speed/core/fill/width → empty/full RPM, guide speeds, turns, and pass times.
  - Guide: `/guides/filament-recycling-workflow/`
  - Reference: `/reference/filament-extrusion-reference/`
- The five tools answer different decisions and are not forward/reverse copies. Workflow: formulate → forecast yield → check line output → accept/reject diameter → synchronize winding.
- Each calculator includes realistic editable defaults, units, Calculate, Reset, result breakdown, interpretation, formula/method, worked example, assumptions, limitations, related tools, Copy, and the existing compact A4 Print Record.
- No temperature, blend ratio, tolerance, product specification, or material property is imposed as universal truth. Users enter documented or measured values. No API, database, account, or product catalog was introduced.
- Integration: Tools Workbench index 08, cluster-local links, sitemap, and `llms.txt`. All eight pages are reachable from Homepage → Tools → Recycling; orphan count remains zero. Existing URLs and titles were not changed.
- Common `site.js` is cache-busted only on the eight new pages with `?v=20260824`, preserving the existing runtime while ensuring Copy/Print initializes on a fresh deployment. No common runtime redesign was made.

### Local QA before implementation commit

- Functional QA PASS: five known-value defaults, changed inputs, actual Reset, field-by-field blank/invalid/zero/negative/percentage-boundary checks, excessive and large valid finite values, optional/mismatched paired diameter readings, core/fill contradiction, and pitch/width contradiction. Errors clear prior result/detail; no `NaN`, `Infinity`, or `undefined` output.
- Known values PASS: blend 1.087 kg input / 0.426 kg recycled / 0.639 kg virgin / 0.022 kg additive; yield 1.611 kg / 80.54%; extrusion 0.358 kg/h / 5.965 g/min; QC 100% pass for 8 paired samples; winder 7.07 → 3.35 rpm and 0.212 → 0.101 mm/s traverse.
- Browser QA PASS: all **8 new pages × 1440 / 1280 / 1024 / 768 / 390 = 40 combinations**. No horizontal overflow, visible control/link clipping, brand overflow, header/H1 overlap, missing H1/canonical/GA loader, non-finite default result, or console error. The intentionally off-canvas skip link was excluded from visible-control clipping and remains keyboard-accessible.
- Visual samples PASS: 1440px cluster hub and 390px Diameter Quality Checker retain the existing maker/workbench hierarchy, readable inputs, single-column mobile flow, and intact brand/header.
- Browser interaction PASS: all five tools changed inputs and Reset to defaults; all five blank-input paths returned `—` with a specific error. Representative Copy placed the full blend result in the clipboard and changed to `Copied`.
- Print QA PASS: all five new calculators initialize one hidden Print Record, one summary row per input, nonempty default result, one Copy and one Print control. Site-wide `scripts/print-qa.mjs` passes **42/42** calculator coverage.
- Regression browser QA PASS: Homepage, Tools, Guides, Reference, Line Width, 3D Print Cost, Printer Utilization, Belt Steps/mm, and About at 1440 and 390 (**18 checks**) with no overflow, clipping, brand compression, H1/canonical loss, or layout regression.
- Full automated quality gate PASS: JavaScript syntax; new `filament-recycling-qa`; existing calculator, Production Planning, Motion Mechanics, and Print QA; static structure/links/duplicate IDs/H1/robots/GA4/sitemap; homepage reachability; and `git diff --check`.
- Final local inventory before push: **82 public HTML pages**, **42 calculators**, **30 Guide/Reference/Comparison/Practical pages excluding the two hubs**, **82 canonical URLs**, **82 sitemap URLs**, Workbench **01–08**.
- Homepage `index.html` was not edited. KittyLaunch, LaunchBuff, BoostDomainRating, Sell With Boost, Twelve Tools, Findly, and all other user-managed directory badge/link source remains untouched.
- Implementation commit: `e34f9ac1c4aa1aa24a8e76729a83b75421d9dd5c` (`Build filament recycling and extrusion tools`).
- Known external issues unchanged: Search Console/sitemap submission and Contact inbox reception are outside the repository. New workflow formulas require real batch and machine verification; the tools intentionally do not prescribe safe operating temperatures, ventilation, guarding, or electrical design.
- Next priority after deployment: observe Search Console query/page data for the new cluster and the improved Line Width page. Do not add another cluster without fresh evidence.

## 2026-08-24 — Filament Recycling & Extrusion deployment closeout

- GitHub Pages workflow [`32682785452`](https://github.com/canghun13/makerprinttools/actions/runs/32682785452) completed successfully for implementation commit `e34f9ac1c4aa1aa24a8e76729a83b75421d9dd5c`.
- Production HTTP QA PASS: the eight new public URLs, `site.css`, cache-busted common `site.js`, and `filament-recycling.js` all returned HTTP 200. Production `sitemap.xml` returned HTTP 200, contains **82** `<loc>` entries, and includes all eight new canonical URLs.
- Production SEO/runtime QA PASS: all eight new pages at 1440 and 390 had the expected title, one visible H1, exact canonical, one GA4 loader, no accidental `noindex`, and no horizontal overflow. The public browser console contained no errors.
- Production calculator QA PASS: all five tools produced their documented finite defaults and changed results, rejected a cleared required field with a specific message while clearing the result to `—`, and restored defaults with Reset. Each page initialized exactly one Print Record and exposed one Copy control; the representative Blend Copy action placed the complete result breakdown on the clipboard and changed the button label to `Copied`.
- Production visual QA PASS: the 1440px cluster hub and 390px Diameter Quality Checker preserve the independent MakerPrintTools workbench treatment, readable hierarchy, intact brand/header, and single-column mobile input flow without clipping.
- Final inventory: **82 public HTML pages**, **42 calculators**, **30 Guide/Reference/Comparison/Practical content pages excluding the two hubs**, **82 canonical URLs**, **82 sitemap URLs**, Workbench **01–08**.
- Homepage `index.html` and the user-managed KittyLaunch, LaunchBuff, BoostDomainRating, Sell With Boost, Twelve Tools, Findly, and other directory badge/link source were not changed.
- Known external follow-up: observe Search Console discovery, indexing, query, and page data; verify formulas against real recycling batches and machine measurements. Do not add another cluster without fresh demand or usage evidence.
- Implementation commit: `e34f9ac1c4aa1aa24a8e76729a83b75421d9dd5c`. Final closeout commit: this handover update (`Record filament recycling deployment QA`).

## 2026-08-26 — Aggressive new workflow cluster discovery: NO-GO

- Start commit: `82334cf82e45526c538573526453b02a4212a9c0`. The clean repository was fast-forwarded to the remote source of truth; local `main`, `origin/main`, and remote `refs/heads/main` matched before research.
- Recounted source inventory: **82 public HTML pages**, **42 calculators**, **19 Guide pages excluding the hub**, **11 Reference pages excluding the hub**, **82 canonical URLs**, **82 sitemap URLs**, and Workbench **01–08**.
- Exclusion map: no variation of Cost/Pricing, Filament consumption, Print Settings, Geometry/Scaling, Resin, Print Farm Production Planning, Motion Mechanics, or Filament Recycling/Extrusion was counted. The search also excluded every prior HOLD/REJECT family: bed mesh/first layer; fit/tolerance/clearance/fasteners; extrusion/flow/pressure-advance/retraction calibration; thermal/PSU/power; dry-box/desiccant; photogrammetry/scanning; gears; maintenance; quality/traceability/FAI/Cp-Cpk/AQL; finishing; packaging/shipping; mold/casting; failed-print diagnostics; STL preflight/repair/printability; orientation/support; Gridfinity; multi-part project planning; G-code; labels/identification/Braille; build-plate arrangement; electronics enclosures; lithophanes; topographic maps; craft cutters/stamps/stencils; cable/hose/duct adapter generation; gauges/jigs; monitoring/timelapse; workspace envelope/noise isolation; 3MF/profile/filament painting; light diffusers; vase/surface generators; shadow boards/inlays/board-game inserts; printable textiles; data/educational/tabletop/architectural models; paste/pellet/composite extrusion; photo turntables; and assembly-instruction generation.

### Broad exploration — 46 genuinely new workflow/search families

1. **3D-model licensing, commercial-use and attribution — PROMISING.** Repeated per downloaded/remixed/sold model; queries include `can I sell this 3D print`, `3D model license checker`, and `3D print attribution generator`; checker/builder fit, but exact competition and legal interpretation required deeper review.
2. **Local model archive and release integrity — PROMISING.** Makers repeatedly need duplicate detection, source/license retention, version identification and checksums as libraries grow; local-file analyzer/validator fit, but persistence and integrated competitors were concerns.
3. **Additive-manufacturing carbon footprint reporting — PROMISING.** Material, electricity, waste and grid intensity change per job; `3D printing carbon footprint calculator` and waste-adjusted comparisons show tool intent, but factor maintenance and Cost/Recycling adjacency required review.
4. **Printed-assembly center of mass and counterbalance — PROMISING.** Every component layout changes; weighted-position calculator/visualizer is deterministic, but generic CG tools and slicer mass properties weaken the gap.
5. **Printed flexure/compliant-mechanism design — PROMISING.** Hinge geometry and target travel change per part; checker/calculator intent is visible, but anisotropic material, fatigue and orientation weaken reliable universal results.
6. **3D-printed spring force/deflection design — MAYBE.** Repeat geometry selection is real, but professional spring suites dominate and printed polymer modulus/fatigue make a simple result unsafe.
7. **Cam/follower motion-profile generation — MAYBE.** Each motion law is project-specific and generator-shaped; mature mechanism/CAD tools already create profiles and exports.
8. **Four-bar and crank-slider kinematics — MAYBE.** Repeated motion synthesis supports a visualizer, but free interactive simulators and print-ready linkage generators already cover the workflow.
9. **Geneva/indexing mechanism planning — MAYBE.** Slot count and dwell vary, but this is one mechanism generator with abundant parametric models rather than a four-tool workflow.
10. **Ratchet/pawl motion and tooth planning — MAYBE.** Project-specific geometry exists, but wear, force, printer fit and the lack of adjacent independent decisions prevent reliable cluster depth.
11. **3D-printed acoustic wind-instrument design — PROMISING.** Ocarina, whistle, flute and pan-pipe builders iterate note, bore, cavity and hole geometry; calculator intent and community demand are real, so this advanced to deep validation.
12. **Printed speaker enclosure/port/horn design — MAYBE.** Driver parameters change per build, but WinISD/Hornresp-class tools and driver databases already provide the useful workflow; generic audio fit is weak.
13. **Magnetic assembly polarity and holding-force layout — MAYBE.** Layout changes per assembly, but force depends on grade, air gap, backing and geometry; fit/retention also reopens excluded tolerance decisions.
14. **Printed seal, gasket and O-ring groove planning — DROP.** Exact ISO/AS568 calculators and live FEA tools dominate, while porosity, pressure, surface finish and chemical compatibility make a print-specific checker safety-sensitive.
15. **Vacuum fixture and suction-cup layout — DROP.** Useful results require leakage, surface, cup and load data plus safety margins; industrial tools and model-specific validation are essential.
16. **Workshop stock cut-list optimization — PROMISING.** Extrusion, bar and sheet jobs repeat and suit 1D/2D planners, but numerous free no-account optimizers already include kerf, offcuts, prices, layouts and exports.
17. **Aluminum-extrusion frame geometry and cut planning — PROMISING.** Printer stands/enclosures need dimensions, cuts, panels and hardware repeatedly; advanced to mid validation because exact frame designers and structural checks may close the gap.
18. **Reverse-engineering dimensional reconstruction — PROMISING.** Chord/radius, bolt-circle, taper and coordinate questions repeat per replacement part; tool fit is clear, but generic mechanical calculators and Geometry overlap are strong.
19. **Maker-workspace ergonomic reach/layout planning — MAYBE.** Bench height and reach zones vary, but anthropometric judgement and generic ergonomic planners dominate; it is weakly tied to printing.
20. **Workshop consumables reorder/safety-stock planning — DROP.** Repeat value is real, but inventory history and persistence are the product; a one-session static form is generic.
21. **Music-box cylinder and pin-pattern generation — MAYBE.** Song/note layouts vary and deterministic generation is possible, but this is one specialized generator with weak adjacent tool depth.
22. **3D-model marketplace listing completeness — DROP.** Metadata, photos, rights and profile checks are primarily platform-specific guidance and change with marketplace rules.
23. **Cosplay armor/helmet fit and segmentation — PROMISING.** Each wearer and file differs, with strong wasted-print pain and tool intent; advanced to deep validation because useful fit requires a body/model engine.
24. **Printed shoe-last and footwear fitting — MAYBE.** Repeat bespoke value is high, but accurate results require scans, anthropometry and specialist last knowledge; commercial CAD/configurators already serve it.
25. **Printed jewelry/ring/bangle sizing — DROP.** Search demand exists, but standard conversion tools are saturated and final fit reopens calibration/tolerance.
26. **Kinetic-sculpture balance and motion planning — MAYBE.** Each layout differs, but the family fragments across unrelated CG, linkage and structural problems rather than one coherent search workflow.
27. **Marble-run slope/velocity/turn planning — MAYBE.** Project iteration is real, but rolling friction and printed surface variation dominate; calculator intent is weak compared with CAD/model intent.
28. **RC-aircraft balance, wing and power planning — PROMISING.** CG, wing loading, stall and power are repeated tool queries; advanced to mid validation, but complete RC calculator suites already dominate and safety/site fit are concerns.
29. **RC-boat buoyancy and ballast planning — MAYBE.** Displacement and CG are deterministic starts, but waterproofing, stability and propulsion turn it into a safety-sensitive marine-design workflow.
30. **Mobile-robot wheel and drivetrain sizing — MAYBE.** Torque, RPM, incline and battery checks repeat, but mature robotics suites cover the cluster and electrical/mechanical safety is broader than MakerPrintTools.
31. **Drone payload and center-of-gravity layout — MAYBE.** Repeated configuration value is high, but exact drone suites, component data and flight safety/regulation make it unsuitable.
32. **Self-watering planter reservoir/wicking design — PROMISING.** Reservoir, overflow and wick decisions vary by planter and show community repetition; advanced to mid validation, but plant uptake and material watertightness weaken deterministic depth.
33. **Aquarium/terrarium printed-component flow planning — DROP.** Strong complete habitat calculator hubs exist; livestock, heating, water chemistry and leak consequences introduce safety and maintenance burdens.
34. **Food-contact cleanability/risk checking — DROP.** Official guidance shows material certification alone is insufficient; process, additives, geometry, durability, cleaning and jurisdiction prevent a safe deterministic verdict.
35. **Outdoor weathering/material-life selection — DROP.** Useful lifetime predictions require changing material/additive/climate datasets and cannot be validated from a few user inputs.
36. **Photopolymer resin pigment/color recipe planning — PROMISING.** Each batch needs repeatable dosing and matching; advanced to mid validation, but exact calculators/vendor mixers exist and cure response is product-specific.
37. **Printable optical lens/reflector design — DROP.** Optical accuracy, post-processing and medical/laser risks exceed a simple static tool; exact generators and professional ray-tracing systems exist.
38. **Antenna/RF enclosure integration — DROP.** Performance depends on product-specific antenna data, materials, ground plane, keep-outs and simulation; vendor tools and RF safety/accuracy dominate.
39. **Printed fluid manifold/channel sizing — DROP.** Pressure drop, leakage, roughness, fluid compatibility and proof pressure require CFD/testing and can create unsafe confidence.
40. **Soft-pneumatic robotics design — MAYBE.** Repeated design value exists, but credible outputs require hyperelastic material models, FEA/surrogate models and pressure validation; open research toolboxes already integrate the workflow.
41. **Peristaltic/syringe-pump displacement planning — MAYBE.** Volume-per-revolution and travel are calculable, but tubing compression, slip, fluid compatibility and dosing safety prevent a universal printed-tool cluster.
42. **Hybrid laser/CNC/3D-printed joint handoff — MAYBE.** Material thickness, kerf and connector geometry vary, but useful output collapses into an integrated CAD/joinery generator and reopens excluded fit/tolerance.
43. **SVG/DXF path cleanup and extrusion preparation — DROP.** Strong free browser editors already clean paths, extrude locally, preview and export STL/GLB; it is one shared vector engine.
44. **Decal/waterslide physical-size and sheet layout — DROP.** This is generic 2D conversion/nesting with little 3D-print-specific value and abundant layout tools.
45. **Manual pre-purchase printer specification comparison — DROP.** Without a maintained product database it is a trivial user-entered table; with a database it fails the static/maintenance gate.
46. **Printed-product warranty/service handoff records — DROP.** Useful value depends on persistent customer, version and service history and overlaps generic business/maintenance software.

Macro areas intentionally covered: legal/model rights, digital handoff and archives, sustainability, mechanisms and dynamics, acoustics, workshop stock and frames, reverse engineering, wearables, hobby vehicles/robotics, plant/habitat projects, materials/color, optics/RF/fluidics, hybrid fabrication, local-file utilities, creator release workflows, and pre-purchase/after-sale workflows.

### Mid validation — 12 genuinely new families

1. **3D-model licensing/commercial-use/attribution — REJECT.** Demand and repeat use are strong across `can I sell this 3D print`, CC-NC, attribution and remix questions. However ModelDirectory already offers an exact 3D-print license checker, Creative Commons provides the authoritative chooser, and CC separately documents the unresolved attribution problem for physical 3D objects. Four apparent pages reuse one license table, custom marketplace licenses keep changing, and physical-object/adaptation/legal-jurisdiction questions prevent a deterministic legal verdict. Evidence: https://modeldirectory.org/can-i-sell, https://creativecommons.org/chooser/, https://creativecommons.org/2016/04/19/attribute-3d-printed-objects/, https://www.reddit.com/r/3Dprinting/comments/wrzp2g/
2. **AM carbon footprint reporting — REJECT.** Per-job material, power, failure and grid inputs give repeat value and long-tail demand. PrintMatch, ADDCIRCLES and other free calculators already cover material/electricity/waste, while credible lifecycle comparison needs maintained regional grid and material-factor datasets. Per-print, annual, failed-print and recycled comparisons are the same factor-multiplication engine and overlap Cost/Recycling. Evidence: https://printmatch.netlify.app/calculator, https://www.ammap.eu/emissions-calculator/, https://www.energy.gov/cmei/ito/ito-strategic-analysis-team-manufacturing-materials-and-life-cycle-energy-tools
3. **Printed-assembly center of mass/counterbalance — REJECT.** Project-by-project component layouts create genuine repeat use, but CG, balance-point and counterweight pages are the same moment equation. Slicers/CAD can expose model mass properties, exact general CG tools exist, and tipping/stability extensions become structural-safety problems. Community evidence even points to slicer CG display as the more direct workflow. Evidence: https://www.reddit.com/r/3Dprinting/comments/1k14ywt/, https://www.flyeye.io/drone-calculators-center-of-gravity/
4. **Printed flexure/compliant mechanisms — REJECT.** Living-hinge and flexure questions recur and exact calculators exist. A useful prediction needs measured printed modulus, layer orientation, geometry, fatigue and sometimes FEA; community reports emphasize iteration and short life. Independent hinge/spring/snap-fit pages would reopen prior fit/fastener topics and still overstate deterministic quality. Evidence: https://designerdata.nl/calculators/compliant-mechanisms/flexure-hinges, https://www.hubs.com/knowledge-base/how-design-living-hinges-3d-printing/, https://www.reddit.com/r/3Dprinting/comments/1nq13hy/is_a_living_hinge_for_small_boxes/
5. **3D-printed acoustic instrument design — HOLD / advanced to deep validation.** Ocarina, flute, whistle and pan-pipe builders repeatedly ask for cavity, tube and tone-hole dimensions and return for every note/prototype. The natural long-tail is real, but first-pass ideal acoustics do not reliably predict printed voicing, bore roughness, end correction, air pressure or final tuning. CMUSE, Flutomat, WNC Flute and dedicated Helmholtz tools already cover the strongest calculations. Evidence: https://www.cmuse.org/panpipe-tube-length-calculator/, https://www.cmuse.org/helmholtz-frequency-calculator/, https://unityrobot.github.io/Flutomat/, https://wncflute.com/, https://www.reddit.com/r/3dprintedinstruments/comments/1v6q9t7/resource_for_modeling_woodwind_instruments/
6. **Workshop stock/extrusion frame planning — REJECT.** Cut lists, kerf, offcuts, panels and frame dimensions are recurring maker problems. Linear Cutting, Cutlistor, CutMath and frame designers already supply free 1D/2D optimization, prices, offcuts, diagrams, exports and saved jobs. Structural stiffness and connector selection require more than static box geometry, while a narrower calculator would be generic workshop software. Evidence: https://linearcutting.com/aluminium-extrusion-cutting/, https://www.cutlistor.com/, https://cutmath.com/cut-list-optimizer/, https://www.opensimgear.org/calculators/aluminum-rig-planner/
7. **Reverse-engineering dimensional reconstruction — REJECT.** Chord/radius and bolt-pattern questions are repeated and deterministic, but high-value interactions are saturated by mechanical calculators with coordinate tables and reverse modes. The remainder is generic geometry and partially overlaps MakerPrintTools Geometry; four URLs would be unrelated formulas rather than a coherent new workflow. Evidence: https://buildrefs.com/calculators/mechanical/bolt-circle-calculator/, https://www.reddit.com/r/3Dprinting/comments/lqvbow/
8. **Local model archive/release integrity — REJECT / advanced to deep validation.** Makers repeatedly report large, duplicated, poorly named STL/3MF libraries. STLOrganizer, PrintVault, Meshory, PrintStash and others already combine local scanning, previews, tags, license/source metadata, hashes, duplicate detection, archives and slicer launch. The useful product is one persistent library, not four independent static pages. Evidence: https://www.stlorganizer.com/, https://github.com/magikh0e/PrintVault, https://meshory.com/, https://www.printstash.org/en/, https://www.reddit.com/r/3Dprinting/comments/1ucmbcj/how_do_you_organize_your_stl_files/
9. **Cosplay armor/helmet fit and segmentation — REJECT / advanced to deep validation.** Demand, failure cost and long-tail by helmet/body part are strong. Armorsmith, FormFitter, BodyDouble, PartFit and exact scaling calculators already cover avatars, measured bodies, imported models, test slices, segmentation and export. The useful workflow needs one heavy model/body engine and materially overlaps existing Model Scale/Scale-to-Fit tools. Evidence: https://github.com/TheArmoredGarage/Armorsmith-Documents/blob/main/introduction.mdx, https://formfitter.net/, https://bodydbl.com/, https://partfit3d.com/, https://www.reddit.com/r/3Dprinting/comments/1ubm4v6/how_to_size_for_body_armor/
10. **Resin pigment/color recipe planning — REJECT.** Batch-to-batch repeat value and community questions are real, but an exact dosing calculator and vendor color mixers already exist. Target color, exposure and safe loading depend on the specific resin/pigment system; recipe, dilution and batch scaling reduce to the same mass-balance logic and partly overlap Resin/Recycling. Evidence: https://agentcalc.com/3d-printer-resin-colorant-dosing-calculator, https://learn.carbon3d.com/materials/epu-46-color-mixing, https://appearan.cz/color-picker/, https://www.reddit.com/r/resinprinting/comments/llflmw
11. **RC-aircraft balance/wing/power planning — REJECT.** Repeat demand and independent aerodynamic checks are strong, but eCalc, RCexplained and dedicated free tools already provide CG, wing loading, stall, servo, power and prop calculations. It is a mature RC workflow with safety consequences and only incidental 3D-print relevance. Evidence: https://www.ecalc.ch/cgcalc.php, https://www.radiocontrolinfo.com/information/rc-calculators/rc-airplane-calculator/, https://www.stevensaero.com/builder-tools/wing-loading-calculator/
12. **Self-watering printed planters — REJECT.** Reservoir and wick questions recur, but calculator intent is weak relative to parametric planter models/generators and guides. Plant uptake, soil, climate, wick material and print watertightness dominate; four tools would be user-estimated volume/area arithmetic. Evidence: https://publications.mgcafe.uky.edu/files/AEN157.pdf, https://www.reddit.com/r/3Dprinting/comments/1r7yig4/selfwatering_planter_design/, https://www.reddit.com/r/3Dprinting/comments/ud1g22/

### Deep validation — top five comparison

| Candidate | Demand / repeat-use / long-tail | SERP competition and gap | Natural independent tools | Deterministic quality / static / maintenance | Overlap / site fit | Coarse score | Decision |
|---|---|---|---|---|---|---:|---|
| 3D-printed acoustic instruments | Repeated build/tune questions; each instrument, note and prototype changes; ocarina, whistle, flute, pan-pipe and resonator queries | Several free specialist calculators and one site already spans the strongest pipe/Helmholtz intents; only a 3D-print framing gap remains | Nominally 4–5, but pipe/pan-pipe/whistle share ideal resonance relations; ocarina and tone-hole work are distinct | Static first-pass math is feasible, but printed bore/voicing/end correction/breath/final tuning prevent a dependable result | Distinct, engaging maker fit | **7/10** | **HOLD — D/G fail** |
| 3D-model licensing and attribution | Strong repeated seller/remixer confusion and many natural commercial/CC/attribution queries | Exact 3D-print checker plus official chooser; custom marketplace terms remain outside a rules table | 4 nominal pages, but checker, remix, chooser and attribution all reuse one license ontology | Static rules are possible only for a narrow license set; legal interpretation, jurisdiction and changing custom terms weaken G/I | Distinct and seller-relevant | **6/10** | **REJECT — D/F/G/I fail** |
| Local model archive/release integrity | Very strong repeat use as libraries grow; organizer, duplicate, version, source and license queries | Crowded 2026 field of polished local-first and self-hosted products covering the complete job | Natural value is one persistent scanner/library; splitting hash, duplicate, manifest and naming tools is artificial | Local parsing is feasible, but persistent folder access, cross-browser behavior and metadata storage are the product | Strong maker fit, distinct from calculators | **6/10** | **REJECT — D/F/H fail** |
| Cosplay armor/helmet fit | High failure cost, repeated per wearer/model/body part, strong fit/scaling/segmentation long-tail | Armorsmith and multiple new browser products provide body models, file import, fit, slicing and export | At most two natural products: body/model fit and segmentation; both depend on one geometry engine | Accurate value requires heavy model parsing, anthropometry, deformation and visual verification | Strong fit but overlaps Model Scale and prior file workflows | **6/10** | **REJECT — D/E/F/H fail** |
| AM carbon footprint reporting | Repeated per job/material/grid/failure scenario; natural emissions, waste and comparison queries | Multiple exact free calculators and an additive-manufacturing environmental calculator already cover the job | Per-print, annual, failed-print and recycling variants reuse one emissions-factor engine | Arithmetic is static, but credible material/grid/lifecycle factors require maintained datasets and declared boundaries | Partial Cost/Recycling overlap; reasonable site fit | **5/10** | **REJECT — D/E/F/I fail** |

- Repeat-visit test: licensing changes with each model/license; archive work recurs whenever libraries and versions grow; carbon inputs change per job/grid/material; acoustic inputs change per instrument/note/prototype; cosplay inputs change per wearer/file/body part. All five pass repeat-use, so they were rejected only after competition, tool-depth and quality checks rather than for lack of reuse.
- Final HARD GATE result: no candidate passes A–J. Acoustic instruments came closest but fails realistic SERP opportunity and deterministic quality; licensing fails exact competition, independent depth, legal certainty and maintenance; archive fails competition/depth/static product shape; cosplay fails competition/distinctness/depth/static complexity; carbon fails competition/distinctness/depth/factor maintenance.
- **NEW WORKFLOW CLUSTER: NO-GO — 충분한 공격적 탐색 후에도 강한 신규 workflow 없음.** This conclusion follows **46 genuinely new families**, **12 mid-level validations**, **5 deep validations**, actual tool-intent/SERP/community checks, and explicit independent-tool tests. No weak calculator, thin page or renamed prior workflow was created.
- Product HTML/CSS/JS, calculators, sitemap, `llms.txt`, Tools/Workbench, common Print runtime, Homepage, and user-managed KittyLaunch, LaunchBuff, BoostDomainRating and other directory badge/link source were not changed. Public inventory remains **82 pages / 42 calculators / Workbench 01–08**.
- Existing full QA re-run PASS against the exact source through an ASCII-path shadow because the existing file-URL root code misreads this non-ASCII workspace path: static links/structure/IDs/canonical/robots/GA/sitemap **82/82**, content reachability **82/82**, calculator/Production/Motion/Recycling suites, and shared Print contract **42/42**. Product code was not altered for the runner-path limitation.
- Implementation commit: none. Final commit: this handover-only research record. Immediate next action: observe Search Console discovery and real usage for Filament Recycling and the improved Line Width page; reopen a HOLD only when new query/user evidence exposes a specific gap that changes a failed Gate.

## 2026-09-07 — Required Printer Count Calculator existing-page growth upgrade

- Start/source-of-truth commit: `13c98f6871fcd099ba63f8f85612f029d0cdbca4`. The repository root was verified from Git metadata without assuming a machine-specific path, `origin` matched `https://github.com/canghun13/makerprinttools.git`, the working tree was clean, and local `main` was safely fast-forwarded to remote `main` before the audit. Current inventory was recounted as **82 public HTML pages**, **42 calculators**, **82 canonical URLs**, **82 sitemap URLs**, and Workbench **01–08**.
- Analytics evidence: no GSC, GA4, Bing, CSV, spreadsheet, or other analytics export was present in either workspace or the supplied attachment directory, so query-level figures were not invented. The supplied page signal was used exactly as provided: Required Printer Count approximately **65 impressions / 1 click / average position 10.06**, previously approximately **38 impressions / average position 11.05**. This is a rising page-level discovery signal, not a fabricated query report.
- Actual page audited: `/tools/production/required-printer-count-calculator/`. URL, title, H1, meta description, canonical, OG URL, defaults, and Production hub placement were preserved. The live page already had a useful formula, worked example, interpretation, assumptions, limitations, and functional result panel; the upgrade therefore remained narrow rather than becoming a rewrite or a new page.
- SERP/intent checks: `required printer count calculator 3D printing`, `how many 3D printers do I need production`, `3D printer farm calculator printer count`, `printers needed for production calculator`, `3D printing production capacity calculator`, `print farm capacity planning calculator`, exact-title, and `how many printers production 3D printing`. Results mixed broad farm ROI/profit calculators, generic resource planners, farm software, and capacity tools; the clearest intent gap was a neutral answer to “how many compatible printers are needed for this good-unit target and deadline?” Competitor references: https://calculatormasters.com/calculators/3d-printing/3d-printing-production-commercial-calculator, https://makr3d.app/print-farm-calculator, https://operlume.com/tools/production-capacity-resource-planner/, https://www.oemup.app/production-capacity-calculator, https://3dprintcalcs.uk/cost-and-business/print-farm-calculator/
- Reproducible correctness gap: the former formula allowed fractional print cycles. With 5 good units, 4 parts/cycle, a 6-hour cycle, and one 9-hour fully productive printer-day, it returned **1 printer** from 7.5 fractional printer-hours. Physical scheduling requires two whole six-hour cycles, or **12 printer-hours and 2 printers** before that deadline. The page also rendered the singular result as `1 printers required`.
- UX/content gap: all eight inputs lacked field guidance, especially the distinct meanings of availability, productive utilization, and failure rate. The result omitted whole-cycle/fleet-capacity context, and related links mostly pointed to cost/business pages instead of the immediate Production planning workflow.
- Gate result: **A PASS** (supplied signal improved from about 38 impressions/11.05 to 65 impressions/10.06); **B PASS** (reproduced calculation and grammar defects plus input/link gaps); **C PASS** (whole-cycle planning, clearer capacity breakdown, and next actions materially improve the answer); **D PASS** (matches target/deadline/how-many-printers intent); **E PASS** (small source-controlled correction is lower risk than observing a demonstrably wrong boundary result). Decision: **GO — focused existing-page upgrade**.
- Formula change: attempted unit slots are rounded up after failure allowance; attempted slots are divided by parts per cycle and rounded up to whole cycles; whole cycles × cycle time produces required printer-hours; productive capacity per printer remains days × hours/day × availability × utilization; required printers are rounded up. Result details now show attempted unit slots, whole cycles, required hours, productive capacity per printer, rounded fleet capacity, and spare productive capacity. Singular/plural wording is correct.
- Guidance and navigation: concise explanations were added to all eight fields; interpretation, formula, example, assumptions, limitations, and the common-mistake note now explain discrete rounding and the three loss factors. Related links now lead to Production hub, capacity, utilization, queue completion, downtime impact, throughput, the scheduling guide, and the capacity reference. Printer Utilization remains a distinct measurement tool; Required Printer Count consumes a planning utilization input. No competing calculator, URL, cluster, or thin page was added.
- Functional QA PASS: default = **4 printers**, 120 attempted slots, 30 cycles, 180 required hours, 57.6 hours/printer, 230.4 fleet hours, 50.4 spare hours. Reproduced boundary now = **2 printers / 2 cycles / 12 hours**. One-cycle boundary renders **1 printer required**. Blank, text, `NaN`, `Infinity`, negative, zero, >100%, and 100% failure inputs clear stale output and show an error; valid 100% availability/utilization, 99% failure, and large finite inputs remain finite. Copy includes the complete result, Reset restores defaults, and Print records the current changed inputs/result.
- Browser/local regression PASS: target page at **1440 / 1280 / 1024 / 768 / 390**; Production hub, Required Printer Count, Printer Utilization, Print Farm Capacity, Small Print Farm Scheduling guide, and Tools hub at **1440 / 390**. No horizontal overflow, clipped brand/control/link, bad stacking, wrong H1/canonical, default-result regression, asset failure, or console error. Direct Printer Utilization navigation succeeded. Mobile Tools hub and Production guide were visually inspected.
- Automated quality gate PASS: JS/generator/QA syntax, Production formulas and invalid-input suite (including new whole-cycle and singular cases), static links/HTML/IDs/canonical/robots/GA/sitemap **82/82**, content reachability **82/82**, general calculators, Motion Mechanics, Filament Recycling, shared Print contract **42/42**, and `git diff --check`.
- Scope: changed only `assets/js/production-planning.js`, `scripts/generate-production-planning-pages.mjs`, `scripts/production-planning-qa.mjs`, the generated Required Printer Count HTML, and this handover record. Homepage, footer, shared design, sitemap, other public pages, and user-managed KittyLaunch/LaunchBuff/BoostDomainRating/directory badges were untouched. No API, database, dependency, or new page was introduced.
- Implementation commit: `9c7fef0676a74786e8b16bf9e5ef4e655b81abf1` (`Improve required printer count planning`). GitHub Pages workflow `34070192851` completed successfully for that exact commit. Public HTML and JS returned HTTP 200 and contained the eight helpers, whole-cycle formula, Production links, rounding code, and singular grammar fix.
- Production QA PASS: default, reproduced two-printer boundary, singular result, large finite input, blank/zero/out-of-range validation with stale-result clearing, Copy, current-input Print record, and Reset all worked on `makerprinttools.com`. The target page passed at 1440/390, and Production hub, Required Printer Count, Printer Utilization, Print Farm Capacity, Scheduling guide, and Tools hub passed public 1440/390 title/H1/canonical/default-result/brand/overflow regression with no browser console errors. Final commit: this handover deployment closeout. Immediate next priority: observe the page’s real GSC query mix and CTR/ranking movement before another existing-page edit; use actual export data when available.

## 2026-09-18 — Search visibility and existing-page growth audit: OBSERVE

- Start/source-of-truth commit: `47f4955de2e98e3fc7621670a72830174ec3a0a4`. The canonical remote, `main`, actual remote ref, clean working tree, and full handover were verified before the audit. Source inventory remains **82 public HTML pages / 42 calculators / 82 canonical URLs / 82 sitemap URLs / Workbench 01–08**.
- Analytics availability: no GSC Performance, page/query, Coverage, GA4, Bing, CSV, spreadsheet, or other current export was present in the repository, current attachment, workspace, or session attachment inventory. No query, landing-page, weighted-position, or cohort-change numbers were invented. The following figures are user-supplied reference checkpoints, not newly parsed exports.
- Recent reference trend: latest 7 days **84 impressions / 0 clicks** versus prior 7 days **92 impressions / 2 clicks**, a decline of 8 impressions or about **8.7%**; implied daily averages are 12.0 versus 13.1. The supplied narrative says roughly two weeks at 10–15 impressions/day after an earlier 30–40/day discovery period. Without daily, page, and query rows, this cannot establish a genuine site-wide ranking loss.
- Visibility classification: **E — Mixed / insufficient evidence, leaning A + C**. Deep-position discovery appears to have normalized, while Google appears to be concentrating useful exposure in a small set of pages with stronger ranking potential. **B genuine visibility contraction is not proven** because comparable page/query cohorts are unavailable, and **D indexability/crawl issue is not supported** by repository or Production checks.
- Partial cohort view from supplied checkpoints: **Top 10 / near page one** — Required Printer Count about 84 impressions / 1 click / position 9.39 and Printer Utilization about 23 impressions / position 7.8. **11–30** — Line Width about 192 impressions / 5 clicks / position 29.4. **31–50** — Print Time Estimator about 129 impressions / position 49.9. **51+** — Timing Belt Length about 225 impressions / position 72 and Filament Extrusion Rate about 23 impressions / position 72. Query breadth and period-over-period changes by cohort remain unavailable; this is not a complete site distribution.
- Recently improved pages remain **OBSERVE**. Line Width’s current supplied checkpoint (192 / 5 / 29.4) is directionally better than the pre-upgrade handover checkpoint (99 / 30.6), and Required Printer Count (84 / 1 / 9.39) is directionally better than its last audit checkpoint (65 / 1 / 10.06). These differently timed cumulative snapshots do not prove causal uplift, but neither page shows evidence that justifies reopening the recent work.
- Candidate comparison:
  - **Print Time Estimator — HOLD.** Search evidence is the strongest unmodified candidate at about 129 impressions, but position 49.9 is outside the preferred 10–40 range. The current page has a real quality gap—five inputs have no helper text, there is no Reset, and formula/use guidance is brief—but it correctly serves users who already know extrusion/travel path lengths. Current SERPs emphasize materially different interactions: local STL upload, part dimensions, model volume plus bead/flow limits, filament amount, or multiple calculation modes. A small copy/helper edit would not close that intent gap, while a credible file/geometry estimator is not a minimal existing-page change. **Gate B partly passes; A/D/E are too weak for DO NOW.** Evidence: https://tools.creative3dp.com/tools/print-time-estimator/, https://calculator.academy/3-d-print-time-calculator/, https://www.toolfoundry.app/everyday/print-time-estimate-calculator, https://printcalcs.com/print-time-estimator/
  - **Timing Belt Length — OBSERVE.** About 225 impressions but position 72 indicates broad discovery rather than a near-term growth page. The existing tool already provides GT2 guidance, pulley/center inputs, whole-tooth rounding, adjusted center distance, formula, example, limitations, common mistake, Reset, and motion links. SERPs contain exact, broader tools with belt profiles, units, speed ratios, and stock-belt inputs; no narrow defect was found that a low-risk content patch would solve. Evidence: https://toolcroze.com/timing-belt-length-calculator/, https://machinecalcs.com/timing-belt-calculator
  - **Filament Extrusion Rate — OBSERVE.** About 23 impressions at position 72 is a small discovery-stage sample for the recent Recycling cluster. The page already explains cooled diameter, density, line speed, mass rate, batch time, assumptions, a timed-weigh validation step, and the complete recycling workflow. No functional or intent defect was reproduced.
- Technical/Coverage assessment: no current Coverage export was available, so affected-status counts cannot be audited. Production `robots.txt` is HTTP 200 and allows `/`; `sitemap.xml` is HTTP 200 with 82 URLs. The three candidates plus Line Width and Required Printer Count are HTTP 200, self-canonical, `index,follow`, one H1, one GA loader, and no accidental noindex. Static QA confirms all 82 pages have valid link/ID/canonical/robots/GA/sitemap signals and are homepage-reachable; no orphan or sitemap mismatch was found.
- QA PASS: static/indexability **82/82**, content reachability **82/82**, calculator regression, Production Planning, Motion Mechanics, Filament Recycling, shared Print **42/42**, and `git diff --check`. Production browser samples for the three candidates at **1440 / 390** retained finite default results, canonical/H1/indexability, responsive layout, and no horizontal overflow or console error.
- Decision: **SEARCH VISIBILITY AUDIT: OBSERVE — 현재 수정 근거 없음.** No product HTML/CSS/JS, title, metadata, URL, sitemap, or cluster was changed. Homepage and the user-managed KittyLaunch, LaunchBuff, BoostDomainRating, Sell With Boost, Twelve Tools, Findly, and other directory badge/link area remain untouched.
- Revisit when a fresh GSC export provides comparable daily, page, and query rows and one unmodified page reaches repeated position 10–40 exposure with a query family that a minimal page/tool change can actually satisfy. For Print Time specifically, reconsider only if queries separate toolpath-distance intent from STL/model/filament-based intent or a reproducible calculation/UX defect raises the expected value above a larger estimator redesign.
