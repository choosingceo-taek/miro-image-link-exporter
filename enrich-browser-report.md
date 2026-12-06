# 혼용률 보강 — 진짜 크롬 (2026-12-06 02:32Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 500개 · **채움 84개** (17%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 400 | 27 | **27** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 222 | 40 | **36** | 3 | 1 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 685 | 7 | **0** | 0 | 7 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **17** | 97 | 4 | 2 | 0 |
| The upside | firefox 새 창 · 차선 | 262 | 6 | **2** | 3 | 1 | 0 | 0 |
| Gap | firefox · 차선 | 470 | 2 | **2** | 0 | 0 | 0 | 0 |
| Prana | firefox | 103 | 8 | **0** | 0 | 0 | 8 | 0 |
| Coldwatercreek | firefox | 207 | 2 | **0** | 1 | 1 | 0 | 0 |
| Abercrombie & Fitch | firefox | 220 | 48 | **0** | 0 | 48 | 0 | 0 |
| Loft | firefox | 705 | 120 | **0** | 0 | 120 | 0 | 0 |
| &Other Stories | firefox | 476 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 1일 · 차선) · Chico's(firefox 14일 · 차선) · Addidas(firefox 11일) · Anthropologie(firefox 9일) · Fatface(firefox 11일) · FP Movement(firefox 14일) · Free People(firefox 12일) · Garnet hill(firefox 12일) · Joules(firefox 10일) · Lululemon(firefox 9일) · H&M(firefox 9일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content New arrivals are here… Shop women Shop men Shop girls Shop boys Up to 40% off wintery picks* Shop women Shop men Sh
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER LACE-UP SHOES $240 Colour White ADD TO
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a black, closed-toe, slingback flat shoe with a — https://www.massimodutti.com/us/soft-leather-mule-l11519850
  > Soft leather mule · Black · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER MULE $220 Colour Black ADD TO BASKET Ref. 1519/
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Free shipping on every
- Reformation · knitted tops — https://www.thereformation.com/sweaters/sweater-tops
  > Sweater Tops / Sustainable Sweaters / Reformation / Reformation Skip to main content Read our latest Sustainability Report. Right here. Free shipping on everyth
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Free shipping on everything. Read
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Free shipping on everything. Read our latest Sustainability

</details>

