# 혼용률 미채움 원인 (2026-12-21T02:25Z)

브랜드 12개 · 표본 96개

| 원인 | 표본 | 손댈 곳 |
|---|---:|---|
| 성공 | 0 | 재시도 창에 갇혀 있을 뿐 — RETRY_ALL=1 로 한 번 돌리면 채워진다 |
| 차단 | 72 | 서버 IP 로는 못 읽는다 — 확장(가정용 IP) 담당으로 옮겨야 한다 |
| 규칙 누락 | 21 | 페이지에 값이 있는데 못 뽑았다 — 추출 규칙을 고친다 |
| 정보 없음 | 3 | 사이트가 안 적는다 — 더 할 수 있는 게 없다 |

## ⛔ 확장 담당으로 옮겨야 하는 브랜드 (9)

표본의 절반 이상이 '차단'이다. 서버 프리페치가 아무리 돌아도 이 브랜드의
혼용률은 안 채워진다. Render 저장소의 `public/blocked-brands.json` 의
`brands` 에 넣으면 확장이 05:00 에 수집·보강한다.

| 브랜드 | 저장 키 | 빈 상품 | 표본 차단 |
|---|---|---:|---:|
| H&M | www2.hm.com.hm | 744/744 | 8/8 |
| Anthropologie | anthropologie.com.anthropologie | 432/696 | 8/8 |
| Free People | freepeople.com.freepeople | 309/593 | 8/8 |
| &Other Stories | stories.com.otherstories | 191/376 | 8/8 |
| Addidas | adidas.com.addidas | 246/516 | 8/8 |
| Garnet hill | garnethill.com.garnethill | 61/130 | 8/8 |
| FP Movement | freepeople.com.fpmovement | 157/390 | 8/8 |
| Joules | joules.com.joules | 90/226 | 8/8 |
| Fatface | fatface.com.fatface | 143/396 | 8/8 |

## 🔧 추출 규칙을 고쳐야 하는 브랜드 (3)

| 브랜드 | 저장 키 | 빈 상품 | 표본 규칙누락 |
|---|---|---:|---:|
| Coldwatercreek | coldwatercreek.com.coldwatercreek | 128/202 | 7/8 |
| Loft | loft.com.loft | 312/686 | 8/8 |
| Wilson | wilson.com.wilson | 46/109 | 6/8 |

### 못 뽑은 본문

**Coldwatercreek**
- (페이지 JSON/스크립트) `…argin: 0 auto; padding: 0; display: block; max-width: 100%; } #modal-size-chart .modal-body-inner .disclaimer { padding: 16px; border-radius: 4px; background: #f3f5f7; width: 100%; dis…`
- (페이지 JSON/스크립트) `…argin: 0 auto; padding: 0; display: block; max-width: 100%; } #modal-size-chart .modal-body-inner .disclaimer { padding: 16px; border-radius: 4px; background: #f3f5f7; width: 100%; dis…`

**Loft**
- (페이지 본문) `…ipping!&nbsp; Shop Now&gt; $20 sweaters!&nbsp; Shop Now&gt; 25% off cashmere!&nbsp; Shop Now&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track An Order StyleRewards styleREWAR…`
- (페이지 본문) `…ipping!&nbsp; Shop Now&gt; $20 sweaters!&nbsp; Shop Now&gt; 25% off cashmere!&nbsp; Shop Now&gt; true Order Status Order Status My Account Sign In Sign Up Wallet Track An Order StyleRewards styleREWAR…`

**Wilson**
- (페이지 본문) `…Anti-Odor Product Details Product details table Composition 88% Polyester Fabric Family Designed for compressive hold — a smooth, sculpting knit with UPF 40+ and quick-wicking tech, built for high-swe…`
- (페이지 본문) `…Anti-Odor Product Details Product details table Composition 73% Modal Fabric Family A seamless knitting technology that engineers the entire garment at the fabric level — spanning ultra-light to compr…`

