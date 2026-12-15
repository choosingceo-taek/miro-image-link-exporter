# 엑셀 항목 보강 결과 (2026-12-15T16:08Z)

- 설정: 재시도 창 5일 · 추출 규칙 판 4ddb6534 · 한 사이트 요청 간격 0ms · Worker 우회 켬 · impit 켬

## 엑셀 열 개방 판정 (기준 95% · 목표 99%)

> 이 숫자는 **방금 쓴 값을 낙관적으로** 센 것이다 — KV 가 최종 일관성이라 쓴 직후에는
> 안 읽히는 일이 있어 일부러 그렇게 뒀다. 안정된 뒤의 실제 숫자는 `preflight.md` 를 본다.

**지금 두 열이 다 채워져 나오는 브랜드: 8/30개** (상품 2683/11675개)

패널은 뽑는 상품들만 보고 열을 연다 — 이 브랜드들은 오늘 뽑으면 컬러웨이·혼용률이 붙는다.

Aerie · American Eagle · Apiece Apart · Boldest · Cotton on · Madewell · Theory · Wrap

전체 평균은 아직입니다 — 혼용률 77% · 컬러웨이 68%.
기준 95% 까지 3139개, 목표 99% 까지 3606개 더 채워야 합니다.
(전체가 다 차기를 기다릴 필요는 없다 — 위 브랜드들은 이미 온전히 뽑힌다)

목표 항목: comp · 상품 11675개

| 항목 | 옳은 값 보유 | 채움률 | 이번 실행 |
|---|---:|---:|---:|
| 혼용률 | 9007 | 77% | +88 |
| 컬러웨이 | 7953 | 68% | +66 |

- 검색 인덱스 재구축: 19435개

백필은 브랜드당 800개·한 회차 40000개 상한이다. 목표 항목이 다 찬 상품과
5일 안에 시도해 본 상품은 건너뛴다 — 사이트가 안 적는 값을 영원히 다시 읽지 않기 위해서다.

## 브랜드별 채움률 (30) — 낮은 순

| 브랜드 | 엑셀 | 혼용률 | 컬러웨이 | 이번 실행 | 경로 |
|---|:-:|---:|---:|---:|---|
| Anthropologie | — | 243/706 (34%) | 249/706 (35%) | 혼용률 +0 컬러 +0 |  |
| Coldwatercreek | — | 72/197 (37%) | 123/197 (62%) | 혼용률 +0 컬러 +0 |  |
| Loft | — | 290/687 (42%) | 305/687 (44%) | 혼용률 +0 컬러 +0 | 실패 정보없음 4·껍데기 4·보관본없음 4 |
| &Other Stories | — | 157/346 (45%) | 166/346 (48%) | 혼용률 +0 컬러 +0 | 실패 정보없음 12·직접차단 12·보관본없음 8·아카이브오류 4 |
| Addidas | — | 236/516 (46%) | 261/516 (51%) | 혼용률 +0 컬러 +0 | 실패 정보없음 3·직접차단 4·오류 1·보관본없음 3·아카이브오류 1 |
| Free People | — | 297/625 (48%) | 298/625 (48%) | 혼용률 +0 컬러 +0 | 실패 정보없음 5·직접차단 5·보관본없음 1·아카이브오류 4 |
| Wilson | — | 63/109 (58%) | 90/109 (83%) | 혼용률 +0 컬러 +0 |  |
| Joules | — | 174/292 (60%) | 175/292 (60%) | 혼용률 +0 컬러 +0 |  |
| Arket | — | 245/393 (62%) | 247/393 (63%) | 혼용률 +0 컬러 +0 | 실패 정보없음 1·직접차단 1·보관본없음 1 |
| Reformation | — | 506/800 (63%) | 598/800 (75%) | 혼용률 +0 컬러 +0 | 실패 정보없음 8·직접차단 8·아카이브오류 8 |
| Oysho | — | 409/484 (85%) | 409/484 (85%) | 혼용률 +0 컬러 +0 | 실패 정보없음 7·직접차단 7·보관본없음 7 |
| Patagonia | — | 172/199 (86%) | 169/199 (85%) | 혼용률 +0 컬러 +0 |  |
| Carlhartt | — | 81/87 (93%) | 0/87 (0%) | 혼용률 +0 컬러 +0 |  |
| Chico's | — | 562/603 (93%) | 585/603 (97%) | 혼용률 +0 컬러 +0 |  |
| Vanessa bruno | — | 263/282 (93%) | 282/282 (100%) | 혼용률 +1 컬러 +1 | 성공 페이지 1 |
| Lululemon | ✅ | 289/305 (95%) | 298/305 (98%) | 혼용률 +0 컬러 +0 |  |
| Madewell | ✅ | 98/103 (95%) | 103/103 (100%) | 혼용률 +0 컬러 +0 |  |
| CCC | — | 773/800 (97%) | 426/800 (53%) | 혼용률 +8 컬러 +1 | 성공 쇼피JSON 8 |
| Apiece Apart | ✅ | 87/90 (97%) | 89/90 (99%) | 혼용률 +0 컬러 +0 |  |
| Wrap | ✅ | 369/379 (97%) | 374/379 (99%) | 혼용률 +0 컬러 +0 |  |
| L.L bean | — | 225/230 (98%) | 61/230 (27%) | 혼용률 +1 컬러 +1 | 성공 페이지 2·impit 2 |
| Whitestuff | — | 783/800 (98%) | 443/800 (55%) | 혼용률 +36 컬러 +20 | 성공 페이지 37·impit 37 |
| Cotton on | ✅ | 517/528 (98%) | 523/528 (99%) | 혼용률 +42 컬러 +43 | 성공 페이지 43 |
| Theory | ✅ | 385/392 (98%) | 386/392 (98%) | 혼용률 +0 컬러 +0 |  |
| Gerard darel | — | 140/142 (99%) | 89/142 (63%) | 혼용률 +0 컬러 +0 |  |
| Barbour | — | 167/169 (99%) | 17/169 (10%) | 혼용률 +0 컬러 +0 |  |
| Aerie | ✅ | 418/422 (99%) | 422/422 (100%) | 혼용률 +0 컬러 +0 |  |
| Sessun | — | 218/220 (99%) | 0/220 (0%) | 혼용률 +0 컬러 +0 |  |
| American Eagle | ✅ | 630/631 (100%) | 631/631 (100%) | 혼용률 +0 컬러 +0 |  |
| Boldest | ✅ | 138/138 (100%) | 134/138 (97%) | 혼용률 +0 컬러 +0 |  |

