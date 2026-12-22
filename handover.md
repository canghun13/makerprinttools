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

- 공개·색인 페이지 **82** = sitemap URL 82 = canonical 82
  - 홈, About, Contact, Privacy (4)
  - Tools 허브 + 분류 허브 3개(Motion, Production, Recycling) (4)
  - 계산기 **42**: cost 5, business 3, filament 7, print-settings 5, geometry 3, resin 3, production 6, motion 5, recycling 5
  - Guides 허브 + 가이드 19 (긴 가이드 7, 비교 6, 실전 6)
  - Reference 허브 + 레퍼런스 11 (공식 레퍼런스 3, 재료 8)
- JS: `assets/js/site.js`가 26개 계산기를 계산(목록은 `siteCalculators`), 나머지 16개는 `production-planning.js`, `motion-mechanics.js`, `filament-recycling.js`.

## 3. 작업 방법

1. 시작: `git pull`, 이 문서 확인.
2. **HTML 파일이 원본이다.** `scripts/generate-*.mjs`, `normalize-header-navigation.mjs`를 저장소에 실행하지 않는다 (예: 계산기 생성기는 21개 페이지의 Guides 메뉴를 지운다). 일부 QA가 생성기를 메모리에서 돌려 대상 페이지와 비교하므로, 생성기가 담당하는 페이지를 고치면 생성기도 같이 맞춘다.
3. 검사: `for f in scripts/*qa*.mjs; do node "$f" || break; done` (현재 18개, 12-22 모두 통과).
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

1. **색인 안 된 URL 31개** (12-04 기준: 발견됨-미색인 11, 크롤링됨-미색인 20; 계산기 10, 가이드 5, 레퍼런스 5 포함). URL 목록은 저장소에 없다 → 소유자에게 Search Console 목록을 받아 이번에 보강한 페이지와 대조한다.
2. 얇은 페이지: 비교 6·실전 6·재료 8개는 12-22에 보강 완료. 남은 짧은 페이지 후보는 계산기 중 본문 110~160단어인 것들(Infill Material, Scale to Fit, Shrinkage, Model Scale, Layer Count 등) — Search Console 미색인 목록과 겹치는 것부터.
3. 구조화 데이터·og:image 없음 (보류: 효과 대비 우선순위 낮음).
4. 계산기 결과 숫자에 단위/설명 라벨이 없는 페이지가 있음 (예: Resin Cost 결과 "2.29").
5. Contact 이메일 수신 여부, AdSense 신청 상태는 저장소 밖 — 소유자 확인 필요.

## 6. Codex에 확인 못 한 것 (답 받으면 여기 반영)

- 기본값·수치 출처 (레진 밀도 1.1 g/ml, 수축률 상한 25%, 재료 레퍼런스 내용)
- 홈페이지 전체가 보호 대상인지, 배지 영역만인지 (현재는 배지 영역만으로 운영)
- 색인 안 된 31개 URL 목록

## 7. 작업 기록 (최신이 위)

- **2026-12-22 (3/3) 얇은 페이지 보강** `6c46e1c` — 같은 문단을 공유하던 비교 6, 실전 6, 재료 레퍼런스 8개 본문을 페이지별 내용으로 재작성(약 140 → 320~520단어): 선택 기준 비교표, 증상별 원인표, 점검 순서, 직접 해보는 테스트, 계산 예시(Estimate Filament, Price 3D Prints — 예시 숫자는 계산기 결과와 일치 확인). 온도·브랜드 수치는 넣지 않고 스풀 라벨·데이터시트를 따르게 함. 재료 8개의 같은 lede 문장과 Guides/Reference 허브의 같은 lede를 각각 고유하게 변경. Reference 허브에 빠져 있던 Stepper Motion, Filament Extrusion 레퍼런스 링크 추가. CSS에 본문 목록(`ul.checklist`, `ol.steps`)과 비교표(`table.compare`) 스타일 추가. 생성기 `generate-phase7-content.mjs`, `generate-reference-pages.mjs`는 이 페이지들을 더 이상 재현하지 않음(실행 금지 규칙 그대로).
- **2026-12-22 (2/3) 운영 정리** `e225434` — README를 실제 운영 방식으로 재작성(생성기 실행 금지 경고). handover를 현재 상태 문서로 재구성, Codex 기록은 `docs/history/`로 이동. sitemap lastmod를 페이지별 실제 수정일로 갱신하는 `scripts/update-sitemap-lastmod.mjs` 추가 (이전: 57개가 7월 23일로 고정). llms.txt에 빠진 17개 URL 추가. 계산기 20개가 주제와 무관하게 같은 관련 링크(3D Print Cost, Model Scale)를 쓰던 것을 페이지별 관련 도구·가이드로 교체(생성기도 동기화), 19개 페이지의 자기 자신 링크 제거. 모바일에서 홈/Guides 허브 섹션 제목이 좁은 열로 찌그러지던 문제 수정(800px 이하 세로 배치). 홈 "Tools by job"에 빠진 Print farm/Motion/Recycling 추가. Tools 허브 상단 "Twenty-one tools" 문구 수정.
- **2026-12-22 (1/3) 빈칸 입력 오류 수정** `1852f71` — `site.js` 계산기 26개 중 17개가 빈칸을 0으로 계산하던 문제(실제 사이트: 3D Print Cost 스풀 가격을 비우면 재료비 0으로 6.71 표시). 공통 `blankRequiredField()`로 모든 필수 숫자 칸의 빈칸을 거부. 예외: Model Scale `weight`, 프리셋 재료 선택 시 `density`. 오류 시 Copy/Print 비활성화와 Reset 버튼을 26개 전부에 적용. 신규 `scripts/blank-input-qa.mjs` (26개 계산기, 빈칸 216건). 로컬 Chrome 82페이지 × 3폭 이상 없음.
- **2026-12-22 내부 문서 분리** `cd8c235` — handover.md, README.md, docs/, research/를 main에서 지우고 `internal` 브랜치로 이동. makerprinttools.com/handover.md 404 확인.
- 2026-12-22 배포 확인: 세 커밋 모두 GitHub Pages 배포 성공. 실제 사이트에서 3D Print Cost 스풀 가격을 비우면 오류 표시·결과 비움·Copy/Print 비활성화, 새 관련 링크와 Reset 버튼, Price 3D Prints 새 본문 확인.
- 2026-12-08 이전: `docs/history/handover-log-2026-07-to-2026-12.md`
