# MakerPrintTools Handover

**이 문서와 README, docs/, research/는 `internal` 브랜치에만 둔다(main에 두면 Pages로 공개됨). 사이트 작업은 main, 문서 갱신은 internal.** 이 문서는 **현재 상태만** 담는다. 작업이 끝날 때마다 덮어써서 최신으로 유지하고, 지난 기록은 맨 아래 "작업 기록"에 한 줄씩 추가한다.
2026-07 ~ 2026-12-08 Codex 기간의 상세 기록: `docs/history/handover-log-2026-07-to-2026-12.md`. 최초 기획서: `docs/history/original-brief-2026-07.md`. 주간 분석: `research/`.

## 1. 기본 정보

- 사이트: https://makerprinttools.com — 영어, 글로벌 대상 3D 프린팅 계산기 + 가이드
- 저장소: https://github.com/canghun13/makerprinttools, `main` push → GitHub Pages 자동 배포, DNS는 Cloudflare
- 스택: 정적 HTML/CSS/Vanilla JS. 빌드·API·DB·패키지 없음
- GA4: `G-T6DZFFQJP3` (모든 페이지에 1회)
- 유지보수: 2026-12-22부터 Claude (소유자와의 채팅 세션). 그 이전은 Codex.

## 2. 현재 구성 (2026-12-22)

- 공개 페이지 **84** = sitemap URL 84 = canonical 84 (전부 index,follow. 실제 색인 수와는 다름)
  - 홈, About, Contact, Privacy (4)
  - Tools 허브 + 분류 허브 3개(Motion, Production, Recycling) (4)
  - 계산기 **44**: cost 6, business 3, filament 7, print-settings 6, geometry 3, resin 3, production 6, motion 5, recycling 5
  - Guides 허브 + 가이드 19 (긴 가이드 7, 비교 6, 실전 6)
  - Reference 허브 + 레퍼런스 11 (공식 레퍼런스 3, 재료 8)
- JS: `assets/js/site.js`가 26개 계산기를 계산(목록은 `siteCalculators`), 2개(Hourly Rate, Pause Layer)는 `shop-planning.js`, 나머지 16개는 `production-planning.js`, `motion-mechanics.js`, `filament-recycling.js`.

## 3. 작업 방법

1. 시작: `git pull`, 이 문서 확인.
2. **HTML 파일이 원본이다.** `scripts/generate-*.mjs`, `normalize-header-navigation.mjs`를 저장소에 실행하지 않는다 (예: 계산기 생성기는 21개 페이지의 Guides 메뉴를 지운다). 생성기는 이제 QA에서도 쓰지 않는 옛 파일이다(12-22에 비교 검사 제거). HTML만 고치면 된다.
3. 검사: `for f in scripts/*qa*.mjs; do node "$f" || break; done` (현재 19개, 12-22 모두 통과).
4. 페이지를 고쳤으면 `node scripts/update-sitemap-lastmod.mjs` (전체 git 기록 필요).
5. 브라우저 확인: 로컬 정적 서버 + 1440 / 1024 / 390px, 가로 넘침·JS 오류 없음.
6. 이 문서 갱신 → commit → push → 배포 후 실제 사이트 확인.

## 4. 절대 규칙

- 홈페이지 footer 아래 **디렉토리 배지 영역은 소유자가 직접 관리**한다. 수정·삭제·정리 금지 (그 안의 여분 `</div>`도 손대지 않음). 등록처: KittyLaunch, Sell With Boost, Twelve Tools, Findly, LaunchBuff, BoostDomainRating.
- GA 코드, 도메인, 기존 URL, `CNAME` 변경 금지.
- API/DB 도입 금지. 실시간 가격·제품 사양 하드코딩 금지.
- 근거 없는 재료·프린터 수치 생성 금지. 재료 페이지는 선택 기준과 확인 방법 위주로 쓰고, 수치는 사용자가 제조사 자료로 확인하게 한다.
- 같은 계산기를 재료명만 바꿔 복제하는 식의 얇은 페이지 양산 금지.
- Search Console 검증 파일/태그는 소유자가 준 값만 사용.

## 5. 알려진 문제와 다음 우선순위

