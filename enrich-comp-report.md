# 엑셀 항목 보강 결과 (2026-12-24T00:46Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 14d1f863 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 7/18개** (상품 3473/8289개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

Athleta · Banana Republic · Cotton on · Gap · Gestuz · J crew · Old Navy

전체 평균은 아직입니다 — 혼용률 82% · 컬러웨이 64%.
기준 95% 까지 2540개, 목표 99% 까지 2872개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 8289개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 6836 | 82% | +48 |
| 컬러웨이 | 5335 | 64% | +63 |

- 검색 인덱스 재구축: 19570개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (18) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| H&M | — | 0/741 (0%) | 4/741 (1%) | 혼용률 +0 컬러 +0 | 실패 정보없음 9·직접차단 9·보관본없음 8·아카이브오류 1 |
| Coldwatercreek | — | 76/201 (38%) | 124/201 (62%) | 혼용률 +0 컬러 +0 |  |
| Reformation | — | 487/800 (61%) | 582/800 (73%) | 혼용률 +0 컬러 +0 | 실패 정보없음 40·직접차단 40·보관본없음 2·아카이브오류 8 |
| Oysho | — | 407/486 (84%) | 407/486 (84%) | 혼용률 +0 컬러 +0 | 실패 정보없음 1·직접차단 1·보관본없음 1 |
| Leset | — | 172/196 (88%) | 191/196 (97%) | 혼용률 +0 컬러 +0 |  |
| J.mclaughlin | — | 489/534 (92%) | 12/534 (2%) | 혼용률 +0 컬러 +0 |  |
| Carlhartt | — | 84/90 (93%) | 2/90 (2%) | 혼용률 +0 컬러 +0 |  |
| J crew | ✅ | 119/125 (95%) | 125/125 (100%) | 혼용률 +0 컬러 +0 |  |
| Gestuz | ✅ | 630/654 (96%) | 652/654 (100%) | 혼용률 +0 컬러 +0 |  |
| Cotton on | ✅ | 533/549 (97%) | 542/549 (99%) | 혼용률 +40 컬러 +40 | 성공 페이지 41 / 가드 보류 1 |
| Whitestuff | — | 754/776 (97%) | 412/776 (53%) | 혼용률 +5 컬러 +1 | 성공 페이지 5·impit 9 / 미표기 2 / 실패 정보없음 4·껍데기 2·보관본없음 1·아카이브오류 1 |
| Gap | ✅ | 462/473 (98%) | 472/473 (100%) | 혼용률 +0 컬러 +0 |  |
| CCC | — | 614/628 (98%) | 50/628 (8%) | 혼용률 +0 컬러 +0 |  |
| Old Navy | ✅ | 682/696 (98%) | 695/696 (100%) | 혼용률 +0 컬러 +11 | 성공 우회 11 / 실패 직접차단 11 |
| Banana Republic | ✅ | 588/596 (99%) | 596/596 (100%) | 혼용률 +3 컬러 +11 | 성공 우회 11 / 실패 직접차단 11 |
| Sessun | — | 220/222 (99%) | 0/222 (0%) | 혼용률 +0 컬러 +0 |  |
| Gerard darel | — | 141/142 (99%) | 89/142 (63%) | 혼용률 +0 컬러 +0 |  |
| Athleta | ✅ | 378/380 (99%) | 380/380 (100%) | 혼용률 +0 컬러 +0 |  |

## 상품 상세(설명·디테일·사진 전부·컬러 전부) — 이번 실행에서 읽은 브랜드 4개

별도 저장 칸(detail:<site>)에 쌓인다. 상품 수 대비 — 설명 2416 · 디테일 2018 · 사진 1918 · 컬러 전부 1291 / 2617

| 브랜드 | 상품 | 설명 | 디테일 | 사진 | 컬러 전부 | 이번 +N | 가드(설명 보류·글머리표 뺌) | 저장 크기 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| Whitestuff | 776 | 626 | 624 | 626 | 0 | +4 | 0·0 | 480KB |
| Old Navy | 696 | 696 | 604 | 696 | 695 | +5 | 0·0 | 1254KB |
| Banana Republic | 596 | 596 | 245 | 596 | 596 | +1 | 0·0 | 1112KB |
| Cotton on | 549 | 498 | 545 | 0 | 0 | +25 | 0·0 | 469KB |

## 껍데기로 센 페이지 예 (2)

