# 엑셀 항목 보강 결과 (2026-12-12T10:46Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 4ddb6534 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 3/8개** (상품 1200/3202개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

Lucky Brand · Me+Em · Nike

전체 평균은 아직입니다 — 혼용률 85% · 컬러웨이 82%.
기준 95% 까지 414개, 목표 99% 까지 542개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 3202개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 2711 | 85% | +15 |
| 컬러웨이 | 2628 | 82% | +18 |

- 검색 인덱스 재구축: 19469개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (8) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| Reformation | — | 462/800 (58%) | 528/800 (66%) | 혼용률 +0 컬러 +0 | 실패 정보없음 30·직접차단 30·보관본없음 10·아카이브오류 8 |
| Oysho | — | 412/482 (85%) | 412/482 (85%) | 혼용률 +0 컬러 +0 |  |
| Leset | — | 200/232 (86%) | 227/232 (98%) | 혼용률 +0 컬러 +0 |  |
| On | — | 252/268 (94%) | 268/268 (100%) | 혼용률 +1 컬러 +1 | 성공 페이지 1 |
| Nike | ✅ | 525/552 (95%) | 547/552 (99%) | 혼용률 +10 컬러 +12 | 성공 페이지 12 |
| Me+Em | ✅ | 498/505 (99%) | 503/505 (100%) | 혼용률 +4 컬러 +5 | 성공 페이지 5 |
| Sessun | — | 219/220 (100%) | 0/220 (0%) | 혼용률 +0 컬러 +0 |  |
| Lucky Brand | ✅ | 143/143 (100%) | 143/143 (100%) | 혼용률 +0 컬러 +0 |  |

## 상품 상세(설명·디테일·사진 전부·컬러 전부) — 이번 실행에서 읽은 브랜드 3개

별도 저장 칸(detail:<site>)에 쌓인다. 상품 수 대비 — 설명 1286 · 디테일 1288 · 사진 1281 · 컬러 전부 1276 / 1325

| 브랜드 | 상품 | 설명 | 디테일 | 사진 | 컬러 전부 | 이번 +N | 가드(설명 보류·글머리표 뺌) | 저장 크기 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| Nike | 552 | 550 | 550 | 543 | 538 | +11 | 0·0 | 793KB |
| Me+Em | 505 | 497 | 499 | 499 | 499 | +0 | 0·0 | 426KB |
| On | 268 | 239 | 239 | 239 | 239 | +1 | 0·0 | 344KB |

## 웹 아카이브 층

조회 18/250개(브랜드당 40) · 요청 34회 · 429 8 · 5xx 8 · 네트워크 오류 0 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: HTTP 429)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Reformation | 30 | 0 | 0 | 10 | 0 | 0 | 8 | 0 | 215s |
| Nike | 12 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 3s |
| Me+Em | 5 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 3s |
| On | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |

사유별 개수: 보관본 없음 10 · 아카이브 오류 8

<details><summary>사유별 예시(최대 5개)</summary>

**보관본 없음**

- Reformation — https://www.thereformation.com/products/thatcher-top/1320742BLK.html
- Reformation — https://www.thereformation.com/products/silvia-top/1319257BKQ.html
- Reformation — https://www.thereformation.com/products/teddy-silk-top/1304142LCK.html
- Reformation — https://www.thereformation.com/products/alessandra-knit-top/1320998BLU.html
- Reformation — https://www.thereformation.com/products/talia-tee/1318544WHT.html

**아카이브 오류**

- Reformation — https://www.thereformation.com/products/vida-linen-low-rise-pant/1315186OAT.html — HTTP 429
- Reformation — https://www.thereformation.com/products/jesse-sheer-regenerative-merino-sweater-top/1321067CCV.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/maelani-dress/1320580OGN.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/cova-knit-top/1321145SCJ.html?dwvar_1321145SCJ_color=SCJ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/rua-bodysuit/1321267BKQ.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #48904432568) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 8회(재시도 포함) · **KV put 8** (overlay 4 · details 3 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 8회
- 오늘(UTC 2026-12-12) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 232 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 468/1000
  - browser-collect/oysho #48959904149 10:30Z — 요청 1 · put 1 · delete 1
  - enrich-comp #48904432568 00:30Z — 요청 150 · put 150 · full
  - enrich-comp #48963274404 10:36Z — 요청 81 · put 81 · new