1. **미색인 33개** (GSC 12-18 기준. 발견됨-미색인 11, 크롤링됨-미색인 22). 크롤링됨 22개는 마지막 크롤링이 전부 7/23~8/8이라 12-22 보강을 구글이 아직 못 봤다. 다음 주 확인할 것: **최종 크롤링 날짜가 12-22 이후로 바뀌는지**. 바뀌기 전에는 또 고치지 않는다.
   - 발견됨: guides/comparisons/{abs-vs-asa, fdm-vs-resin, fine-vs-standard-layer-height, nozzle-04-vs-06}, guides/layer-height, reference/materials/abs, tools/cost/failed-print-cost, tools/filament/filament-cost, tools/production/{batch-throughput, print-farm-downtime-impact, print-queue-completion-time}
   - 크롤링됨: tools/motion/, guides/3d-printer-motion-settings, reference/materials/{polycarbonate, nylon, tpu, standard-tough-resin, petg}, tools/filament/spool-remaining, guides/comparisons/pla-vs-petg, tools/geometry/shrinkage-compensation, guides/3d-print-cost, tools/cost/{electricity-cost, batch-print-cost}, tools/resin/{resin-cost, resin-bottle-yield, hollow-model-resin-savings}, guides/practical/{reduce-warping, plan-supports, infill-strategy}, tools/print-settings/layer-count, tools/business/{3d-print-selling-price, profit-margin}
   - 이 중 아직 본문을 손대지 않은 것: production 3개, tools/motion/, guides/3d-printer-motion-settings.
2. 다음 GSC에서 볼 것: print-time(제목·기능 교체, 이전 436노출/0클릭/11.2위), line-width(1,054/18/13.4), model-scale(1,025/10/20.9), 신규 2개의 노출 시작.
3. required-printer-count 1,062노출/0클릭은 대부분 "5 printers print 500 pages…" 같은 산수 문제 검색이다. 의도가 달라 클릭을 노리지 않는다.
4. 구조화 데이터·og:image 없음 (보류).
5. Contact 이메일 수신, AdSense 신청 상태는 소유자 확인 필요.

**재조사 금지(경쟁 포화)**: flow ratio/extrusion multiplier, E-steps, 베드 메시, 공차/끼워맞춤, 건조 시간, STL 업로드형 견적. 근거는 docs/history.
**신규 후보 풀**: 아직 검증 안 함 — 스케일 비율 변환(1:12→1:6, 우선 model-scale 본문에 넣음, 검색 잡히면 분리 검토).

## 6. Codex에 확인 못 한 것 (답 받으면 여기 반영)

- 기본값·수치 출처 (레진 밀도 1.1 g/ml, 수축률 상한 25%, 재료 레퍼런스 내용)
- 홈페이지 전체가 보호 대상인지, 배지 영역만인지 (현재는 배지 영역만으로 운영)

## 7. 작업 기록 (최신이 위)

- **2026-12-22 주간 작업** `020f052`
  - 데이터: GSC 9/21~12/20 5,082노출/40클릭/18.1위. 최근 7일 505/3/14.4위, 직전 7일 634/3/21.1, 그 전 667/3/24.8. 9월 말 주 약 190노출에서 증가, 클릭은 주 3회로 정체. GA 11/24~12/21 활성 126(direct 110, google 10, bing 2, chatgpt 1). direct는 Singapore 28·Ashburn 13 등 봇/QA 성격이 섞여 성장으로 보지 않음. Bing 27노출/2클릭(depreciation 1, filament-needed 1).
  - 신규 `tools/cost/3d-printer-hourly-rate-calculator/`: 회수기간·실제 주간 가동시간·실패·마진 → 시간당 요금. 근거: Bing의 감가상각/시간당 쿼리 다수와 클릭, SERP는 글 위주. depreciation(수명 기준 원가)과 역할 분리.
  - 신규 `tools/print-settings/pause-layer-calculator/`: 자석·너트 삽입, 색 변경 레이어. 근거: 포럼 반복 질문, 유료 Blender 애드온만 있고 무료 웹 계산기는 검색에서 안 보임. 레이어 귀속은 중간 높이 기준(PrusaSlicer는 선택 레이어 출력 전에 멈춤).
  - print-time: 경로 길이를 아는 사람만 쓸 수 있던 도구 → 과거 출력 기준/무게+평균 유량/경로 3방식. 0 mm 경로를 허용하던 검증도 수정.
  - 보강: line-width(노즐별 표, 첫 레이어), model-scale(배율표, 비율 변환, 단위 오류), 미색인 계산기 12개(표·예시·측정법), guides 3d-print-cost·layer-height 재작성.
  - **Tools 허브에 계산기 5개(print-time, infill, support, scale-to-fit, break-even)가 처음부터 빠져 있던 것 추가.**
  - 여러 방식 계산기는 `data-mode` 필드로 만든다(`syncModeFields`가 숨김·비활성 처리). CSS/JS 바꾸면 해당 페이지의 `?v=`도 올린다. 신규 `scripts/shop-planning-qa.mjs`. `update-sitemap-lastmod.mjs`가 새 페이지와 첫 변경 파일을 놓치던 버그 수정.

