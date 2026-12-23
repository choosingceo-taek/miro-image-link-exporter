# 엑셀 항목 보강 결과 (2026-12-23T00:42Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 14d1f863 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 6/16개** (상품 2589/7069개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

Athleta · Cotton on · Gap · Gestuz · J crew · Veronica Beard

전체 평균은 아직입니다 — 혼용률 79% · 컬러웨이 74%.
기준 95% 까지 1496개, 목표 99% 까지 1779개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 7069개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 5603 | 79% | +27 |
| 컬러웨이 | 5220 | 74% | +96 |

- 검색 인덱스 재구축: 19567개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (16) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| H&M | — | 0/741 (0%) | 4/741 (1%) | 혼용률 +0 컬러 +1 | 성공 페이지 1·impit 1 / 실패 정보없음 12·직접차단 12·보관본없음 3·아카이브오류 8 |
| Coldwatercreek | — | 76/201 (38%) | 123/201 (61%) | 혼용률 +1 컬러 +0 | 성공 페이지 2 |
| Wilson | — | 63/109 (58%) | 92/109 (84%) | 혼용률 +0 컬러 +0 |  |
| Reformation | — | 519/800 (65%) | 619/800 (77%) | 혼용률 +0 컬러 +0 | 실패 정보없음 19·직접차단 19·보관본없음 2·아카이브오류 8 |
| Oysho | — | 408/486 (84%) | 408/486 (84%) | 혼용률 +0 컬러 +0 |  |
| Old Navy | — | 628/694 (90%) | 678/694 (98%) | 혼용률 +0 컬러 +52 | 성공 우회 52 / 실패 정보없음 9·직접차단 61 |
| Carlhartt | — | 84/90 (93%) | 2/90 (2%) | 혼용률 +0 컬러 +0 |  |
| Banana Republic | — | 550/589 (93%) | 581/589 (99%) | 혼용률 +2 컬러 +14 | 성공 우회 14 / 실패 정보없음 8·직접차단 22 |
| J crew | ✅ | 199/209 (95%) | 209/209 (100%) | 혼용률 +0 컬러 +1 | 성공 페이지 1·impit 1 |
| Gestuz | ✅ | 632/656 (96%) | 654/656 (100%) | 혼용률 +0 컬러 +0 |  |
| Cotton on | ✅ | 532/547 (97%) | 538/547 (98%) | 혼용률 +23 컬러 +24 | 성공 페이지 24 / 가드 보류 1 |
| Gap | ✅ | 462/473 (98%) | 471/473 (100%) | 혼용률 +1 컬러 +4 | 성공 우회 4 / 실패 정보없음 1·직접차단 5 |
| CCC | — | 614/628 (98%) | 50/628 (8%) | 혼용률 +0 컬러 +0 |  |
| Gerard darel | — | 140/142 (99%) | 89/142 (63%) | 혼용률 +0 컬러 +0 |  |
| Veronica Beard | ✅ | 321/325 (99%) | 325/325 (100%) | 혼용률 +0 컬러 +0 |  |
| Athleta | ✅ | 375/379 (99%) | 377/379 (99%) | 혼용률 +0 컬러 +0 | 실패 정보없음 2·직접차단 2 |

## 상품 상세(설명·디테일·사진 전부·컬러 전부) — 이번 실행에서 읽은 브랜드 7개

별도 저장 칸(detail:<site>)에 쌓인다. 상품 수 대비 — 설명 2529 · 디테일 2031 · 사진 2029 · 컬러 전부 1824 / 3454

| 브랜드 | 상품 | 설명 | 디테일 | 사진 | 컬러 전부 | 이번 +N | 가드(설명 보류·글머리표 뺌) | 저장 크기 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| H&M | 741 | 4 | 0 | 4 | 0 | +1 | 0·0 | 1KB |
| Old Navy | 694 | 672 | 584 | 672 | 671 | +45 | 0·0 | 1250KB |
| Banana Republic | 589 | 581 | 243 | 581 | 581 | +11 | 0·0 | 1112KB |
| Cotton on | 547 | 499 | 546 | 0 | 0 | +24 | 0·0 | 459KB |
| Gap | 473 | 471 | 358 | 471 | 471 | +4 | 0·0 | 1265KB |
| J crew | 209 | 102 | 100 | 101 | 101 | +0 | 0·0 | 183KB |
| Coldwatercreek | 201 | 200 | 200 | 200 | 0 | +2 | 0·0 | 169KB |

