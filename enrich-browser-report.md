# 혼용률 보강 — 진짜 크롬 (2026-12-26 01:06Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 501개 · **채움 42개** (8%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 624 | 82 | **0** | 0 | 4 | 78 | 0 |
| J crew | firefox · 차선 | 228 | 5 | **2** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 734 | 4 | **0** | 0 | 4 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **13** | 102 | 3 | 2 | 0 |
| The upside | firefox 새 창 · 차선 | 170 | 2 | **0** | 2 | 0 | 0 | 0 |
| WHBM | firefox 새 창 · 차선 | 412 | 8 | **0** | 2 | 4 | 2 | 0 |
| Gap | firefox · 차선 | 466 | 1 | **1** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 585 | 26 | **26** | 0 | 0 | 0 | 0 |
| The white company | firefox | 85 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 102 | 9 | **0** | 0 | 0 | 9 | 0 |
| Fatface | playwright | 554 | 120 | **0** | 0 | 0 | 120 | 0 |
| Joules | firefox | 516 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): Chico's(firefox 8일 · 차선) · Addidas(firefox 6일) · Anthropologie(firefox 3일) · FP Movement(firefox 8일) · Free People(firefox 6일) · Garnet hill(firefox 6일) · Loft(firefox 13일) · H&M(firefox 3일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- Zara · DRAPED KNIT TOP — https://www.zara.com/us/en/draped-knit-top-p03921120.html?v1=618935450
  > ZARA United States / New Collection Online
- Zara · LYOCELL MOCK NECK TOP — https://www.zara.com/us/en/lyocell-mock-neck-top-p00858731.html?v1=624596343
  > ZARA United States / New Collection Online
- Zara · POLIAMIDE BLEND BUSTIER TOP — https://www.zara.com/us/en/poliamide-blend-bustier-top-p01355457.html?v1=619023901
  > ZARA United States / New Collection Online
- Zara · ZW COLLECTION LACE CAMISOLE TOP — https://www.zara.com/us/en/zw-collection-lace-camisole-top-p01758204.html?v1=623449612
  > ZARA United States / New Collection Online
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop girls Shop boys It's never too late
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK WOOL BLEND BOMBER JACKET $350 -35% $220 Colour Br
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 -35% $150
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 -50% $120 Colour Black ADD 
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hi

</details>

