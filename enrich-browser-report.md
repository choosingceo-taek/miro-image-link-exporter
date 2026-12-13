# 혼용률 보강 — 진짜 크롬 (2026-12-13 09:08Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 371개 · **채움 65개** (18%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 500 | 37 | **37** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 227 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 708 | 6 | **0** | 0 | 6 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **27** | 88 | 4 | 1 | 0 |
| The upside | firefox 새 창 · 차선 | 248 | 5 | **0** | 4 | 1 | 0 | 0 |
| Athleta | firefox · 차선 | 392 | 1 | **1** | 0 | 0 | 0 | 0 |
| The white company | firefox | 83 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 104 | 8 | **0** | 0 | 0 | 8 | 0 |
| Garnet hill | playwright | 130 | 67 | **0** | 0 | 0 | 67 | 0 |
| Free People | playwright | 623 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 10일 · 차선) · Chico's(firefox 6일 · 차선) · Addidas(firefox 4일) · Anthropologie(firefox 1일) · Fatface(firefox 4일) · FP Movement(firefox 6일) · Loft(firefox 10일) · &Other Stories(firefox 7일) · H&M(firefox 1일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls Shop Boys It's here! Our second ap
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% 
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select styles. Order by 12/16 to 
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select 

</details>

<details><summary>읽은 혼용률 65개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p01058805.html?v1=547344101) | Polyester 65% / Lyocell 28% / Elastane 7% |  |
| Zara | [SUPIMA® FITTED T-SHIRT](https://www.zara.com/us/en/supima--fitted-t-shirt-p03431641.html?v1=621589188) | Cotton 100% |  |
| Zara | [HENLEY T-SHIRT](https://www.zara.com/us/en/henley-t-shirt-p04424632.html?v1=561441193) | Cotton 100% |  |
| Zara | [FITTED SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/fitted-short-sleeve-t-shirt-p04174325.html?v1=621858203) | Cotton 93% / Elastane 7% |  |
| Zara | [LYOCELL CREW NECK T-SHIRT](https://www.zara.com/us/en/lyocell-crew-neck-t-shirt-p02335655.html?v1=584098390) | Lyocell 95% / Elastane 5% |  |
| Zara | [SHORT SLEEVE OVERSIZE T-SHIRT](https://www.zara.com/us/en/oversized-short-sleeve-t-shirt-p05644820.html?v1=562322593) | Lyocell 100% |  |
| Zara | [RIBBED V-NECK T-SHIRT](https://www.zara.com/us/en/ribbed-v-neck-t-shirt-p01044631.html?v1=568647440) | Cotton 96% / Elastane 4% |  |
| Zara | [ANIMAL PRINT SWEATSHIRT](https://www.zara.com/us/en/animal-print-sweatshirt-p06050132.html?v1=588474028) | Cotton 81% / Polyester 19% |  |
| Zara | [EMBROIDERED BOW SWEATSHIRT](https://www.zara.com/us/en/embroidered-bow-sweatshirt-p04805126.html?v1=583478204) | Cotton 60% / Polyester 40% |  |
| Zara | [TEXT PRINT SWEATSHIRT](https://www.zara.com/us/en/text-sweatshirt-p03253103.html?v1=547294244) | Cotton 100% |  |
| Zara | [TEXT PRINT SWEATSHIRT](https://www.zara.com/us/en/text-print-zip-sweatshirt-p03253106.html?v1=547294237) | Cotton 100% |  |
| Zara | [COLLARED SWEATSHIRT](https://www.zara.com/us/en/lapel-collar-sweatshirt-p00858719.html?v1=562504735) | Cotton 100% |  |
| Zara | [COMBINATION SWEATSHIRT](https://www.zara.com/us/en/combined-sweatshirt-p00858722.html?v1=562504740) | Cotton 100% |  |
| Zara | [FLUORESCENT CROPPED HOODIE](https://www.zara.com/us/en/cropped-neon-hoodie-p05643112.html?v1=577883290) | Cotton 83% / Polyester 17% |  |
| Zara | [GINGHAM CHECK FLOCKED SHIRT](https://www.zara.com/us/en/flocked-gingham-shirt-p08548831.html?v1=607198472) | Viscose 66% / Polyester 34% |  |
| Zara | [POPLIN SHIRT WITH BACK BUTTON DARTS](https://www.zara.com/us/en/poplin-shirt-with-darts-and-back-button-p01971051.html?v1=605316554) | Cotton 100% |  |
| Zara | [HIGH COLLAR POPLIN SHIRT](https://www.zara.com/us/en/poplin-shirt-with-stand-up-collar-p02025534.html?v1=607198402) | Cotton 74% / Polyester 23% / Elastane 3% |  |
| Zara | [STRIPED POPLIN SHIRT WITH VOLUME](https://www.zara.com/us/en/striped-poplin-shirt-with-volume-p07732042.html?v1=574968796) | Cotton 79% / Nylon 19% / Elastane 2% |  |
| Zara | [SHORT SLEEVE SHIRT](https://www.zara.com/us/en/short-sleeve-shirt-p04764019.html?v1=545968965) | Cotton 100% |  |
| Zara | [ZW COLLECTION OVERSIZED CHECKED SHIRT](https://www.zara.com/us/en/zw-collection-oversized-plaid-shirt-p01343873.html?v1=557003169) | Viscose 100% |  |
| Zara | [TRF CROPPED DENIM OVERSHIRT](https://www.zara.com/us/en/trf-crop-denim-overshirt-p04730070.html?v1=554688630) | Cotton 100% |  |
| Zara | [FAUX LEATHER MIDI DRESS](https://www.zara.com/us/en/faux-leather-midi-dress-p09079981.html?v1=622010197) | Viscose 69% / Metallic 4% / Polyester 17% / Cotton 10% |  |
| Zara | [DRAPED MIDI DRESS](https://www.zara.com/us/en/draped-midi-dress-p02994625.html?v1=608052895) | Polyester 100% |  |
| Zara | [FAUX LEATHER DRESS WITH GOLD-TONE DETAIL](https://www.zara.com/us/en/faux-leather-dress-with-gold-tone-applique-p04387241.html?v1=554730274) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [PLEATED SLEEVE SHORT DRESS](https://www.zara.com/us/en/short-pleated-sleeve-dress-p08372291.html?v1=552289443) | Polyester 80% / Viscose 15% / Elastane 5% |  |
| Zara | [ZW COLLECTION WIDE-LEG STRIPED PANTS](https://www.zara.com/us/en/zw-collection-wide-leg-striped-pants-p02021863.html?v1=621589220) | Polyester 67% / Viscose 29% / Elastane 4% |  |
| Zara | [ZW COLLECTION POPLIN PANTS](https://www.zara.com/us/en/zw-collection-poplin-pants-p03736256.html?v1=547042369) | Cotton 65% / Polyester 35% |  |
| Zara | [BARREL SIDE TAB PANTS](https://www.zara.com/us/en/barrel-side-tab-pants-p01478130.html?v1=622010072) | Polyester 66% / Viscose 32% / Elastane 2% |  |
| Zara | [ZW COLLECTION CROPPED STRIPED PANTS](https://www.zara.com/us/en/zw-collection-cropped-striped-pants-p04840240.html?v1=555080369) | Cotton 100% |  |
| Zara | [ZW COLLECTION PLEATED PANTS](https://www.zara.com/us/en/zw-collection-pleated-pants-p04344245.html?v1=545410093) | Cotton 58% / Linen 42% |  |
| Zara | [WIDE-LEG CORDUROY PANTS](https://www.zara.com/us/en/wide-leg-corduroy-pants-p07484115.html?v1=605305353) | Cotton 100% |  |
| Zara | [BASIC STRAIGHT SWEAT PANTS WITH ADJUSTABLE HEM](https://www.zara.com/us/en/basic-straight-sweat-pants-with-adjustable-hem-p08417801.html?v1=619018304) | Cotton 59% / Polyester 41% |  |
| Zara | [COTTON POCKET PANTS](https://www.zara.com/us/en/cotton-pocket-pants-p03253811.html?v1=548574503) | Cotton 100% |  |
| Zara | [TECHNICAL FABRIC ELASTIC PANTS](https://www.zara.com/us/en/technical-fabric-elastic-pants-p05427505.html?v1=593899418) | Nylon 100% |  |
| Zara | [SOFT PANTS](https://www.zara.com/us/en/soft-pants-p05067678.html?v1=584978363) | Polyester 79% / Viscose 21% |  |
| Zara | [FROG FASTENING CAPRI PANTS](https://www.zara.com/us/en/frog-fastening-capri-trousers-p06050809.html?v1=559699666) | Cotton 100% |  |
| Zara | [OVERSIZED CHINO PANTS](https://www.zara.com/us/en/oversize-chino-pants-p06929255.html?v1=613935748) | Cotton 100% |  |
| Reformation | [Thistle Top - Bright White](https://www.thereformation.com/products/thistle-top/1320160BGW.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Calie Tank - Mole](https://www.thereformation.com/products/calie-tank/1310381OOL.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Liam Oversized Tee - Midnight](https://www.thereformation.com/products/liam-oversized-tee/1316462MDN.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Anaiis Silk Dress - Pantomime](https://www.thereformation.com/products/anaiis-silk-dress/1314547UMT.html) | Silk 100% |  |
| Reformation | [Maven Dress - Corinne](https://www.thereformation.com/products/maven-dress/1316476CRQ.html) | Viscose 100% |  |
| Reformation | [Daisy-Kate Dress - Cafe](https://www.thereformation.com/products/daisy-kate-dress/1320245CAF.html) | Viscose 100% |  |
| Reformation | [Franceska Linen Dress - White](https://www.thereformation.com/products/franceska-linen-dress/1319845WHT.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Ines Pant - Black](https://www.thereformation.com/products/ines-pant/1321157BLK.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Vida Low Rise Pant - Mole](https://www.thereformation.com/products/vida-low-rise-pant/1314838OOL.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Gianna Legging - Black](https://www.thereformation.com/products/gianna-legging/1320807BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Gisele Low Rise Pant - Black](https://www.thereformation.com/products/gisele-low-rise-pant/1318295BLK.html) | Lyocell 100% |  |
| Reformation | [Frances Low Rise Relaxed Pant - Black](https://www.thereformation.com/products/frances-low-rise-relaxed-pant/1320739BLK.html) | Lyocell 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Elara Pant - Black](https://www.thereformation.com/products/elara-pant/1320293BLK.html) | Cotton 100% |  |
| Reformation | [Elara Pant - Rosy](https://www.thereformation.com/products/elara-pant/1320293RSY.html) | Viscose 53% / Lyocell 25% / Linen 22% |  |
| Reformation | [Olina Linen Pant - White](https://www.thereformation.com/products/olina-linen-pant/1308705WHT.html) | Linen 100% |  |
| Reformation | [Tyler Mid Rise Barrel Jeans - Dark Olive](https://www.thereformation.com/products/tyler-mid-rise-barrel-jeans/1317726RKO.html) | Cotton 100% |  |
| Reformation | [Val 90s Mid Rise Straight Jeans - Morel](https://www.thereformation.com/products/val-90s-mid-rise-straight-jeans/1312130MOR.html) | Cotton 100% |  |
| Reformation | [Arlette Pant - Navy](https://www.thereformation.com/products/arlette-pant/1320190NVY.html) | Nylon 100% |  |
| Reformation | [Vida Linen Low Rise Pant - Black](https://www.thereformation.com/products/vida-linen-low-rise-pant/1315186BLK.html) | Linen 100% |  |
| Reformation | [Kumquat Pant - Black](https://www.thereformation.com/products/kumquat-pant/1307283BLK.html) | Viscose 68% / Nylon 27% / Elastane 5% |  |
| Reformation | [Elara Pant - Cobalt](https://www.thereformation.com/products/elara-pant/1320293CBL.html) | Nylon 100% |  |
| Reformation | [Sawyer Cargo Pant - Red](https://www.thereformation.com/products/sawyer-cargo-pant/1320529RED.html) | Lyocell 65% / Nylon 35% |  |
| Reformation | [Carolina Pant - Black](https://www.thereformation.com/products/carolina-pant/1319208BLK.html) | Silk 100% |  |
| Reformation | [Arlette Pant - Mossy](https://www.thereformation.com/products/arlette-pant/1320190SSY.html) | Nylon 100% |  |
| Reformation | [Gere Trouser - Black](https://www.thereformation.com/products/gere-trouser/1320767BLK.html) | Polyester 62% / Viscose 24% / Wool 10% / Elastane 4% |  |
| Reformation | [Aven Pant - Mole](https://www.thereformation.com/products/aven-pant/1319708OOL.html) | Viscose 100% |  |
| Reformation | [Oliver Low Rise Velvet Pant - Plum](https://www.thereformation.com/products/oliver-low-rise-velvet-pant/1320948PLM.html) | Polyester 100% |  |
| Athleta | [Forever Fleece Classic Wide Leg](https://athleta.gap.com/browse/product.do?pid=1174473182) | Cotton 75% / Polyester 19% / Elastane 6% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 8 · KV put 8 (오버레이 4 · 상세 4) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 516