- **2026-12-22 (3/3) 얇은 페이지 보강** `6c46e1c` — 같은 문단을 공유하던 비교 6, 실전 6, 재료 레퍼런스 8개 본문을 페이지별 내용으로 재작성(약 140 → 320~520단어): 선택 기준 비교표, 증상별 원인표, 점검 순서, 직접 해보는 테스트, 계산 예시(Estimate Filament, Price 3D Prints — 예시 숫자는 계산기 결과와 일치 확인). 온도·브랜드 수치는 넣지 않고 스풀 라벨·데이터시트를 따르게 함. 재료 8개의 같은 lede 문장과 Guides/Reference 허브의 같은 lede를 각각 고유하게 변경. Reference 허브에 빠져 있던 Stepper Motion, Filament Extrusion 레퍼런스 링크 추가. CSS에 본문 목록(`ul.checklist`, `ol.steps`)과 비교표(`table.compare`) 스타일 추가. 생성기 `generate-phase7-content.mjs`, `generate-reference-pages.mjs`는 이 페이지들을 더 이상 재현하지 않음(실행 금지 규칙 그대로).
- **2026-12-22 (2/3) 운영 정리** `e225434` — README를 실제 운영 방식으로 재작성(생성기 실행 금지 경고). handover를 현재 상태 문서로 재구성, Codex 기록은 `docs/history/`로 이동. sitemap lastmod를 페이지별 실제 수정일로 갱신하는 `scripts/update-sitemap-lastmod.mjs` 추가 (이전: 57개가 7월 23일로 고정). llms.txt에 빠진 17개 URL 추가. 계산기 20개가 주제와 무관하게 같은 관련 링크(3D Print Cost, Model Scale)를 쓰던 것을 페이지별 관련 도구·가이드로 교체(생성기도 동기화), 19개 페이지의 자기 자신 링크 제거. 모바일에서 홈/Guides 허브 섹션 제목이 좁은 열로 찌그러지던 문제 수정(800px 이하 세로 배치). 홈 "Tools by job"에 빠진 Print farm/Motion/Recycling 추가. Tools 허브 상단 "Twenty-one tools" 문구 수정.
- **2026-12-22 (1/3) 빈칸 입력 오류 수정** `1852f71` — `site.js` 계산기 26개 중 17개가 빈칸을 0으로 계산하던 문제(실제 사이트: 3D Print Cost 스풀 가격을 비우면 재료비 0으로 6.71 표시). 공통 `blankRequiredField()`로 모든 필수 숫자 칸의 빈칸을 거부. 예외: Model Scale `weight`, 프리셋 재료 선택 시 `density`. 오류 시 Copy/Print 비활성화와 Reset 버튼을 26개 전부에 적용. 신규 `scripts/blank-input-qa.mjs` (26개 계산기, 빈칸 216건). 로컬 Chrome 82페이지 × 3폭 이상 없음.
- **2026-12-22 내부 문서 분리** `cd8c235` — handover.md, README.md, docs/, research/를 main에서 지우고 `internal` 브랜치로 이동. makerprinttools.com/handover.md 404 확인.
- 2026-12-22 배포 확인: 세 커밋 모두 GitHub Pages 배포 성공. 실제 사이트에서 3D Print Cost 스풀 가격을 비우면 오류 표시·결과 비움·Copy/Print 비활성화, 새 관련 링크와 Reset 버튼, Price 3D Prints 새 본문 확인.
- 2026-12-08 이전: `docs/history/handover-log-2026-07-to-2026-12.md`
