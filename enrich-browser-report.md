# 혼용률 보강 — 진짜 크롬 (2026-12-18 00:26Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 413개 · **채움 184개** (45%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 498 | 64 | **64** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 219 | 4 | **1** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 719 | 5 | **0** | 0 | 5 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **96** | 20 | 1 | 3 | 0 |
| Gap | firefox · 차선 | 470 | 1 | **1** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 582 | 21 | **21** | 0 | 0 | 0 | 0 |
| The white company | firefox | 84 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 103 | 9 | **0** | 0 | 0 | 9 | 0 |
| Coldwatercreek | firefox | 197 | 1 | **1** | 0 | 0 | 0 | 0 |
| Garnet hill | firefox | 125 | 64 | **0** | 0 | 4 | 60 | 0 |
| Free People | firefox | 608 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 6일 · 차선) · Chico's(firefox 2일 · 차선) · Addidas(firefox 14일) · Anthropologie(firefox 11일) · FP Movement(firefox 2일) · Loft(firefox 6일) · &Other Stories(firefox 3일) · H&M(firefox 11일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Limited time: Up to 40% off winter favorites* Shop Women Shop Men Shop Girls Shop
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Limited time: Up to 40% off winter favorites* Shop Women Shop Men Shop Girls Shop
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Limited time: Up to 40% off winter favorites* Shop Women Shop Men Shop Girls Shop Boys Get it there by 12/24! · Ord
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select styles. Order by 12/17 to 
- The white company · Brushed Cord Wide Leg Trousers — https://www.thewhitecompany.com/uk/Brushed-Cord-Wide-Leg-Trousers/p/A20088
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,
- The white company · Ultimate Leggings — https://www.thewhitecompany.com/uk/Ultimate-Leggings/p/LLCNG
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,
- The white company · Plush Cord Wide-Leg Trousers — https://www.thewhitecompany.com/uk/Plush-Cord-Wide-Leg-Trousers/p/A20912
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,

</details>

