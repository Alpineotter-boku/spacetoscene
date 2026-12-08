# Space to Scene — 이형복(Hyungbok Lee) 연구 홈페이지

서강대학교 아트&테크놀로지 대학원 연구 소개 페이지. 주제: 3D Gaussian Splatting(3DGS)으로 실제 장소를 기록해 영화 사전시각화(Previz)·장면 설계에 쓰는 방법.
**독자는 기술을 모르는 영화 제작자** — 설명은 쉬운 한국어, 그림·이미지 위주, 전문용어는 비유로 풀어 쓴다.

## 배포
- GitHub Pages: 저장소 `Alpineotter-boku/spacetoscene`, `main` 브랜치 루트 → https://alpineotter-boku.github.io/spacetoscene/
- 빌드 과정 없음. `index.html`, `style.css`, `main.js`, `assets/` 가 전부.
- `main`에 반영되면 약 1분 뒤 사이트 갱신. 사용자가 "올려줘"라고 하기 전에는 `main`에 push하지 않는다.
- **CSS/JS를 고치면 index.html의 `style.css?v=...`, `main.js?v=...` 버전 문자열을 반드시 올린다** (캐시 때문에 옛 화면이 보이는 문제가 있었음). 현재: `v=20261208b`.
- 공개 연락처: filmbybok@naver.com
- 방문 통계: GoatCounter 계정 `bokuboku` → https://bokuboku.goatcounter.com (스크립트는 index.html `</head>` 바로 앞 한 줄)
- 검색엔진 차단 중: index.html `<meta name="robots" content="noindex, nofollow">` — 정식 공개할 때 이 줄을 지운다.

## 디자인 규칙
- 글꼴: Pretendard(jsdelivr), 영문 강조는 Instrument Serif italic(Google Fonts).
- 강조색 `#1f5f91`. 반응형 기준 1000 / 900 / 720 / 640px, 터치 기기는 `@media (hover: none) and (pointer: coarse)`.
- 3D 장면은 superspl.at 임베드: `<iframe src="https://superspl.at/s?id=ID" allow="fullscreen; xr-spatial-tracking">`. 처음엔 포스터 이미지만 보여주고 클릭 시 iframe을 붙인다(로딩 부담 감소).
- 설명용 그림은 index.html 안의 인라인 SVG(가우시안 타원 묶음 스타일). 공통 심볼/필터: `#i-cam`, `#soft`, `#softer`, 화살표 마커 `#arr`, `#arrA`.
- 클래스 이름 충돌 주의: 헤더가 `.bar`를 쓰므로 시간 막대는 `.tbar`.

## 페이지 구성 (index.html 순서)
1. 헤더: HYUNGBOK LEE / 이형복, 서브바 "SPATIAL COMPUTING × FILMMAKING" + 우측 로고(assets/logo_sogang.png, logo_atec.png — 원본 흰 글자를 검게 바꾼 것)
2. Hero: "Space to Scene. / 장소에서 장면으로." + 석사논문 제목 한 줄(`.hero-thesis`) + 칩(3D·4D·PV·VR) + **라이브 3D 캐러셀**(`#reel`, 좌우 화살표·점·키보드 ←→, "새 창 ↗") + 한 줄 조작 안내(PC: WASD·QE / 터치: 손가락 조작). 이어서 연구 문장(`.intro#research`).
   - 캐러셀 8개 장면 (id / 포스터): stage `b2db1517` hero_stage · 은행나무 `3c4333c9` hero_ginkgo · 강남 `bff831ad` hero_gangnam · 광화문광장 `0014cffc` hero_gwanghwamun · FAB LAB `2bc0f210` hero_fablab · lake `68c54cbc` splat_lake · 서강대 `2240924a` splat_sogang · playground `e792ba72` splat_playground
3. `#method` 공간에서 장면까지: 3단계 기록 / 변환 / 장면 설계 (SVG)
   - `#services` 무엇을 제공하나: 로케이션 아카이브 / 프리비즈(개발 중) 카드 + 이점(제작팀: 현장 방문 비교 `.visits` + A–D, 공간 제공자: A–C)
4. `#gs` 기술: 한 줄 요약 → 바로 한국어 쇼츠 영상 2개 → 3단계 원리 그림 → 비유 → 3DGS/4DGS 카드 → 활용 사례(썸네일 목록만, 대표 이미지 없음: miki MV, A2O NEON MV, iMBC 기사, Superman 등) → 관련 사이트(SuperSplat, 4DV.ai, World Labs)
5. `#why` Before & After: 시점 / 앵글 / 시간(3D 모델링 수 일~수 주 vs 촬영 3–4분 + 변환 4–6시간, 20–30석 실내 카페 기준) + 장점·비교표
6. `#gallery` 3D 장면 8개 카드 (클릭해서 로드)
7. `#previz` 사전시각화
8. `#projects` 실험: Time(카페 시간대 슬라이더) / Weather / Light(사진 같은 렌더, 비교 슬라이더 `#lightCmp`) / Look
9. `#collaborate`, `#about`(석사과정 연구원 / Researcher (Master's course)), 사사 문구 `.ack`(KIAT RS-2025-02304167, NRF RS-2026-25606058), 푸터

## main.js
1. Hero 라이브 캐러셀 (`show(n)`, `mount()`)
2. Light 비교 슬라이더 (`--x` 변수)
3. 카페 시간대 슬라이더
4. 갤러리 클릭 로드

## 참고 / 남은 고민
- 미사용 이미지: ginkgo_base, ginkgo_melo, stage_before, stage_delight, splat_closeup (삭제 가능).
- 원본 PLY·렌더링 도구는 학교 노트북에만 있음 — 새 렌더 이미지는 사용자가 첨부해 줘야 함.
- 검토 중: 연구 문장 아래 옛 설명 문단(`.research-detail`) 유지 여부, Method 제목이 슬로건과 겹치는지, Q/E 위·아래 방향 확인.
