# 엑셀 항목 보강 결과 (2026-12-14T09:08Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 4ddb6534 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 7/10개** (상품 2872/4323개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

Aerie · American Eagle · Apiece Apart · Poetry · Shopbop · Sweaty betty · Wrap

전체 평균은 아직입니다 — 혼용률 90% · 컬러웨이 91%.
기준 95% 까지 216개, 목표 99% 까지 389개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 4323개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 3891 | 90% | +11 |
| 컬러웨이 | 3945 | 91% | +13 |

- 검색 인덱스 재구축: 19487개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (10) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| Reformation | — | 474/800 (59%) | 557/800 (70%) | 혼용률 +0 컬러 +0 | 실패 정보없음 42·직접차단 42·보관본없음 11·아카이브오류 8 |
| Oysho | — | 411/481 (85%) | 411/481 (85%) | 혼용률 +0 컬러 +0 |  |
| Poetry | ✅ | 293/307 (95%) | 297/307 (97%) | 혼용률 +0 컬러 +0 |  |
| Apiece Apart | ✅ | 87/90 (97%) | 89/90 (99%) | 혼용률 +0 컬러 +0 |  |
| Wrap | ✅ | 369/379 (97%) | 374/379 (99%) | 혼용률 +0 컬러 +0 |  |
| The upside | — | 168/170 (99%) | 122/170 (72%) | 혼용률 +0 컬러 +0 |  |
| Aerie | ✅ | 414/418 (99%) | 418/418 (100%) | 혼용률 +4 컬러 +5 | 성공 페이지 5·impit 5 |
| Sweaty betty | ✅ | 472/474 (100%) | 473/474 (100%) | 혼용률 +1 컬러 +1 | 성공 페이지 1 |
| American Eagle | ✅ | 637/638 (100%) | 638/638 (100%) | 혼용률 +1 컬러 +2 | 성공 페이지 2·impit 2 |
| Shopbop | ✅ | 566/566 (100%) | 566/566 (100%) | 혼용률 +5 컬러 +5 | 성공 페이지 5 |

## 상품 상세(설명·디테일·사진 전부·컬러 전부) — 이번 실행에서 읽은 브랜드 4개

별도 저장 칸(detail:<site>)에 쌓인다. 상품 수 대비 — 설명 1548 · 디테일 1548 · 사진 1548 · 컬러 전부 1136 / 2096

| 브랜드 | 상품 | 설명 | 디테일 | 사진 | 컬러 전부 | 이번 +N | 가드(설명 보류·글머리표 뺌) | 저장 크기 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| American Eagle | 638 | 638 | 638 | 638 | 638 | +2 | 0·0 | 436KB |
| Shopbop | 566 | 80 | 80 | 80 | 80 | +1 | 0·6 | 223KB |
| Sweaty betty | 474 | 412 | 412 | 412 | 0 | +0 | 0·0 | 413KB |
| Aerie | 418 | 418 | 418 | 418 | 418 | +5 | 0·0 | 335KB |

<details><summary>가드가 뺀 글(브랜드 대부분에 똑같이 붙은 글 — 사이트 공통 문구로 보고 저장하지 않음)</summary>

- Shopbop · 글머리표 — model measurements · view all model measurements · fit info fit info · model measurements model measurements

</details>

## 웹 아카이브 층

조회 19/250개(브랜드당 40) · 요청 26회 · 429 8 · 5xx 0 · 네트워크 오류 0 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: HTTP 429)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Reformation | 42 | 0 | 0 | 11 | 0 | 0 | 8 | 0 | 143s |
| Shopbop | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 1s |
| Aerie | 5 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |
| American Eagle | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1s |
| Sweaty betty | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1s |

사유별 개수: 보관본 없음 11 · 아카이브 오류 8

<details><summary>사유별 예시(최대 5개)</summary>

**보관본 없음**

- Reformation — https://www.thereformation.com/products/valina-knit-top/1321273MCY.html
- Reformation — https://www.thereformation.com/products/lael-top/1321262CHC.html
- Reformation — https://www.thereformation.com/products/dorthea-top/1319557SVQ.html
- Reformation — https://www.thereformation.com/products/thatcher-silk-twill-top/1320740FDL.html
- Reformation — https://www.thereformation.com/products/rocco-knit-top/1321431BLK.html

**아카이브 오류**

- Reformation — https://www.thereformation.com/products/blythe-silk-top/1320738OCE.html — HTTP 429
- Reformation — https://www.thereformation.com/products/brynn-linen-top/1319586WHT.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/ephron-silk-twill-top/1320749CSP.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/apricot-top/1319768WHT.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/nox-knit-cardigan-set/1321146CHN.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #49248990356) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 10회(재시도 포함) · **KV put 10** (overlay 5 · details 4 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 10회
- 오늘(UTC 2026-12-14) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 167 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 533/1000
  - browser-collect/oysho #49241013410 08:47Z — 요청 1 · put 1 · delete 1
  - enrich-comp #49248990356 09:04Z — 요청 166 · put 166 · full