<details><summary>읽은 혼용률 184개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p05039481.html?v1=585007212) | Polyester 83% / Viscose 15% / Elastane 2% |  |
| Zara | [BACK-OPEN LACE BODYSUIT](https://www.zara.com/us/en/back-open-lace-bodysuit-p05039859.html?v1=572186274) | Nylon 93% / Elastane 7% |  |
| Zara | [LACE BOATNECK TOP](https://www.zara.com/us/en/lace-boatneck-top-p01058806.html?v1=605300558) | Polyester 83% / Elastane 3% / Viscose 14% |  |
| Zara | [LONG-SLEEVE INTERLOCK T-SHIRT](https://www.zara.com/us/en/long-sleeve-interlock-t-shirt-p04174639.html?v1=622419563) | Cotton 100% |  |
| Zara | [MOCK NECK T-SHIRT](https://www.zara.com/us/en/mock-neck-t-shirt-p03641857.html?v1=623122531) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [Long-Sleeve Ribbed T-Shirt](https://www.zara.com/us/en/long-sleeve-ribbed-t-shirt-p03253804.html?v1=549823869) | Cotton 48% / Modal 48% / Elastane 4% |  |
| Zara | [RIBBED SCOOP NECK T-SHIRT](https://www.zara.com/us/en/ribbed-scoop-neck-t-shirt-p03641825.html?v1=560359403) | Cotton 94% / Elastane 6% |  |
| Zara | [DOUBLE-EFFECT SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/double-effect-short-sleeve-t-shirt-p03641157.html?v1=555529506) | Polyester 48% / Modal 48% / Elastane 4% |  |
| Zara | [RIBBED V-NECK T-SHIRT](https://www.zara.com/us/en/ribbed-v-neck-t-shirt-p01044638.html?v1=581702171) | Polyester 65% / Viscose 35% |  |
| Zara | [COTTON V-NECK TANK TOP](https://www.zara.com/us/en/cotton-v-neck-t-shirt-p04174301.html?v1=545479300) | Cotton 100% |  |
| Zara | [JACQUARD SEAMLESS THERMAL T-SHIRT SKI COLLECTION](https://www.zara.com/us/en/seamless-jacquard-thermal-t-shirt-ski-collection-p04388021.html?v1=605238278) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/short-sleeve-t-shirt-p04174828.html?v1=564175157) | Modal 67% / Linen 28% / Elastane 5% |  |
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=619019819) | Cotton 100% |  |
| Zara | [LONG SLEEVE HENLEY T-SHIRT](https://www.zara.com/us/en/long-sleeve-henley-t-shirt-p04174666.html?v1=595371176) | Cotton 95% / Elastane 5% |  |
| Zara | [STRIPED T-SHIRT](https://www.zara.com/us/en/striped-t-shirt-p04424639.html?v1=564175160) | Cotton 100% |  |
| Zara | [ZIP-UP SWEATSHIRT JACKET](https://www.zara.com/us/en/zip-up-sweatshirt-jacket-p04174816.html?v1=623122580) | Cotton 85% / Elastane 2% / Polyester 13% |  |
| Zara | [BASIC FLEECE SWEATSHIRT](https://www.zara.com/us/en/basic-fleece-sweatshirt-p03199636.html?v1=616513960) | Cotton 52% / Polyester 48% |  |
| Zara | [STRETCH ZIPPER TOP](https://www.zara.com/us/en/stretch-zip-top-p03641845.html?v1=562622872) | Nylon 82% / Elastane 18% |  |
| Zara | [ZIP-UP HOODIE SWEATSHIRT](https://www.zara.com/us/en/zip-up-hoodie-sweatshirt-p05070494.html?v1=561615312) | Cotton 91% / Nylon 9% |  |
| Zara | [BASIC FLEECE SWEATSHIRT](https://www.zara.com/us/en/basic-fleece-sweatshirt-p08417800.html?v1=605300726) | Cotton 59% / Polyester 41% |  |
| Zara | [RIB MAXI NECK SWEATSHIRT](https://www.zara.com/us/en/ribbed-maxi-neck-sweatshirt-p04174685.html?v1=584098389) | Cotton 100% |  |
| Zara | [CONTRAST CUFF SHIRT](https://www.zara.com/us/en/contrast-cuff-shirt-p03564056.html?v1=607162934) | Cotton 69% / Polyester 31% |  |
| Zara | [CONTRAST CUFF SHIRT](https://www.zara.com/us/en/contrast-cuff-shirt-p03564055.html?v1=607162932) | Cotton 100% |  |
| Zara | [CONTRAST CUFF SHIRT](https://www.zara.com/us/en/contrast-cuff-shirt-p02028310.html?v1=607198459) | Cotton 100% |  |
| Zara | [ZW COLLECTION POPLIN TIE SHIRT](https://www.zara.com/us/en/zw-collection-poplin-shirt-with-tie-detail-p07521253.html?v1=545485886) | Cotton 100% |  |
| Zara | [SATIN EFFECT FROG CLASP SHIRT ZW COLLECTION](https://www.zara.com/us/en/satin-effect-frog-fastening-shirt-zw-collection-p04786166.html?v1=547014790) | Lyocell 88% / Polyester 12% |  |
| Zara | [STRIPED THREE-QUARTER SLEEVE SHIRT](https://www.zara.com/us/en/striped-three-quarter-sleeve-shirt-p03564172.html?v1=551506156) | Cotton 45% / Viscose 37% / Nylon 18% |  |
| Zara | [STRIPED RUFFLE BLOUSE](https://www.zara.com/us/en/striped-ruffle-blouse-p07484154.html?v1=586100569) | Viscose 82% / Nylon 18% |  |
| Zara | [CHECKED BELTED BLOUSE](https://www.zara.com/us/en/checked-belted-blouse-p08741272.html?v1=564111114) | Cotton 100% |  |
| Zara | [GINGHAM PEPLUM BLOUSE](https://www.zara.com/us/en/gingham-peplum-blouse-p05029153.html?v1=575065072) | Cotton 68% / Polyester 32% |  |
| Zara | [ZW COLLECTION SATIN BLOUSE WITH TIES](https://www.zara.com/us/en/zw-collection-satin-effect-tie-shirt-p04786024.html?v1=545485542) | Lyocell 88% / Polyester 12% |  |
| Zara | [SATIN SHIRT WITH JEWEL BUTTONS](https://www.zara.com/us/en/satin-shirt-with-jewel-buttons-p08032372.html?v1=619004478) | Polyester 100% |  |
| Zara | [DRAPED MIDI DRESS](https://www.zara.com/us/en/draped-midi-dress-p02994625.html?v1=622642299) | Polyester 100% |  |
| Zara | [FAUX LEATHER MIDI DRESS](https://www.zara.com/us/en/faux-leather-midi-dress-p09079981.html?v1=622642298) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% |  |
| Zara | [PLEATED SLEEVE MINI DRESS](https://www.zara.com/us/en/pleated-sleeve-mini-dress-p07827777.html?v1=622597062) | Polyester 89% / Elastane 11% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [FAUX LEATHER MINI DRESS](https://www.zara.com/us/en/faux-leather-mini-dress-p02949230.html?v1=562432225) | Cotton 9% / Viscose 70% / Metallic 4% / Polyester 17% |  |
| Zara | [RUFFLED HALTER MINI DRESS](https://www.zara.com/us/en/ruffled-halter-mini-dress-p07779109.html?v1=569314043) | Polyester 100% |  |
| Zara | [ZW COLLECTION SEQUIN SHOULDER PAD DRESS](https://www.zara.com/us/en/zw-collection-sequin-shoulder-pad-dress-p02290976.html?v1=586105888) | Polyester 92% / Elastane 8% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION VELVET DRESS WITH SHOULDER PADS](https://www.zara.com/us/en/zw-collection-velvet-dress-with-shoulder-pads-p02294185.html?v1=589746132) | Polyester 92% / Elastane 8% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SHOULDER PAD MIDI DRESS](https://www.zara.com/us/en/shoulder-pad-midi-dress-p04772225.html?v1=595868002) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SHORT LACE DRESS](https://www.zara.com/us/en/short-lace-dress-p04813801.html?v1=550824454) | Nylon 92% / Elastane 8% ‖ Nylon 62% / Elastane 38% | ⚠ 두 줄 |
| Zara | [RUFFLED HALTER MINI DRESS](https://www.zara.com/us/en/ruffled-halter-mini-dress-p04764204.html?v1=595868000) | Viscose 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [STRETCH ZIP MINI DRESS](https://www.zara.com/us/en/stretch-zipper-mini-dress-p05584801.html?v1=616715125) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [ASYMMETRIC SLIT MAXI DRESS](https://www.zara.com/us/en/asymmetric-long-dress-with-cutout-p01528811.html?v1=616715141) | Polyester 90% / Elastane 10% ‖ Polyester 95% / Elastane 5% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION LINGERIE-STYLE WRAP DRESS](https://www.zara.com/us/en/zw-collection-lace-trim-wrap-dress-p02277088.html?v1=558185331) | Acetate 70% / Polyester 30% ‖ Nylon 100% | ⚠ 두 줄 |
| Zara | [CREPE MIDI DRESS](https://www.zara.com/us/en/crepe-midi-dress-p04387235.html?v1=553008969) | Polyester 94% / Elastane 6% |  |
| Zara | [FLEECE JOGGER PANTS](https://www.zara.com/us/en/fleece-jogger-pants-p02615804.html?v1=623122533) | Cotton 77% / Polyester 17% / Viscose 5% / Elastane 1% |  |
| Zara | [LINEN BLEND PLEATED PANTS ZW COLLECTION](https://www.zara.com/us/en/zw-collection-linen-pleat-pants-p07627243.html?v1=593226213) | Cotton 55% / Linen 45% |  |
| Zara | [ZW COLLECTION STRAIGHT-LEG TROUSERS](https://www.zara.com/us/en/zw-collection-straight-leg-pants-p02507248.html?v1=563420189) | Cotton 84% / Polyester 16% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [BASIC STRAIGHT-LEG SWEATPANTS WITH ADJUSTABLE HEM](https://www.zara.com/us/en/basic-straight-sweat-pants-with-adjustable-hem-p08417801.html?v1=623122554) | Cotton 59% / Polyester 41% |  |
| Zara | [ZW COLLECTION WAISTBAND PLEATED PANTS](https://www.zara.com/us/en/zw-collection-waistband-pleated-pants-p02015312.html?v1=622506444) | Viscose 92% / Polyester 8% |  |
| Zara | [FLEECE FLARE PANTS](https://www.zara.com/us/en/fleece-flare-pants-p04174817.html?v1=623122558) | Cotton 84% / Elastane 2% / Polyester 13% / Viscose 1% |  |
| Zara | [WOOL CUT-OUT PANTS - THE ITEM ZARA WOMAN COLLECTION](https://www.zara.com/us/en/wool-cut-out-pants---the-item-zara-woman-collection-p01560449.html?v1=605286265) | Elastane 6% / Polyester 52% / Wool 42% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [PLEATED BALLOON PANTS](https://www.zara.com/us/en/pleated-balloon-pants-p02753223.html?v1=595698582) | Polyester 68% / Viscose 28% / Elastane 4% |  |
| Zara | [HERRINGBONE FLARE LEGGINGS](https://www.zara.com/us/en/herringbone-flare-leggings-p04387403.html?v1=566357527) | Polyester 80% / Viscose 18% / Elastane 2% |  |
| Zara | [ASYMMETRIC WAIST PLEATED PANTS](https://www.zara.com/us/en/asymmetric-waist-pleated-pants-p01255538.html?v1=549291007) | Cotton 100% |  |
| Zara | [ZW COLLECTION PLEATED PANTS](https://www.zara.com/us/en/zw-collection-pleated-pants-p03811273.html?v1=550274064) | Polyester 81% / Wool 19% ‖ Polyester 52% / Viscose 48% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION HERRINGBONE WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-herringbone-wide-leg-pants-p02006316.html?v1=561261154) | Polyester 66% / Viscose 16% / Wool 15% / Elastane 3% |  |
| Zara | [NEW YORK SWEAT PANTS](https://www.zara.com/us/en/new-york-fleece-pants-p00264161.html?v1=581745083) | Cotton 99% / Viscose 1% |  |
| Zara | [PLEATED BARREL PANTS](https://www.zara.com/us/en/pleated-barrel-pants-p01608340.html?v1=595857790) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [SKI COLLECTION THERMAL LEGGINGS](https://www.zara.com/us/en/thermal-leggings-ski-collection-p02375024.html?v1=605246715) | Nylon 75% / Elastane 25% |  |
| Zara | [ZW COLLECTION WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-wide-leg-pants-p04344242.html?v1=607761116) | Polyester 68% / Viscose 24% / Wool 4% / Elastane 4% |  |
| Zara | [CONTRAST STITCH CAPRI PANTS](https://www.zara.com/us/en/contrast-stitch-capri-pants-p05584653.html?v1=561605043) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [FAUX FUR EFFECT COMBINED CAPRI PANTS](https://www.zara.com/us/en/contrast-faux-fur-capri-pants-p01223509.html?v1=577158568) | Polyester 91% / Elastane 9% |  |
| J crew | [ME988](https://www.jcrew.com/m/womens/categories/clothing/pants/wide-leg/tall-soleil-pant-in-linen/ME988) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Linden Knit Top - Mahogany](https://www.thereformation.com/products/linden-knit-top/1321277MHG.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Norette Knit Top - Mole](https://www.thereformation.com/products/norette-knit-top/1320799OOL.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Garbo Knit Top - Black](https://www.thereformation.com/products/garbo-knit-top/1321409BLK.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Norette Knit Top - Cherry Blossom](https://www.thereformation.com/products/norette-knit-top/1320799HRY.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Mandy Silk Top - Almond](https://www.thereformation.com/products/mandy-silk-top/1321263ALO.html) | Silk 100% |  |
| Reformation | [Gloribel Silk Dress - Crushed Violet](https://www.thereformation.com/products/gloribel-silk-dress/1321017CUV.html) | Silk 100% |  |
| Reformation | [Nox Knit Cardigan Set - Black](https://www.thereformation.com/products/nox-knit-cardigan-set/1321146BLK.html) | Lyocell 100% |  |
| Reformation | [Wren Oversized Long Sleeve Tee - Crushed Violet](https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048CUV.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Dale Dress - Lipstick](https://www.thereformation.com/products/dale-dress/1317608LPS.html) | Viscose 100% |  |
| Reformation | [Petites Ezzie Dress - Galerie](https://www.thereformation.com/products/petites-ezzie-dress/1321364URV.html) | Viscose 100% |  |
| Reformation | [Angeles Dress - Forest](https://www.thereformation.com/products/angeles-dress/1320722FOE.html) | Viscose 100% |  |
| Reformation | [Ezzie Dress - Ode](https://www.thereformation.com/products/ezzie-dress/1321239OXE.html) | Viscose 100% |  |
| Reformation | [Ezzie Dress - Galerie](https://www.thereformation.com/products/ezzie-dress/1321239URV.html) | Viscose 100% |  |
| Reformation | [Yara Knit Dress - Black](https://www.thereformation.com/products/yara-knit-dress/1321193BLK.html) | Viscose 60% / Nylon 35% / Elastane 5% |  |
| Reformation | [Flora Knit Two Piece - Black](https://www.thereformation.com/products/flora-knit-two-piece/1320584BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Vienne Dress - Black](https://www.thereformation.com/products/vienne-dress/1321246BLK.html) | Viscose 100% |  |
| Reformation | [Elara Pant - Black Luster](https://www.thereformation.com/products/elara-pant/1320293BUZ.html) | Viscose 53% / Lyocell 25% / Linen 22% |  |
| Reformation | [Elisa Barrel Pant - Oak](https://www.thereformation.com/products/elisa-barrel-pant/1321123OAJ.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Elisa Barrel Pant - Midnight](https://www.thereformation.com/products/elisa-barrel-pant/1321123MDN.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Aven Pant - Sheer Black](https://www.thereformation.com/products/aven-pant/1319708HRK.html) | Polyester 100% |  |
| Reformation | [Hartley Low Rise Baby Bootcut Pant - Dark Cocoa](https://www.thereformation.com/products/hartley-low-rise-baby-bootcut-pant/1320443DQZ.html) | Polyester 65% / Viscose 30% / Elastane 5% |  |
| Reformation | [Mason Pant - Khaki](https://www.thereformation.com/products/mason-pant/1305906KHA.html) | Lyocell 100% |  |
| Reformation | [Mason Pant Es - Black](https://www.thereformation.com/products/mason-pant-es/1309124BLK.html) | Lyocell 100% |  |
| Reformation | [Gisele Low Rise Linen Pant - White](https://www.thereformation.com/products/gisele-low-rise-linen-pant/1319706WHT.html) | Linen 100% |  |
| Reformation | [Mason Pant - Sugar](https://www.thereformation.com/products/mason-pant/1305906USG.html) | Lyocell 100% |  |
| Reformation | [Hadley Mid Rise Satin Pant - Stone](https://www.thereformation.com/products/hadley-mid-rise-satin-pant/1320410TSE.html) | Acetate 63% / Polyester 34% / Elastane 3% |  |
| Reformation | [Mason Short Pant - Black](https://www.thereformation.com/products/mason-short-pant/1306084BLK.html) | Lyocell 100% |  |
| Reformation | [Frances Low Rise Relaxed Pant - Oatmeal](https://www.thereformation.com/products/frances-low-rise-relaxed-pant/1320739OAT.html) | Lyocell 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Fernando Linen Wide Leg Pant Es - Antibes Stripe](https://www.thereformation.com/products/fernando-linen-wide-leg-pant-es/1314660ANT.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Joni Linen Cropped Pant - White](https://www.thereformation.com/products/joni-linen-cropped-pant/1317188WHT.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Mason Pant Es - Sugar](https://www.thereformation.com/products/mason-pant-es/1309124USG.html) | Lyocell 100% |  |
| Reformation | [Joni Linen Cropped Pant - Midnight](https://www.thereformation.com/products/joni-linen-cropped-pant/1317188MDN.html) | Linen 100% |  |
| Reformation | [Thatcher Top $188](https://www.thereformation.com/products/thatcher-top/1320742TGT.html?dwvar_1320742TGT_color=TGT) | Viscose 100% |  |
| Reformation | [Linden Knit Top $128](https://www.thereformation.com/products/linden-knit-top/1321277MHG.html?dwvar_1321277MHG_color=MHG) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Indigo Knit Top $168](https://www.thereformation.com/products/indigo-knit-top/1321141GOL.html?dwvar_1321141GOL_color=GOL) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Veya Silk Top $148](https://www.thereformation.com/products/veya-silk-top/1319462BLK.html?dwvar_1319462BLK_color=BLK) | Silk 100% |  |
| Reformation | [Acacia Top $218](https://www.thereformation.com/products/acacia-top/1320743BLK.html?dwvar_1320743BLK_color=BLK) | Nylon 100% |  |
| Reformation | [Lael Top $148](https://www.thereformation.com/products/lael-top/1321262CHC.html?dwvar_1321262CHC_color=CHC) | Polyester 100% |  |
| Reformation | [Norette Knit Top $98](https://www.thereformation.com/products/norette-knit-top/1320799OOL.html?dwvar_1320799OOL_color=OOL) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Valina Knit Top $98](https://www.thereformation.com/products/valina-knit-top/1321273CJL.html?dwvar_1321273CJL_color=CJL) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Landon Knit Top $98](https://www.thereformation.com/products/landon-knit-top/1320608FDL.html?dwvar_1320608FDL_color=FDL) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Garbo Knit Top $88](https://www.thereformation.com/products/garbo-knit-top/1321409BLK.html?dwvar_1321409BLK_color=BLK) | Cotton 97% / Elastane 3% |  |
| Reformation | [Thatcher Top $188](https://www.thereformation.com/products/thatcher-top/1320742CTF.html?dwvar_1320742CTF_color=CTF) | Viscose 100% |  |
| Reformation | [Santino Knit Top $78](https://www.thereformation.com/products/santino-knit-top/1319488BLK.html?dwvar_1319488BLK_color=BLK) | Cotton 88% / Elastane 12% |  |
| Reformation | [Santino Knit Top $78](https://www.thereformation.com/products/santino-knit-top/1319488FDL.html?dwvar_1319488FDL_color=FDL) | Cotton 88% / Elastane 12% |  |
| Reformation | [Veya Silk Top $148](https://www.thereformation.com/products/veya-silk-top/1319462ALO.html?dwvar_1319462ALO_color=ALO) | Silk 100% |  |
| Reformation | [Norette Knit Top $98](https://www.thereformation.com/products/norette-knit-top/1320799HRY.html?dwvar_1320799HRY_color=HRY) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Mandy Silk Top $218](https://www.thereformation.com/products/mandy-silk-top/1321263ALO.html?dwvar_1321263ALO_color=ALO) | Silk 100% |  |
| Reformation | [Dorthea Top $168](https://www.thereformation.com/products/dorthea-top/1319557SVQ.html?dwvar_1319557SVQ_color=SVQ) | Viscose 82% / Silk 18% |  |
| Reformation | [Rocco Knit Top $88](https://www.thereformation.com/products/rocco-knit-top/1321431BLK.html?dwvar_1321431BLK_color=BLK) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Rocco Knit Top $88](https://www.thereformation.com/products/rocco-knit-top/1321431FDL.html?dwvar_1321431FDL_color=FDL) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Wren Oversized Long Sleeve Tee $78](https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048CUV.html?dwvar_1321048CUV_color=CUV) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Margaret Knit Top $128](https://www.thereformation.com/products/margaret-knit-top/1317229NVK.html?dwvar_1317229NVK_color=NVK) | Polyester 50% / Metallic 50% |  |
| Reformation | [Alessandra Knit Top $128](https://www.thereformation.com/products/alessandra-knit-top/1320998IVV.html?dwvar_1320998IVV_color=IVV) | Polyester 92% / Elastane 8% |  |
| Reformation | [Avaia Top $188](https://www.thereformation.com/products/avaia-top/1321305PRP.html?dwvar_1321305PRP_color=PRP) | Viscose 100% |  |
| Reformation | [Garbo Knit Top $88](https://www.thereformation.com/products/garbo-knit-top/1321409BLX.html?dwvar_1321409BLX_color=BLX) | Cotton 97% / Elastane 3% |  |
| Reformation | [Blythe Silk Top $168](https://www.thereformation.com/products/blythe-silk-top/1320738OCE.html?dwvar_1320738OCE_color=OCE) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Valina Knit Top $98](https://www.thereformation.com/products/valina-knit-top/1321273MCY.html?dwvar_1321273MCY_color=MCY) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Kitt Knit Top $78](https://www.thereformation.com/products/kitt-knit-top/1321255PNC.html?dwvar_1321255PNC_color=PNC) | Lyocell 100% |  |
| Reformation | [Thatcher Top $188](https://www.thereformation.com/products/thatcher-top/1320742CUV.html?dwvar_1320742CUV_color=CUV) | Viscose 100% |  |
| Reformation | [Teddy Silk Top $168](https://www.thereformation.com/products/teddy-silk-top/1304142CTJ.html?dwvar_1304142CTJ_color=CTJ) | Silk 100% |  |
| Reformation | [Aylani Knit Top $78](https://www.thereformation.com/products/aylani-knit-top/1319748BLK.html?dwvar_1319748BLK_color=BLK) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Veya Silk Top $148](https://www.thereformation.com/products/veya-silk-top/1319462USE.html?dwvar_1319462USE_color=USE) | Silk 100% |  |
| Reformation | [Avery Knit Top $98](https://www.thereformation.com/products/avery-knit-top/1318573FDL.html?dwvar_1318573FDL_color=FDL) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Veya Silk Top $148](https://www.thereformation.com/products/veya-silk-top/1319462PRP.html?dwvar_1319462PRP_color=PRP) | Silk 100% |  |
| Reformation | [Lewis Tee $68](https://www.thereformation.com/products/lewis-tee/1318252WHT.html?dwvar_1318252WHT_color=WHT) | Cotton 100% |  |
| Reformation | [Lewis Tee $68](https://www.thereformation.com/products/lewis-tee/1318252BLK.html?dwvar_1318252BLK_color=BLK) | Cotton 100% |  |
| Reformation | [Avery Knit Top $98](https://www.thereformation.com/products/avery-knit-top/1318573BLK.html?dwvar_1318573BLK_color=BLK) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710BLK.html?dwvar_1318710BLK_color=BLK) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Eternity Knit Top $88](https://www.thereformation.com/products/eternity-knit-top/1314524BLK.html?dwvar_1314524BLK_color=BLK) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Dusk Knit Top $58](https://www.thereformation.com/products/dusk-knit-top/1312627CUV.html?dwvar_1312627CUV_color=CUV) | Cotton 88% / Elastane 12% |  |
| Reformation | [Aylani Knit Top $78](https://www.thereformation.com/products/aylani-knit-top/1319748LPS.html?dwvar_1319748LPS_color=LPS) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Eugenie Top $168](https://www.thereformation.com/products/eugenie-top/1318840YUS.html?dwvar_1318840YUS_color=YUS) | Nylon 100% |  |
| Reformation | [Zev Top $188](https://www.thereformation.com/products/zev-top/1320594FDL.html?dwvar_1320594FDL_color=FDL) | Viscose 100% |  |
| Reformation | [Eternity Knit Top $88](https://www.thereformation.com/products/eternity-knit-top/1314524OOL.html?dwvar_1314524OOL_color=OOL) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Leven Knit Top $128](https://www.thereformation.com/products/leven-knit-top/1320705BLK.html?dwvar_1320705BLK_color=BLK) | Polyester 100% |  |
| Reformation | [Landon Knit Top $98](https://www.thereformation.com/products/landon-knit-top/1320608BLK.html?dwvar_1320608BLK_color=BLK) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Noelle Tee $68](https://www.thereformation.com/products/noelle-tee/1320260FWQ.html?dwvar_1320260FWQ_color=FWQ) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Asher Oversized Long Sleeve Tee $58](https://www.thereformation.com/products/asher-oversized-long-sleeve-tee/1316459BLK.html?dwvar_1316459BLK_color=BLK) | Cotton 100% |  |
| Reformation | [Wren Oversized Long Sleeve Tee $78](https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048BLK.html?dwvar_1321048BLK_color=BLK) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Zimmi Top $198](https://www.thereformation.com/products/zimmi-top/1321133BDJ.html?dwvar_1321133BDJ_color=BDJ) | Polyester 100% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710MDN.html?dwvar_1318710MDN_color=MDN) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710PVT.html?dwvar_1318710PVT_color=PVT) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Noelle Tee $68](https://www.thereformation.com/products/noelle-tee/1320260SWM.html?dwvar_1320260SWM_color=SWM) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710CUV.html?dwvar_1318710CUV_color=CUV) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Alessandra Knit Top $108](https://www.thereformation.com/products/alessandra-knit-top/1320998BLU.html?dwvar_1320998BLU_color=BLU) | Nylon 90% / Elastane 10% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710LPS.html?dwvar_1318710LPS_color=LPS) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Iris Knit Top $128](https://www.thereformation.com/products/iris-knit-top/1318710GRV.html?dwvar_1318710GRV_color=GRV) | Polyester 90% / Elastane 10% |  |
| Reformation | [Raya Fitted Silk Shirt $198](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179PRP.html?dwvar_1319179PRP_color=PRP) | Silk 100% |  |
| Reformation | [Eli Oversized Shirt $148](https://www.thereformation.com/products/eli-oversized-shirt/1316192SGQ.html?dwvar_1316192SGQ_color=SGQ) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Eli Oversized Shirt $148](https://www.thereformation.com/products/eli-oversized-shirt/1316192SHQ.html?dwvar_1316192SHQ_color=SHQ) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Raya Fitted Silk Shirt $198](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179HTE.html?dwvar_1319179HTE_color=HTE) | Silk 100% |  |
| Reformation | [Andy Oversized Shirt $128](https://www.thereformation.com/products/andy-oversized-shirt/1313819LPS.html?dwvar_1313819LPS_color=LPS) | Cotton 97% / Elastane 3% |  |
| Reformation | [Dude Shirt $198](https://www.thereformation.com/products/dude-shirt/1320765AXC.html?dwvar_1320765AXC_color=AXC) | Viscose 100% |  |
| Reformation | [Eli Oversized Shirt $128](https://www.thereformation.com/products/eli-oversized-shirt/1316192HRU.html?dwvar_1316192HRU_color=HRU) | Cotton 98% / Elastane 2% |  |
| Reformation | [Dude Shirt $198](https://www.thereformation.com/products/dude-shirt/1320765LWY.html?dwvar_1320765LWY_color=LWY) | Cotton 100% |  |
| Gap | [VintageSoft Oversized Happy Stripe Logo Hoodie](https://www.gap.com/browse/product.do?pid=1189393002) | Cotton 77% / Polyester 23% |  |
| Banana Republic | [Organza Tuxedo Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1183808002) | Polyester 100% |  |
| Banana Republic | [Cotton Waffle-Knit Cardigan Sweater](https://bananarepublic.gap.com/browse/product.do?pid=1188283012) | Cotton 100% |  |
| Banana Republic | [Stretch-Satin Cowl-Neck Halter Top](https://bananarepublic.gap.com/browse/product.do?pid=1183816022) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Luxe Wool-Blend Wrap-Neck Top](https://bananarepublic.gap.com/browse/product.do?pid=1183383002) | Viscose 66% / Wool 29% / Elastane 5% |  |
| Banana Republic | [Georgette Cropped Top](https://bananarepublic.gap.com/browse/product.do?pid=1180174012) | Viscose 96% / Elastane 4% |  |
| Banana Republic | [Relaxed Cotton Popover Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1187751012) | Cotton 100% |  |
| Banana Republic | [Burnout Velvet Off-Shoulder Top](https://bananarepublic.gap.com/browse/product.do?pid=1180993002) | Polyester 49% / Nylon 39% / Elastane 12% |  |
| Banana Republic | [Ribbed Polo](https://bananarepublic.gap.com/browse/product.do?pid=1183308032) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Mesh Crew-Neck Top](https://bananarepublic.gap.com/browse/product.do?pid=1180984002) | Nylon 100% |  |
| Banana Republic | [Matte Silk Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1188680002) | Silk 100% |  |
| Banana Republic | [Stretch-Satin + Lace Top](https://bananarepublic.gap.com/browse/product.do?pid=1203617012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Hammered Satin Ruched-Waist Top](https://bananarepublic.gap.com/browse/product.do?pid=1183821012) | Viscose 100% |  |
| Banana Republic | [Drapey Twill Asymmetrical Button-Front Blouse](https://bananarepublic.gap.com/browse/product.do?pid=1183802002) | Viscose 100% |  |
| Banana Republic | [Ribbed Wrap Top](https://bananarepublic.gap.com/browse/product.do?pid=1183307002) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [The Everyday Silk Shirt](https://bananarepublic.gap.com/browse/product.do?pid=709208002) | Silk 100% |  |
| Banana Republic | [Hammered Satin Tie-Front Tank](https://bananarepublic.gap.com/browse/product.do?pid=1183818002) | Viscose 100% |  |
| Banana Republic | [Stretch-Satin Tie-Back Top](https://bananarepublic.gap.com/browse/product.do?pid=1186894002) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [The Editor Shirt in Cotton Poplin](https://bananarepublic.gap.com/browse/product.do?pid=1201747002) | Cotton 100% |  |
| Banana Republic | [Banana Republic x La Ligne The Cotton Poplin Tunic](https://bananarepublic.gap.com/browse/product.do?pid=1183868002) | Cotton 100% |  |
| Banana Republic | [Relaxed Crepe Shirt](https://bananarepublic.gap.com/browse/product.do?pid=915743002) | Polyester 100% |  |
| Banana Republic | [Mesh Turtleneck Top](https://bananarepublic.gap.com/browse/product.do?pid=1180987002) | Nylon 100% |  |
| Coldwatercreek | [Everyday Ease Sleeveless Slub Tunic](https://www.coldwatercreek.com/everyday-ease-slub-knit-sleeveless-tank/17407/) | Cotton 100% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 11 · KV put 11 (오버레이 6 · 상세 5) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 700
