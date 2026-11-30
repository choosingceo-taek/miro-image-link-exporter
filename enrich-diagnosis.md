# 혼용률 미채움 원인 (2026-11-30T04:23Z)

브랜드 12개 · 표본 96개

| 원인 | 표본 | 손댈 곳 |
|---|---:|---|
| 성공 | 0 | 재시도 창에 갇혀 있을 뿐 — RETRY_ALL=1 로 한 번 돌리면 채워진다 |
| 차단 | 63 | 서버 IP 로는 못 읽는다 — 확장(가정용 IP) 담당으로 옮겨야 한다 |
| 규칙 누락 | 0 | 페이지에 값이 있는데 못 뽑았다 — 추출 규칙을 고친다 |
| 정보 없음 | 33 | 사이트가 안 적는다 — 더 할 수 있는 게 없다 |

## ⛔ 확장 담당으로 옮겨야 하는 브랜드 (8)

표본의 절반 이상이 '차단'이다. 서버 프리페치가 아무리 돌아도 이 브랜드의
혼용률은 안 채워진다. Render 저장소의 `public/blocked-brands.json` 의
`brands` 에 넣으면 확장이 05:00 에 수집·보강한다.

| 브랜드 | 저장 키 | 빈 상품 | 표본 차단 |
|---|---|---:|---:|
| H&M | www2.hm.com.hm | 742/742 | 8/8 |
| Lululemon | shop.lululemon.com.lululemon | 347/367 | 8/8 |
| Joules | joules.com.joules | 416/443 | 8/8 |
| Addidas | adidas.com.addidas | 505/577 | 8/8 |
| Anthropologie | anthropologie.com.anthropologie | 588/698 | 8/8 |
| Free People | freepeople.com.freepeople | 354/451 | 8/8 |
| WHBM | whitehouseblackmarket.com.whbm | 355/459 | 8/8 |
| Chico's | chicos.com.chicos | 422/577 | 7/8 |

## — 사이트가 혼용률을 안 적는 브랜드 (4)

The white company · Patagonia · Oysho · Coldwatercreek