<details><summary>읽은 혼용률 42개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| J crew | [CZ999](https://www.jcrew.com/p/womens/categories/clothing/tees-and-tanks/CZ999) | Cotton 100% |  |
| J crew | [DA001](https://www.jcrew.com/p/womens/categories/clothing/tees-and-tanks/DA001) | Cotton 100% |  |
| Reformation | [Iris Knit Top - Pavement](https://www.thereformation.com/products/iris-knit-top/1318710PVT.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Raya Fitted Silk Shirt - Purple](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179PRP.html) | Silk 100% |  |
| Reformation | [Ezra Slim Fit Long Sleeve - La Viola](https://www.thereformation.com/products/ezra-slim-fit-long-sleeve/1316457GAV.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Noelle Tee - Fig Jam With Skyline](https://www.thereformation.com/products/noelle-tee/1320260FWQ.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [pullovers](https://www.thereformation.com/sweaters/pullover-sweaters) | Cashmere 95% |  |
| Reformation | [wool](https://www.thereformation.com/sweaters/wool-sweaters) | Wool 100% |  |
| Reformation | [1319252HRY.html](https://www.thereformation.com/products/jonie-cashmere-oversized-scoop-neck/1319252HRY.html) | Cashmere 95% / Wool 5% ‖ Cashmere 100% | ⚠ 두 줄 |
| Reformation | [Jesse Sheer Regenerative Merino Sweater Top - Memory Lane](https://www.thereformation.com/products/jesse-sheer-regenerative-merino-sweater-top/1321067MEU.html) | Wool 100% |  |
| Reformation | [Aria Cashmere Turtleneck](https://www.thereformation.com/products/aria-cashmere-turtleneck/1320407BLK.html) | Cashmere 95% / Wool 5% ‖ Cashmere 100% | ⚠ 두 줄 |
| Reformation | [Cove Cashmere Oversized Crew](https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169BLK.html) | Cashmere 95% / Wool 5% ‖ Cashmere 100% | ⚠ 두 줄 |
| Reformation | [Olina Cropped Pant Es - Chartreuse](https://www.thereformation.com/products/olina-cropped-pant-es/1321311USE.html) | Viscose 68% / Polyester 32% |  |
| Reformation | [Olina Cropped Pant Es - Navy](https://www.thereformation.com/products/olina-cropped-pant-es/1321311NVY.html) | Viscose 68% / Polyester 32% |  |
| Reformation | [Olina Cropped Pant Es - Dark Purple](https://www.thereformation.com/products/olina-cropped-pant-es/1321311DPU.html) | Viscose 68% / Polyester 32% |  |
| Gap | [Adult Heavyweight Oversized Hoodie](https://www.gap.com/browse/product.do?pid=821270272) | Cotton 86% / Polyester 14% |  |
| Banana Republic | [Stretch-Satin Open-Back Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1202337012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Cotton Utility Maxi Shirt Dress](https://bananarepublic.gap.com/browse/product.do?pid=1182096022) | Cotton 100% |  |
| Banana Republic | [Mesh High-Neck Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180325042) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Mesh Long-Sleeve Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180120022) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Linen Corset Button-Down Dress](https://bananarepublic.gap.com/browse/product.do?pid=1183120002) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Banana Republic | [Mesh High-Neck Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180325052) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Aurelia Italian Satin Trapeze Dress](https://bananarepublic.gap.com/browse/product.do?pid=909589032) | Viscose 100% |  |
| Banana Republic | [Denim Shift Dress](https://bananarepublic.gap.com/browse/product.do?pid=743577032) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Stretch-Sateen Double-Slit Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1182129002) | Cotton 57% / Modal 40% / Elastane 3% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Viscose Buttoned Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=915535012) | Viscose 100% |  |
| Banana Republic | [Cotton Twill Paneled Shirt Dress](https://bananarepublic.gap.com/browse/product.do?pid=915548022) | Cotton 100% |  |
| Banana Republic | [Ponte + Stretch-Satin Racerback Tank Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180168002) | Viscose 51% / Nylon 42% / Elastane 7% ‖ Viscose 99% / Elastane 1% | ⚠ 두 줄 |
| Banana Republic | [Mesh Tank Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=900095012) | Nylon 100% |  |
| Banana Republic | [Denim Side-Button Mini Dress](https://bananarepublic.gap.com/browse/product.do?pid=915529002) | Cotton 100% |  |
| Banana Republic | [Stretch-Satin Open-Back Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1202337002) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Matte Jersey Asymmetrical Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1182184002) | Viscose 100% |  |
| Banana Republic | [Stretch-Cotton Pleated Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=911318012) | Cotton 97% / Elastane 3% |  |
| Banana Republic | [Wide-Leg Drawstring Pant in TENCEL™-Cotton-Linen](https://bananarepublic.gap.com/browse/product.do?pid=1183111012) | Lyocell 48% / Cotton 33% / Linen 19% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311032) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [High-Rise Flare Italian Lightweight Wool Pant with Side Slit](https://bananarepublic.gap.com/browse/product.do?pid=915757012) | Wool 98% / Elastane 2% |  |
| Banana Republic | [High-Rise Cotton-Linen Barrel Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180264002) | Cotton 86% / Linen 14% |  |
| Banana Republic | [High-Rise Modern Flare Wool-Blend Pant with Side Slit](https://bananarepublic.gap.com/browse/product.do?pid=1182782002) | Wool 53% / Polyester 43% / Elastane 4% |  |
| Banana Republic | [Ripstop Cotton Paperbag Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180275022) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Barrel Cotton Poplin Pant](https://bananarepublic.gap.com/browse/product.do?pid=903090012) | Cotton 100% |  |
| Banana Republic | [Mid-Rise Barrel Cotton Poplin Pant](https://bananarepublic.gap.com/browse/product.do?pid=903090022) | Cotton 100% |  |
| Banana Republic | [Ripstop Cotton Paperbag Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180275002) | Cotton 98% / Elastane 2% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 12 · KV put 12 (오버레이 6 · 상세 6) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 428
