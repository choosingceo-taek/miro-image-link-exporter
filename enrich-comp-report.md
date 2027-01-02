# 엑셀 항목 보강 결과 (2027-01-02T14:24Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 14d1f863 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 2/12개** (상품 671/4826개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

American Eagle · Apiece Apart

전체 평균은 아직입니다 — 혼용률 66% · 컬러웨이 64%.
기준 95% 까지 1513개, 목표 99% 까지 1706개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 4826개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 3209 | 66% | +0 |
| 컬러웨이 | 3072 | 64% | +0 |

- 검색 인덱스 재구축: 19495개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (12) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| Anthropologie | — | 237/800 (30%) | 247/800 (31%) | 혼용률 +0 컬러 +0 | 실패 정보없음 176·직접차단 176·보관본없음 15·아카이브오류 8 |
| Free People | — | 250/519 (48%) | 251/519 (48%) | 혼용률 +0 컬러 +0 | 실패 정보없음 95·직접차단 95·보관본없음 4·아카이브오류 8 |
| Garnet hill | — | 63/127 (50%) | 0/127 (0%) | 혼용률 +0 컬러 +0 |  |
| Addidas | — | 315/600 (53%) | 351/600 (59%) | 혼용률 +0 컬러 +0 | 실패 정보없음 18·직접차단 21·오류 3·보관본없음 10·아카이브오류 8 |
| Joules | — | 258/461 (56%) | 259/461 (56%) | 혼용률 +0 컬러 +0 | 실패 정보없음 8·직접차단 8·보관본없음 1·아카이브오류 7 |
| FP Movement | — | 251/394 (64%) | 249/394 (63%) | 혼용률 +0 컬러 +0 |  |
| Patagonia | — | 169/200 (85%) | 166/200 (83%) | 혼용률 +0 컬러 +0 |  |
| Chico's | — | 577/614 (94%) | 601/614 (98%) | 혼용률 +0 컬러 +0 |  |
| Lululemon | — | 253/269 (94%) | 259/269 (96%) | 혼용률 +0 컬러 +0 | 실패 정보없음 6·직접차단 6·보관본없음 4·아카이브오류 2 |
| Apiece Apart | ✅ | 69/72 (96%) | 72/72 (100%) | 혼용률 +0 컬러 +0 |  |
| Barbour | — | 168/171 (98%) | 18/171 (11%) | 혼용률 +0 컬러 +0 |  |
| American Eagle | ✅ | 599/599 (100%) | 599/599 (100%) | 혼용률 +0 컬러 +0 |  |

## 웹 아카이브 층

조회 67/250개(브랜드당 40) · 요청 53회 · 429 4 · 5xx 0 · 네트워크 오류 0 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: HTTP 429)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Anthropologie | 176 | 0 | 0 | 15 | 0 | 0 | 8 | 0 | 333s |
| Free People | 95 | 0 | 0 | 4 | 0 | 0 | 8 | 0 | 347s |
| Addidas | 21 | 0 | 0 | 10 | 0 | 0 | 8 | 0 | 343s |
| Joules | 8 | 0 | 0 | 1 | 0 | 0 | 7 | 0 | 266s |
| Lululemon | 6 | 0 | 0 | 4 | 0 | 0 | 2 | 0 | 273s |

사유별 개수: 보관본 없음 34 · 아카이브 오류 33

<details><summary>사유별 예시(최대 5개)</summary>

**보관본 없음**

- Anthropologie — https://www.anthropologie.com/shop/anine-bing-miles-oversized-sweatshirt3
- Anthropologie — https://www.anthropologie.com/shop/raisonnel-flannel-oversized-buttondown-shirt
- Anthropologie — https://www.anthropologie.com/shop/alemais-alba-100-cotton-short-sleeve-button-front-shirt
- Anthropologie — https://www.anthropologie.com/shop/rowing-blazers-100-wool-sheep-sweater
- Addidas — https://www.adidas.com/us/crewneck-sweatshirt/KY9252.html

**아카이브 오류**

- Free People — https://www.freepeople.com/shop/we-the-free-all-day-pullover/ — HTTP 429
- Free People — https://www.freepeople.com/shop/a-little-bit-layering-top/ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Free People — https://www.freepeople.com/shop/significant-other-tily-long-sleeve-mini-dress/ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Free People — https://www.freepeople.com/shop/roame-daisie-maxi-dress/ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Free People — https://www.freepeople.com/shop/first-impressions-mini-slip-dress/ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #53227346146) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 6회(재시도 포함) · **KV put 6** (overlay 5 · details 0 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 6회
- 오늘(UTC 2027-01-02) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 252 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 448/1000
  - browser-collect/extra #53219505074 01:16Z — 요청 15 · put 15 · delete 15
  - browser-collect/main #53219505074 01:28Z — 요청 23 · put 23 · delete 23
  - browser-collect/oysho #53219505074 00:46Z — 요청 0 · put 0
  - enrich-browser #53231845711 02:09Z — 요청 18 · put 18
  - enrich-comp #53227346146 01:19Z — 요청 181 · put 181 · full
  - enrich-comp #53229549305 01:29Z — 요청 10 · put 10 · new
  - enrich-comp #53229710623 01:31Z — 요청 5 · put 5 · new