## 상품 상세(설명·디테일·사진 전부·컬러 전부) — 이번 실행에서 읽은 브랜드 5개

별도 저장 칸(detail:<site>)에 쌓인다. 상품 수 대비 — 설명 2313 · 디테일 1859 · 사진 1838 · 컬러 전부 57 / 2640

| 브랜드 | 상품 | 설명 | 디테일 | 사진 | 컬러 전부 | 이번 +N | 가드(설명 보류·글머리표 뺌) | 저장 크기 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| CCC | 800 | 734 | 256 | 723 | 0 | +8 | 0·0 | 823KB |
| Whitestuff | 800 | 652 | 652 | 652 | 0 | +28 | 0·0 | 459KB |
| Cotton on | 528 | 484 | 515 | 0 | 0 | +40 | 0·0 | 414KB |
| Vanessa bruno | 282 | 217 | 211 | 238 | 0 | +1 | 0·0 | 249KB |
| L.L bean | 230 | 226 | 225 | 225 | 57 | +2 | 0·0 | 784KB |

## 껍데기로 센 페이지 예 (4)

차단 화면은 아닌데 카탈로그 상품명이 화면 글에 없어 '사이트 미표기(none)'로 적지 않은 페이지.

- A woman in a plaid suit stands against a white wall with a l — https://www.loft.com/clothing/pants/catl000014/loft-versa-plaid-seasonless-stretch-flare-pants/781048.html
  >  · All jeans are $34!&nbsp; Shop Now&gt; All sweaters are $25!&nbsp; Shop Now&gt; Extra 70% off sale styles!&nbsp; Shop Sale&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track 
- A woman wearing a white floral-print sweater and dark purple — https://www.loft.com/clothing/sweaters/catl000012/bluebell-relaxed-v-neck-sweater/785619.html
  >  · All jeans are $34!&nbsp; Shop Now&gt; All sweaters are $25!&nbsp; Shop Now&gt; Extra 70% off sale styles!&nbsp; Shop Sale&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track 
- LOFT Versa Metallic Cropped Relaxed Tee — https://www.loft.com/clothing/tops/catl000011/loft-versa-metallic-cropped-relaxed-tee/768531.html
  >  · All jeans are $34!&nbsp; Shop Now&gt; All sweaters are $25!&nbsp; Shop Now&gt; Extra 70% off sale styles!&nbsp; Shop Sale&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track 