차단 화면은 아닌데 카탈로그 상품명이 화면 글에 없어 '사이트 미표기(none)'로 적지 않은 페이지.

- a man and woman standing in front of a desk with a typewrite — https://www.whitestuff.com/life-stuff-style/episode-29
  > Life, Stuff, Style: S1E29 The Letter Writers / White Stuff  / White Stuff · Life, Stuff, Style: S1E29 The Letter Writers / White Stuff / White Stuff GBP Shop Finder SALE SALE - FURTHER REDUCTIONS WOME
- christmas live shopping: a woman standing in front of a rack — https://www.whitestuff.com/virtual-shopping
  > Virtual Shop Our New Collection / White Stuff · Virtual Shop Our New Collection / White Stuff GBP Shop Finder SALE SALE - FURTHER REDUCTIONS WOMEN'S SALE MEN'S SALE ACCESSORIES SALE DRESSES SALE PARTY

## 저장 직전 가드가 보류한 혼용률 (1)

이 브랜드의 다른 상품에도 똑같이 되풀이되는 값이라 상품의 소재가 아니라 페이지 틀(메뉴·배너·추천 블록)의 글로 보고
저장하지 않았다(scripts/comp-guard.mjs). 칸은 비어 있고 재시도 기간이 지나면 다시 읽는다.

| 브랜드 | 상품 | 읽은 값 | 이유 |
|---|---|---|---|
| Cotton on | [Sara Babydoll Mini Dress, WHITE](https://cottonon.com/US/sara-babydoll-mini-dress/2061415-04.html) | Viscose 100% ‖ Cotton 100% | 여러 줄 값 11개 중 10개(91%)에 같은 줄 "Cotton 100%" · 짝 5종 |

## 웹 아카이브 층

조회 22/250개(브랜드당 40) · 요청 27회 · 429 0 · 5xx 1 · 네트워크 오류 6 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: fetch failed)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Cotton on | 41 | 40 | 0 | 0 | 0 | 0 | 0 | 0 | 5s |
| Reformation | 40 | 0 | 0 | 2 | 0 | 1 | 8 | 0 | 357s |
| Banana Republic | 11 | 3 | 0 | 0 | 0 | 8 | 0 | 0 | 3s |
| Old Navy | 11 | 0 | 0 | 0 | 0 | 11 | 0 | 0 | 2s |
| Whitestuff | 9 | 5 | 0 | 1 | 0 | 0 | 1 | 0 | 242s |
| H&M | 9 | 0 | 0 | 8 | 0 | 0 | 1 | 0 | 327s |
| Oysho | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 10s |

사유별 개수: 주소: 카테고리 경로 19 · 주소: 카테고리 이름 주소 1 · 보관본 없음 12 · 아카이브 오류 10

<details><summary>사유별 예시(최대 5개)</summary>

**주소: 카테고리 경로**

- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1180267012
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1180267002
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=445853082
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=713498002
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1180313012

**주소: 카테고리 이름 주소**

- Reformation — https://www.thereformation.com/tops/basic-tops

**보관본 없음**

- Oysho — https://www.oysho.com/gb/high-rise-flare-comfortlux-trousers-with-drawstring-l36329332
- Reformation — https://www.thereformation.com/products/aylani-knit-top/1319748BLK.html
- Whitestuff — https://www.whitestuff.com/life-stuff-style/episode-29
- H&M — https://www2.hm.com/en_us/productpage.1377384001.html
- H&M — https://www2.hm.com/en_us/productpage.1379478001.html

**아카이브 오류**

- Whitestuff — https://www.whitestuff.com/virtual-shopping — fetch failed
- Reformation — https://www.thereformation.com/products/veya-silk-top/1319462PRP.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: fetch failed)
- H&M — https://www2.hm.com/en_us/productpage.1378559002.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: fetch failed)
- Reformation — https://www.thereformation.com/products/avery-knit-top/1318573FDL.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: fetch failed)
- Reformation — https://www.thereformation.com/products/avery-knit-top/1318573BLK.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: fetch failed)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #51468947299) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 12회(재시도 포함) · **KV put 12** (overlay 7 · details 4 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 12회
- 오늘(UTC 2026-12-24) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 202 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 498/1000
  - browser-collect/extra #51462661234 00:38Z — 요청 14 · put 14 · delete 14
  - browser-collect/oysho #51462661234 00:17Z — 요청 1 · put 1 · delete 1
  - enrich-comp #51468947299 00:10Z — 요청 187 · put 187 · full

