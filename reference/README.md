# reference/ — 참고용 코드 (설치·실행용 아님)

## market-pulse-collector-0.9.70/
다른 수집 확장 **Market Pulse Collector v0.9.70** 의 소스(2026-12-11 기준, 사용자가 업로드).
RACK 수집기(`chrome-extension/`)에 브랜드별 혼용률 로직을 옮길 때 **읽어 보는 용도**다.

- 이 폴더는 `chrome-extension/` 밖에 있어 자동 업데이트(`updater/rack-update.ps1`)가 받아 가지 않는다.
- UI 이미지(`assets/`)는 뺐다. `collector.html` 을 열어도 배경 그림은 안 나온다.
- 지원 브랜드 21개(UO·Garage·Bershka·Pull&Bear·Aerie/AE·Edikted·Aritzia·Cotton On·Stradivarius·Brandy·Motel·
  Hollister·Abercrombie·Pacsun·Princess Polly·Subdued·SKIMS·CSB·White Fox). H&M 과 이번 점검 10개 브랜드
  (The White Company·Garnet Hill·Anthropologie·Lululemon·Joules·Patagonia·adidas·Sezane·Fatface·Chico's)는 없다.

### 소재(혼용률)를 찾는 순서 — `product-record.mjs` `makeRecord`
1. 브랜드 전용 리더 결과(`fallback.material`, 11개 브랜드)
2. JSON-LD `material`
3. 화면 선택자 `[itemprop=material]` `.product-composition` `.composition` `[data-testid=composition]` `.fabric-content`
4. `material-blend.mjs` — 설명문에서 "숫자% 섬유" 순서만 (섬유가 앞인 "Cotton 100%" 는 못 잡음)
5. `fabric|material|composition|content: …` 라벨 문구

### 브랜드 전용 리더 — 옮겨 쓸 만한 수법
| 파일 | 수법 |
|---|---|
| `hollister-material.mjs` | 정확한 칸 제목("Details & Materials") 단추를 찾아 닫혀 있을 때만 누르고, `aria-controls` 로 연결된 패널 안에서 굵은 글/`라벨: 숫자` 줄만 읽음. 250ms×16 재시도 |
| `bershka-composition.mjs` | shadow DOM·`<slot>`·`display:contents` 까지 따라가며 "Composition" 패널을 찾고, Care/Source 앞에서 자름 |
| `aritzia-composition.mjs` | Details 를 다시 눌러 닫지 않고 Content 가 그려질 때까지 기다림 |
| `stradivarius.mjs` · `cotton-on.mjs` · `motel-rocks.mjs` | 늦게 그려지는 페이지 — 몇 번 기다렸다 다시 읽음 |
| `white-fox-material.mjs` · `csb-material.mjs` · `skims-material.mjs` | 이미 화면에 있는 칸에서 읽기 |
| `edikted.mjs` | 설명문 안 혼용률 |

### RACK 1.7.30 과 비교
RACK `background.js` `readRenderedPage` 는 이미 스크롤 → 닫힌 칸만 펼치기 → 3초 뒤 다시 펼치기 → shadow DOM 붙이기를
모든 사이트에 공통으로 한다. 이 참고 코드가 더 하는 것은 **브랜드마다 정확한 칸 제목·패널을 집어 그 안만 읽는 것**이다.

주의: RACK 은 `outerHTML + shadow` 를 이어 붙인 뒤 `.slice(0, 1500000)` 로 자른다(`background.js` readRenderedPage, `dtBody`).
페이지가 150만 자를 넘으면 뒤에 붙인 shadow DOM 글과 페이지 뒤쪽의 소재 글이 함께 잘린다(H&M 원인과 같은 자리).