- Lately Cutout Linen Cotton Maxi Dress — https://www.loft.com/clothing/dresses/catl000013/lately-cutout-linen-cotton-maxi-dress/grp_777546_019033.html
  >  · All jeans are $34!&nbsp; Shop Now&gt; All sweaters are $25!&nbsp; Shop Now&gt; Extra 70% off sale styles!&nbsp; Shop Sale&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track 

## 웹 아카이브 층

조회 41/250개(브랜드당 40) · 요청 34회 · 429 5 · 5xx 0 · 네트워크 오류 0 · 쿼리 포함 주소로만 찾은 것 0 · **이 실행 도중 층을 껐다: 연속 실패 4회(마지막: HTTP 429)**

| 브랜드 | 시도 상품 | 혼용률(지금 페이지) | 혼용률(보관본) | 보관본 없음 | 보관본 거부 | 주소 거부 | 아카이브 오류 | 상한·최근 물음 | 걸린 시간 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Cotton on | 43 | 42 | 0 | 0 | 0 | 0 | 0 | 0 | 5s |
| Whitestuff | 37 | 36 | 0 | 0 | 0 | 0 | 0 | 0 | 13s |
| &Other Stories | 12 | 0 | 0 | 8 | 0 | 0 | 4 | 0 | 187s |
| CCC | 8 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 1s |
| Reformation | 8 | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 127s |
| Oysho | 7 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 77s |
| Free People | 5 | 0 | 0 | 1 | 0 | 0 | 4 | 0 | 205s |
| Loft | 4 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 49s |
| Addidas | 4 | 0 | 0 | 3 | 0 | 0 | 1 | 0 | 151s |
| L.L bean | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |
| Arket | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 11s |
| Vanessa bruno | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2s |

사유별 개수: 보관본 없음 24 · 아카이브 오류 17

<details><summary>사유별 예시(최대 5개)</summary>

**보관본 없음**

- Addidas — https://www.adidas.com/us/firebird-loose-track-pants/KW0228.html
- Arket — https://www.arket.com/en-ww/product/satin-tie-neck-dress-black-1376703001/
- Addidas — https://www.adidas.com/us/adizero-pro-running-techfit-top/LM0238.html
- Free People — https://www.freepeople.com/shop/midnight-drive-sweatpant-moto-trousers/
- Loft — https://www.loft.com/clothing/tops/catl000011/loft-versa-metallic-cropped-relaxed-tee/768531.html

**아카이브 오류**

- Free People — https://www.freepeople.com/shop/we-the-free-reef-curved-linen-cargo-pants/ — HTTP 429
- Free People — https://www.freepeople.com/shop/we-the-free-jet-set-knit-pull-on-pants/ — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Addidas — https://www.adidas.com/us/performance-golf-hoodie/HT1275.html — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/lewis-tee/1318252WHT.html?dwvar_1318252WHT_color=WHT — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)
- Reformation — https://www.thereformation.com/products/aylani-knit-top/1319748BLK.html?dwvar_1319748BLK_color=BLK — 아카이브 층 꺼짐: 연속 실패 4회(마지막: HTTP 429)

</details>


## KV 쓰기 (이번 실행)

- 실행 방식 **new** (auto — 오늘 full 보강 있음 #49453945998) · 1차(신상)만 · 재시도 창 지킴
- 보낸 저장 요청 18회(재시도 포함) · **KV put 18** (overlay 12 · details 5 · index 1) · 실패 0
- 저장본과 같아 보내지 않음 0 · 오늘 몫이 모자라 미룸 0
- 예전 방식(1·2·3차마다 저장)이었다면 같은 읽기 결과로 저장 요청 18회
- 오늘(UTC 2026-12-15) 이 저장소 잡이 쓴 put(장부, 이 실행 전): 316 · 예약분 300(서버 프리페치·크롬 확장·손 실행) · 이 실행에 허용된 몫 384/1000
  - browser-collect/extra #49560768868 16:02Z — 요청 9 · put 9 · delete 9
  - browser-collect/main #49560768868 15:42Z — 요청 23 · put 23 · delete 23
  - browser-collect/oysho #49560768868 15:12Z — 요청 1 · put 1 · delete 1
  - enrich-browser #49573915883 15:29Z — 요청 12 · put 12
  - enrich-comp #49453945998 03:33Z — 요청 152 · put 152 · full
  - enrich-comp #49569262445 15:09Z — 요청 110 · put 110 · new
  - enrich-comp #49570713827 15:10Z — 요청 9 · put 9 · new