## 저장 직전 가드가 보류한 혼용률 (1)

이 브랜드의 다른 상품에도 똑같이 되풀이되는 값이라 상품의 소재가 아니라 페이지 틀(메뉴·배너·추천 블록)의 글로 보고
저장하지 않았다(scripts/comp-guard.mjs). 칸은 비어 있고 재시도 기간이 지나면 다시 읽는다.

| 브랜드 | 상품 | 읽은 값 | 이유 |
|---|---|---|---|
| Cotton on | [Kaity Halter Midi Dress, REBECCA CHECK BLUE](https://cottonon.com/US/kaity-halter-midi-dress/2060437-08.html) | Cotton 85% / Polyester 15% ‖ Cotton 100% | 여러 줄 값 13개 중 12개(92%)에 같은 줄 "Cotton 100%" · 짝 5종 |

## 웹 아카이브 층

조회 21/250개(브랜드당 40) · 요청 15회 · 429 0 · 5xx 5 · 네트워크 오류 0 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: HTTP 503)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Old Navy | 61 | 0 | 0 | 0 | 0 | 61 | 0 | 0 | 12s |
| Cotton on | 24 | 23 | 0 | 0 | 0 | 0 | 0 | 0 | 3s |
| Banana Republic | 22 | 2 | 0 | 0 | 0 | 20 | 0 | 0 | 10s |
| Reformation | 19 | 0 | 0 | 2 | 0 | 1 | 8 | 0 | 112s |
| H&M | 13 | 0 | 0 | 3 | 0 | 0 | 8 | 0 | 135s |
| Gap | 5 | 1 | 0 | 0 | 0 | 4 | 0 | 0 | 3s |
| Coldwatercreek | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |
| Athleta | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 3s |
| J crew | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |

사유별 개수: 주소: 카테고리 경로 87 · 주소: 카테고리 이름 주소 1 · 보관본 없음 5 · 아카이브 오류 16

<details><summary>사유별 예시(최대 5개)</summary>

**주소: 카테고리 경로**

- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=909592012
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1180138012
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1182105042
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=899577002
- Banana Republic — https://bananarepublic.gap.com/browse/product.do?pid=1180193002

**주소: 카테고리 이름 주소**

- Reformation — https://www.thereformation.com/tops/going-out-tops

**보관본 없음**

- Reformation — https://www.thereformation.com/products/asher-oversized-long-sleeve-tee/1316459SVY.html
- Reformation — https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048HTR.html
- H&M — https://www2.hm.com/en_us/productpage.1387112001.html
- H&M — https://www2.hm.com/en_us/productpage.1379436001.html
- H&M — https://www2.hm.com/en_us/productpage.1370459003.html

**아카이브 오류**

- H&M — https://www2.hm.com/en_us/productpage.1358233004.html — HTTP 503
- H&M — https://www2.hm.com/en_us/productpage.1378884002.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 503)
- Reformation — https://www.thereformation.com/products/stella-cashmere-deep-v-neck-sweater/1321078LGR.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 503)
- Reformation — https://www.thereformation.com/tops/sleeveless — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 503)
- Reformation — https://www.thereformation.com/tops/long-sleeve — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 503)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #51206011302) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 17회(재시도 포함) · **KV put 17** (overlay 9 · details 7 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 17회
- 오늘(UTC 2026-12-23) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 181 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 519/1000
  - browser-collect/oysho #51197425586 00:15Z — 요청 1 · put 1 · delete 1
  - enrich-comp #51206011302 00:22Z — 요청 180 · put 180 · full