<details><summary>읽은 혼용률 84개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=605300570) | Cotton 100% |  |
| Zara | [RAGLAN T-SHIRT](https://www.zara.com/us/en/raglan-t-shirt-p04174709.html?v1=605316162) | Modal 95% / Elastane 5% |  |
| Zara | [DOUBLE LAYER LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/double-layer-long-sleeve-t-shirt-p01044648.html?v1=607258294) | Polyester 48% / Modal 48% / Elastane 4% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424807.html?v1=617320931) | Cotton 100% |  |
| Zara | [RIBBED SNAPS T-SHIRT](https://www.zara.com/us/en/ribbed-snap-t-shirt-p03641849.html?v1=563585856) | Cotton 95% / Elastane 5% |  |
| Zara | [MOCK NECK T-SHIRT](https://www.zara.com/us/en/mock-neck-t-shirt-p03641857.html?v1=607225060) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [INTERLOCK LONG-SLEEVE T-SHIRT](https://www.zara.com/us/en/long-sleeve-interlock-t-shirt-p04174639.html?v1=594238103) | Cotton 100% |  |
| Zara | [SHORT SLEEVE CROP TOP](https://www.zara.com/us/en/short-sleeve-crop-top-p02335299.html?v1=555530059) | Cotton 95% / Elastane 5% |  |
| Zara | [FLUID TEXT T-SHIRT](https://www.zara.com/us/en/fluid-text-t-shirt-p00264141.html?v1=557451555) | Cotton 50% / Modal 50% |  |
| Zara | [WIDE STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/wide-strap-polyamide-t-shirt-p03905681.html?v1=619023307) | Nylon 94% / Elastane 6% |  |
| Zara | [COTTON TANK TOP](https://www.zara.com/us/en/cotton-strap-top-p04424626.html?v1=547344105) | Cotton 50% / Modal 50% |  |
| Zara | [MESH MOCK NECK T-SHIRT](https://www.zara.com/us/en/mesh-mock-neck-t-shirt-p01198470.html?v1=606162827) | Nylon 86% / Elastane 14% |  |
| Zara | [Basic Hoodie](https://www.zara.com/us/en/basic-hoodie-p04174717.html?v1=582588444) | Cotton 72% / Polyester 28% |  |
| Zara | [HOODED BOMBER SWEATSHIRT](https://www.zara.com/us/en/hooded-bomber-sweatshirt-p03046040.html?v1=545436944) | Viscose 79% / Nylon 14% / Elastane 7% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [FRUIT OF THE LOOM™ CONTRAST COLLAR SWEATSHIRT](https://www.zara.com/us/en/fruit-of-the-loom--contrast-collar-sweatshirt-p04644125.html?v1=566689037) | Cotton 100% |  |
| Zara | [CHECKED BOW BLOUSE](https://www.zara.com/us/en/plaid-blouse-with-bow-p05029133.html?v1=556190863) | Cotton 100% |  |
| Zara | [ZW COLLECTION 100% SILK GATHERED BACK SHIRT](https://www.zara.com/us/en/zw-collection-100-silk-ruched-back-shirt-p04542111.html?v1=591508654) | Silk 100% |  |
| Zara | [ZW COLLECTION PLEATED BLOUSE](https://www.zara.com/us/en/zw-collection-pleated-blouse-p04530144.html?v1=591508652) | Viscose 95% / Wool 5% |  |
| Zara | [SLEEVELESS BOW BLOUSE](https://www.zara.com/us/en/sleeveless-tie-blouse-p08741113.html?v1=545485938) | Cotton 55% / Polyester 45% |  |
| Zara | [PLEATED POPLIN SHIRT](https://www.zara.com/us/en/pleated-poplin-shirt-p08059577.html?v1=606015095) | Cotton 100% |  |
| Zara | [SEMI-CLEAR BEADED BLOUSE](https://www.zara.com/us/en/beaded-semi-clear-blouse-p05770124.html?v1=578135172) | Polyester 100% |  |
| Zara | [POPLIN PINTUCK SHIRT](https://www.zara.com/us/en/pleated-poplin-shirt-p04387279.html?v1=568746440) | Cotton 100% |  |
| Zara | [ZW COLLECTION MANDARIN COLLAR SHIRT](https://www.zara.com/us/en/zw-collection-mandarin-collar-shirt-p04786292.html?v1=599226728) | Lyocell 88% / Polyester 12% |  |
| Zara | [ZW COLLECTION COMBINED KNIT DRESS](https://www.zara.com/us/en/zw-collection-combined-knit-dress-p00253701.html?v1=584040064) | Acrylic 45% / Nylon 35% / Wool 20% |  |
| Zara | [ZW COLLECTION SATIN PEPLUM DRESS](https://www.zara.com/us/en/zw-collection-satin-peplum-dress-p02532156.html?v1=595638463) | Polyester 100% |  |
| Zara | [FAUX LEATHER GATHERED MIDI DRESS](https://www.zara.com/us/en/leather-effect-gathered-midi-dress-p04772212.html?v1=616715135) | Polyester 100% |  |
| Zara | [HIGH-NECK MINI DRESS](https://www.zara.com/us/en/high-neck-mini-dress-p08519766.html?v1=585302492) | Polyester 56% / Viscose 40% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| J crew | [DA003](https://www.jcrew.com/p/womens/categories/clothing/tees-and-tanks/DA003) | Cotton 100% |  |
| J crew | [CX693](https://www.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/pullovers/CX693) | Cotton 89% / Polyester 11% |  |
| J crew | [CT119](https://www.jcrew.com/p/womens/categories/clothing/shirts-and-tops/CT119) | Linen 100% |  |
| J crew | [CZ321](https://www.jcrew.com/p/womens/categories/clothing/sweaters/cardigan/CZ321) | Alpaca 34% / Wool 34% / Nylon 29% / Elastane 3% |  |
| J crew | [MQ390](https://www.jcrew.com/m/womens/categories/clothing/sweaters/pullovers/MQ390) | Acrylic 52% / Alpaca 26% / Wool 18% |  |
| J crew | [MQ430](https://www.jcrew.com/m/womens/categories/clothing/pajamas-and-intimates/pajama-sets/MQ430) | Cotton 100% |  |
| J crew | [MQ399](https://www.jcrew.com/m/womens/categories/clothing/sweaters/pullovers/MQ399) | Alpaca 34% / Wool 34% / Nylon 29% / Elastane 3% |  |
| J crew | [CY458](https://www.jcrew.com/p/womens/categories/clothing/pajamas-and-intimates/pajama-sets/CY458) | Cotton 100% |  |
| J crew | [MQ401](https://www.jcrew.com/m/womens/categories/clothing/sweaters/pullovers/MQ401) | Wool 100% |  |
| J crew | [MQ391](https://www.jcrew.com/m/womens/categories/clothing/sweaters/cardigan/MQ391) | Acrylic 50% / Alpaca 28% / Wool 21% |  |
| J crew | [CY356](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CY356) | Wool 100% |  |
| J crew | [CZ518](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CZ518) | Wool 100% |  |
| J crew | [CZ312](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CZ312) | Cotton 100% |  |
| J crew | [MQ294](https://www.jcrew.com/m/womens/categories/clothing/pants/flare/MQ294) | Polyester 66% / Viscose 28% / Elastane 6% |  |
| J crew | [DA127](https://www.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/zipups/DA127) | Polyester 100% |  |
| J crew | [CY443](https://www.jcrew.com/p/womens/categories/clothing/pajamas-and-intimates/pajama-bottoms/CY443) | Cotton 100% |  |
| J crew | [MQ191](https://www.jcrew.com/m/womens/categories/clothing/sweaters/crewneck/MQ191) | Cashmere 100% |  |
| J crew | [DA672](https://www.jcrew.com/p/womens/categories/clothing/pants/barrel/DA672) | Polyester 100% |  |
| J crew | [DA230](https://www.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/pullovers/DA230) | Polyester 100% |  |
| J crew | [MQ429](https://www.jcrew.com/m/womens/categories/clothing/pajamas-and-intimates/pajama-sets/MQ429) | Cotton 100% |  |
| J crew | [CS085](https://www.jcrew.com/p/womens/categories/clothing/pants/wide-leg/CS085) | Cotton 100% |  |
| J crew | [CY447](https://www.jcrew.com/p/womens/categories/clothing/pajamas-and-intimates/robes/CY447) | Cotton 100% |  |
| J crew | [CY455](https://www.jcrew.com/p/womens/categories/clothing/pajamas-and-intimates/pajama-sets/CY455) | Cotton 100% |  |
| J crew | [CZ522](https://www.jcrew.com/p/womens/categories/clothing/sweaters/crewneck/CZ522) | Wool 59% / Nylon 23% / Acrylic 18% |  |
| J crew | [MQ184](https://www.jcrew.com/m/womens/categories/clothing/sweaters/pullovers/MQ184) | Cashmere 100% |  |
| J crew | [CY082](https://www.jcrew.com/p/womens/categories/clothing/coats-and-jackets/quilted-and-puffer/CY082) | Nylon 100% |  |
| J crew | [CZ326](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CZ326) | Wool 100% |  |
| J crew | [CP161](https://www.jcrew.com/p/womens/categories/clothing/dresses-and-jumpsuits/CP161) | Viscose 80% / Nylon 20% |  |
| J crew | [CX603](https://www.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/pullovers/CX603) | Cotton 100% |  |
| J crew | [CY081](https://www.jcrew.com/p/womens/categories/clothing/coats-and-jackets/faux-fur/CY081) | Nylon 100% |  |
| J crew | [CY079](https://www.jcrew.com/p/womens/categories/clothing/coats-and-jackets/faux-fur/CY079) | Polyester 100% |  |
| J crew | [CY463](https://www.jcrew.com/p/womens/categories/clothing/pajamas-and-intimates/pajama-bottoms/CY463) | Cotton 100% |  |
| J crew | [DA889](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/DA889) | Cotton 100% |  |
| J crew | [CY393](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CY393) | Cashmere 100% |  |
| J crew | [DB312](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/DB312) | Cashmere 100% |  |
| J crew | [DA125](https://www.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/zipups/DA125) | Polyester 100% |  |
| Reformation | [Iris Knit Top - Lipstick](https://www.thereformation.com/products/iris-knit-top/1318710LPS.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Malena Knit Top - Vitrine](https://www.thereformation.com/products/malena-knit-top/1321260VRQ.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Bowen Knit Top - Sangre](https://www.thereformation.com/products/bowen-knit-top/1321435SNG.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Demetria Top - Black](https://www.thereformation.com/products/demetria-top/1321126BLK.html) | Viscose 53% / Lyocell 25% / Linen 22% |  |
| Reformation | [Lanita Top - Black](https://www.thereformation.com/products/lanita-top/1320956BLK.html) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Reformation | [Thatcher Top - Tan Tiger](https://www.thereformation.com/products/thatcher-top/1320742TGT.html) | Viscose 100% |  |
| Reformation | [Liara Silk Top - Vitrine](https://www.thereformation.com/products/liara-silk-top/1321264VRQ.html) | Silk 100% |  |
| Reformation | [Rowan Crew Tee - Slate With Babygirl](https://www.thereformation.com/products/rowan-crew-tee/1316467SWG.html) | Cotton 100% |  |
| Reformation | [Carlina Knit Top - Lipstick](https://www.thereformation.com/products/carlina-knit-top/1321344LPS.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Soren Sheer Alpaca Sweater Top - Barley](https://www.thereformation.com/products/soren-sheer-alpaca-sweater-top/1318668BYX.html) | Alpaca 70% / Nylon 30% |  |
| Reformation | [Meg Wrap Sweater Coat - Espresso](https://www.thereformation.com/products/meg-wrap-sweater-coat/1318246SSO.html) | Wool 100% |  |
| Reformation | [1320433WHT.html](https://www.thereformation.com/products/mirelle-sweater/1320433WHT.html) | Alpaca 70% / Nylon 30% |  |
| Reformation | [Leven Knit Top - Black](https://www.thereformation.com/products/leven-knit-top/1320705BLK.html) | Polyester 100% |  |
| Reformation | [Ashley Regenerative Wool Zip Cardigan](https://www.thereformation.com/products/ashley-regenerative-wool-zip-cardigan/1321089ANB.html) | Wool 100% |  |
| Reformation | [Ashley Regenerative Wool Crew - Skye Donegal](https://www.thereformation.com/products/ashley-regenerative-wool-crew/1320628SDC.html) | Wool 100% |  |
| Reformation | [Leven Knit Top - Mushroom](https://www.thereformation.com/products/leven-knit-top/1320705MSM.html) | Polyester 100% |  |
| Reformation | [Raya Fitted Silk Shirt - Nebula](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179NBN.html) | Silk 100% |  |
| The upside | [LUMIERE JUNIPER KNIT PANT - GEO [USW226150]](https://www.theupside.com/lumiere-juniper-knit-pant-geo-usw226150/) | Cotton 98% / Nylon 2% |  |
| The upside | [JULIET PANT - MOCHA [USW425174]](https://www.theupside.com/juliet-pant-mocha-usw425174/) | Lyocell 66% / Cotton 34% |  |
| Gap | [VintageSoft Oversized Crew Sweatshirt](https://www.gap.com/browse/product.do?pid=1201982032) | Cotton 77% / Polyester 23% |  |
| Gap | [VintageSoft Baggy Sweatpants](https://www.gap.com/browse/product.do?pid=732776272) | Cotton 77% / Polyester 23% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 12 · KV put 12 (오버레이 6 · 상세 6) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 660
