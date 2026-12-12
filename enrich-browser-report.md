# 혼용률 보강 — 진짜 크롬 (2026-12-12 11:09Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 319개 · **채움 143개** (45%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 499 | 50 | **50** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 218 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 708 | 7 | **1** | 0 | 6 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **38** | 74 | 4 | 3 | 1 |
| The upside | firefox 새 창 · 차선 | 172 | 3 | **0** | 2 | 1 | 0 | 0 |
| Athleta | firefox · 차선 | 390 | 1 | **1** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 585 | 3 | **3** | 0 | 0 | 0 | 0 |
| The white company | firefox | 84 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 104 | 8 | **0** | 0 | 0 | 8 | 0 |
| Splendid | playwright | 479 | 120 | **50** | 68 | 0 | 1 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 11일 · 차선) · Chico's(firefox 7일 · 차선) · Addidas(firefox 5일) · Anthropologie(firefox 2일) · Fatface(firefox 5일) · FP Movement(firefox 7일) · Free People(firefox 6일) · Garnet hill(firefox 6일) · Loft(firefox 11일) · &Other Stories(firefox 8일) · H&M(firefox 2일)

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
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% 
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select 
- Reformation · knitted tops — https://www.thereformation.com/sweaters/sweater-tops
  > Sweater Tops / Sustainable Sweaters / Reformation / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% of

</details>

## 저장 직전 가드가 보류한 혼용률 (1)

이 브랜드의 다른 상품에도 똑같이 되풀이되는 값이라 상품의 소재가 아니라 페이지 틀(메뉴·배너·추천 블록)의 글로 보고 저장하지 않았다(scripts/comp-guard.mjs). 칸은 비어 있고 나중에 다시 읽는다.

| 브랜드 | 상품 | 읽은 값 | 이유 |
|---|---|---|---|
| Splendid | [Ava Gauze Maxi Skirt](https://splendid.com/products/ava-gauze-maxi-skirt) | Cotton 100% ‖ Viscose 100% | 여러 줄 값 231개 중 220개(95%)에 같은 줄 "Cotton 100%" · 짝 11종 |

<details><summary>읽은 혼용률 144개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=621858210) | Cotton 100% |  |
| Zara | [SKI COLLECTION ZIP THERMAL T-SHIRT](https://www.zara.com/us/en/ski-collection-zip-up-thermal-t-shirt-p02375026.html?v1=605301000) | Nylon 75% / Elastane 25% |  |
| Zara | [FITTED SHORT-SLEEVE T-SHIRT](https://www.zara.com/us/en/fitted-short-sleeve-t-shirt-p04174325.html?v1=621783288) | Cotton 93% / Elastane 7% |  |
| Zara | [THERMOLITE® CORE THERMAL T-SHIRT SKI COLLECTION](https://www.zara.com/us/en/thermolite--core-thermal-t-shirt-ski-collection-p04388103.html?v1=605316254) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [V-NECK T-SHIRT](https://www.zara.com/us/en/v-neck-t-shirt-p04174315.html?v1=621858207) | Cotton 93% / Elastane 7% |  |
| Zara | [ELBOW-SLEEVE T-SHIRT](https://www.zara.com/us/en/elbow-sleeve-t-shirt-p04424711.html?v1=621589224) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [THIN STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/thin-strap-polyamide-tank-top-p03905682.html?v1=621858201) | Nylon 94% / Elastane 6% |  |
| Zara | [RAGLAN SLEEVE T-SHIRT](https://www.zara.com/us/en/raglan-t-shirt-p04174709.html?v1=622010094) | Modal 95% / Elastane 5% |  |
| Zara | [WIDE STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/wide-strap-polyamide-t-shirt-p03905681.html?v1=622010110) | Nylon 94% / Elastane 6% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424306.html?v1=619022610) | Cotton 100% |  |
| Zara | [HENRI MATISSE T-SHIRT](https://www.zara.com/us/en/henri-matisse-t-shirt-p04644003.html?v1=549619675) | Cotton 100% |  |
| Zara | [DRAPED NECK T-SHIRT](https://www.zara.com/us/en/draped-neck-t-shirt-p05584458.html?v1=577930032) | Polyester 86% / Elastane 14% |  |
| Zara | [COTTON STRAP TOP](https://www.zara.com/us/en/cotton-strap-top-p04424626.html?v1=547344104) | Cotton 50% / Modal 50% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424807.html?v1=617320933) | Cotton 100% |  |
| Zara | [Long-Sleeve Ribbed T-Shirt](https://www.zara.com/us/en/long-sleeve-ribbed-t-shirt-p03253804.html?v1=577411701) | Cotton 48% / Modal 48% / Elastane 4% |  |
| Zara | [V-NECK T-SHIRT](https://www.zara.com/us/en/v-neck-t-shirt-p00858727.html?v1=590079135) | Cotton 100% |  |
| Zara | [HIGH NECK SWEATSHIRT SKI COLLECTION](https://www.zara.com/us/en/high-neck-sweatshirt-ski-collection-p04805021.html?v1=605287143) | Cotton 100% |  |
| Zara | [STRIPED HOODIE](https://www.zara.com/us/en/striped-sweatshirt-p04424638.html?v1=563771037) | Cotton 100% |  |
| Zara | [BACK LABEL SWEATSHIRT](https://www.zara.com/us/en/back-label-sweatshirt-p06145120.html?v1=563562447) | Cotton 100% |  |
| Zara | [AGATHE SINGER WASHED EFFECT SWEATSHIRT](https://www.zara.com/us/en/agathe-singer-washed-effect-sweatshirt-p00085137.html?v1=596856870) | Cotton 81% / Polyester 19% |  |
| Zara | [LABEL SWEATSHIRT](https://www.zara.com/us/en/label-sweatshirt-p06145116.html?v1=563451111) | Cotton 100% |  |
| Zara | [VOLUME HOODIE SWEATSHIRT](https://www.zara.com/us/en/volume-hoodie-sweatshirt-p03253700.html?v1=568626818) | Cotton 94% / Elastane 6% |  |
| Zara | [INTERLOCK ZIP-UP SWEATSHIRT](https://www.zara.com/us/en/interlock-zip-up-sweatshirt-p02335644.html?v1=594401168) | Elastane 8% / Cotton 75% / Polyester 17% ‖ Cotton 75% / Polyester 17% / Elastane 8% | ⚠ 두 줄 |
| Zara | [WASHED EFFECT HENLEY SWEATSHIRT](https://www.zara.com/us/en/washed-effect-henley-sweatshirt-p06050116.html?v1=594083647) | Cotton 83% / Polyester 17% |  |
| Zara | [CHECKED BOW BLOUSE WITH LACE TRIM](https://www.zara.com/us/en/checked-blouse-with-bow-and-lace-trim-p03564173.html?v1=622010120) | Cotton 68% / Polyester 32% |  |
| Zara | [SATIN BELTED SHIRT](https://www.zara.com/us/en/satin-belted-shirt-p08030896.html?v1=615550158) | Polyester 100% |  |
| Zara | [STRIPED CUMMERBUND SHIRT ZW COLLECTION](https://www.zara.com/us/en/zw-collection-striped-sash-shirt-p04437244.html?v1=584061819) | Lyocell 71% / Polyester 29% |  |
| Zara | [SATIN BLOUSE WITH JEWEL COLLAR](https://www.zara.com/us/en/satin-blouse-with-jewel-collar-p02298150.html?v1=589490906) | Polyester 100% |  |
| Zara | [FAUX LEATHER TIE-NECK SHIRT](https://www.zara.com/us/en/faux-leather-bow-shirt-p04387267.html?v1=621528213) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% |  |
| Zara | [STRIPED ZW COLLECTION SHIRT](https://www.zara.com/us/en/striped-shirt-zw-collection-p05344312.html?v1=571724392) | Cotton 100% |  |
| Zara | [PRINTED LACE TRIM SHIRT](https://www.zara.com/us/en/printed-lace-trim-shirt-p03666161.html?v1=555844568) | Polyester 100% |  |
| Zara | [ZW COLLECTION FROG FASTENING BLOUSE](https://www.zara.com/us/en/zw-collection-frog-fastening-shirt-p04437252.html?v1=552297487) | Lyocell 87% / Polyester 13% |  |
| Zara | [ZW COLLECTION CONTRAST POPLIN SHIRT](https://www.zara.com/us/en/zw-collection-combined-poplin-shirt-p01347026.html?v1=621589219) | Cotton 100% |  |
| Zara | [SKI COLLECTION THERMAL LEGGINGS](https://www.zara.com/us/en/ski-collection-thermal-leggings-p02375025.html?v1=605300840) | Nylon 75% / Elastane 25% |  |
| Zara | [ZW COLLECTION SATIN LACE DRESS](https://www.zara.com/us/en/zw-collection-satin-lace-dress-p05919242.html?v1=621589179) | Polyester 100% |  |
| Zara | [WATER-RESISTANT STRAIGHT PANTS RECCO® TECHNOLOGY SKI COLLECTION](https://www.zara.com/us/en/water-resistant-straight-pants-recco--technology-ski-collection-p08073041.html?v1=605238477) | Nylon 75% / Elastane 25% ‖ Polyester 94% / Elastane 6% | ⚠ 두 줄 |
| Zara | [SOFT-TOUCH ADJUSTABLE HEM PANTS SKI COLLECTION](https://www.zara.com/us/en/soft-touch-adjustable-hem-pants-ski-collection-p06318025.html?v1=605260701) | Polyester 100% |  |
| Zara | [SKI COLLECTION WOOL BLEND FLARE PANTS](https://www.zara.com/us/en/wool-blend-flare-pants-ski-collection-p05755026.html?v1=605259920) | Wool 85% / Yak 15% |  |
| Zara | [WATERPROOF WINDPROOF RECCO® TECHNOLOGY CARROT PANTS SKI COLLECTION](https://www.zara.com/us/en/carrot-waterproof-windproof-recco--technology-ski-collection-pants-p08073046.html?v1=605260207) | Nylon 85% / Elastane 15% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [WATERPROOF WINDPROOF RECCO® TECHNOLOGY CARGO PANTS SKI COLLECTION](https://www.zara.com/us/en/waterproof-windproof-recco--technology-ski-collection-cargo-pants-p08073030.html?v1=605316686) | Nylon 75% / Polyester 14% / Elastane 11% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [WOOL FRINGED WIDE-LEG PANTS SKI COLLECTION](https://www.zara.com/us/en/wool-fringed-wide-leg-pants-ski-collection-p04070022.html?v1=605234615) | Wool 50% / Polyester 45% |  |
| Zara | [SKI COLLECTION ADJUSTABLE HEM PANTS](https://www.zara.com/us/en/ski-collection-adjustable-hem-pants-p04805022.html?v1=605289813) | Cotton 100% |  |
| Zara | [THERMOLITE® CORE SEAMLESS THERMAL LEGGINGS SKI COLLECTION](https://www.zara.com/us/en/thermolite--core-seamless-thermal-leggings-ski-collection-p04388102.html?v1=605316250) | Nylon 64% / Polyester 28% / Elastane 8% |  |
| Zara | [WATER RESISTANT WINDPROOF RECCO® TECHNOLOGY FLARE PANTS SKI COLLECTION](https://www.zara.com/us/en/flare-water-resistant-windproof-recco--technology-ski-collection-pants-p08073101.html?v1=605316252) | Nylon 77% / Elastane 23% ‖ Polyester 94% / Elastane 6% | ⚠ 두 줄 |
| Zara | [CHECKED LOW-RISE STRAIGHT-LEG PANTS](https://www.zara.com/us/en/checked-low-rise-straight-leg-pants-p03067449.html?v1=622010095) | Polyester 64% / Viscose 34% / Elastane 2% |  |
| Zara | [ZW COLLECTION PLEATED WAIST PANTS](https://www.zara.com/us/en/zw-collection-pinstripe-pleated-waistband-pants-p02015312.html?v1=619019292) | Polyester 69% / Viscose 29% / Elastane 2% |  |
| Zara | [ZW COLLECTION FAUX LEATHER JOGGER PANTS](https://www.zara.com/us/en/zw-collection-faux-leather-jogger-pants-p00869240.html?v1=580745424) | Viscose 97% / Metallic 3% |  |
| Zara | [ZW COLLECTION HIGH-RISE PLEATED PANTS](https://www.zara.com/us/en/zw-collection-high-rise-pleated-pants-p05344284.html?v1=564503314) | Polyester 47% / Lyocell 27% / Cotton 26% |  |
| Zara | [FLOWY CUFFED BALLOON PANTS](https://www.zara.com/us/en/flowy-balloon-pants-with-cuff-p06929245.html?v1=583454844) | Lyocell 100% |  |
| Zara | [SOFT CARROT PANTS](https://www.zara.com/us/en/soft-carrot-pants-p01165719.html?v1=576180565) | Polyester 82% / Viscose 15% / Elastane 3% |  |
| Massimo Dutti | [Side view of a black, closed-toe, slingback flat shoe with a low heel ](https://www.massimodutti.com/us/soft-leather-mule-l11519850) | Cow Leather 100% ‖ Goat Leather 100% | ⚠ 두 줄 |
| Reformation | [Cova Knit Top - Silver Chainmail](https://www.thereformation.com/products/cova-knit-top/1321145SCJ.html) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Alessandra Knit Top - Blue](https://www.thereformation.com/products/alessandra-knit-top/1320998BLU.html) | Nylon 90% / Elastane 10% |  |
| Reformation | [Silvia Top - Black Sequin](https://www.thereformation.com/products/silvia-top/1319257BKQ.html) | Polyester 100% |  |
| Reformation | [Teddy Silk Top - Black Lace](https://www.thereformation.com/products/teddy-silk-top/1304142LCK.html) | Silk 100% |  |
| Reformation | [Rua Bodysuit - Black Sequin](https://www.thereformation.com/products/rua-bodysuit/1321267BKQ.html) | Polyester 95% / Elastane 5% ‖ Nylon 92% / Elastane 8% | ⚠ 두 줄 |
| Reformation | [Thatcher Top - Black](https://www.thereformation.com/products/thatcher-top/1320742BLK.html) | Viscose 100% |  |
| Reformation | [Vanessa Knit Top - Black](https://www.thereformation.com/products/vanessa-knit-top/1319494BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Lindie Tee - White](https://www.thereformation.com/products/lindie-tee/1317578WHT.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Talia Tee - White](https://www.thereformation.com/products/talia-tee/1318544WHT.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Garbo Knit Top - Crushed Violet](https://www.thereformation.com/products/garbo-knit-top/1321409CUV.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Bia Top - Rose Bouquet](https://www.thereformation.com/products/bia-top/1321186BUQ.html) | Viscose 100% |  |
| Reformation | [cardigans](https://www.thereformation.com/sweaters/cardigans) | Cashmere 95% |  |
| Reformation | [Bia Top - Fior Di Latte](https://www.thereformation.com/products/bia-top/1321186FDL.html) | Viscose 100% |  |
| Reformation | [wool](https://www.thereformation.com/sweaters/wool-sweaters) | Wool 100% |  |
| Reformation | [Jesse Sheer Regenerative Merino Sweater Top - Cerulean Color Block](https://www.thereformation.com/products/jesse-sheer-regenerative-merino-sweater-top/1321067CCV.html) | Wool 100% |  |
| Reformation | [Maelani Dress - Moss Garden](https://www.thereformation.com/products/maelani-dress/1320580OGN.html) | Viscose 100% |  |
| Reformation | [Alannah Dress - Racecar](https://www.thereformation.com/products/alannah-dress/1320902RCJ.html) | Viscose 100% |  |
| Reformation | [Iris Knit Dress - Cosmic](https://www.thereformation.com/products/iris-knit-dress/1319563CCZ.html) | Polyester 79% / Metallic 17% / Elastane 4% |  |
| Reformation | [Angeles Dress - Ballad](https://www.thereformation.com/products/angeles-dress/1320722DAL.html) | Viscose 100% |  |
| Reformation | [Aven Pant - Black](https://www.thereformation.com/products/aven-pant/1319708BLK.html) | Viscose 100% |  |
| Reformation | [Fernando Linen Wide Leg Pant - Remy Check](https://www.thereformation.com/products/fernando-linen-wide-leg-pant/1314641RMK.html) | Linen 100% |  |
| Reformation | [Cary High Rise Slouchy Wide Leg Jeans - Petoskey](https://www.thereformation.com/products/cary-high-rise-slouchy-wide-leg-jeans/1310310SKO.html) | Cotton 100% |  |
| Reformation | [Charlee Low Rise Straight Leg Jeans - Petoskey](https://www.thereformation.com/products/charlee-low-rise-straight-leg-jeans/1316984SKO.html) | Cotton 100% |  |
| Reformation | [Vida Low Rise Pant - Pitch Black](https://www.thereformation.com/products/vida-low-rise-pant/1314838PIB.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Vida Linen Low Rise Pant - Oatmeal](https://www.thereformation.com/products/vida-linen-low-rise-pant/1315186OAT.html) | Linen 100% |  |
| Reformation | [Sheba Denim Pant - Island Stripe](https://www.thereformation.com/products/sheba-denim-pant/1319247BAH.html) | Cotton 100% |  |
| Reformation | [Andy Knit Pant - Black](https://www.thereformation.com/products/andy-knit-pant/1321020BLK.html) | Viscose 68% / Nylon 27% / Elastane 5% |  |
| Reformation | [Elara Pant - Shitake](https://www.thereformation.com/products/elara-pant/1320293AKE.html) | Nylon 100% |  |
| Reformation | [Cary Low Rise Slouchy Wide Leg Jeans - Optic White](https://www.thereformation.com/products/cary-low-rise-slouchy-wide-leg-jeans/1313451OPW.html) | Cotton 100% |  |
| Reformation | [Olina Cropped Long Pant - Dark Purple](https://www.thereformation.com/products/olina-cropped-long-pant/1321481DPU.html) | Viscose 70% / Polyester 30% |  |
| Reformation | [Hartley Low Rise Baby Bootcut Pant - Black](https://www.thereformation.com/products/hartley-low-rise-baby-bootcut-pant/1320443BLK.html) | Polyester 65% / Viscose 30% / Elastane 5% |  |
| Reformation | [Vida Linen Low Rise Pant - White](https://www.thereformation.com/products/vida-linen-low-rise-pant/1315186WHT.html) | Linen 100% |  |
| Reformation | [Elara Pant - Trench Coat](https://www.thereformation.com/products/elara-pant/1320293THD.html) | Cotton 100% |  |
| Reformation | [Fernando Linen Wide Leg Pant - Oatmeal](https://www.thereformation.com/products/fernando-linen-wide-leg-pant/1314641OAT.html) | Linen 100% |  |
| Reformation | [Jill Cropped Knit Pant - Heather Grey](https://www.thereformation.com/products/jill-cropped-knit-pant/1319465HTR.html) | Viscose 62% / Nylon 33% / Elastane 5% |  |
| Reformation | [Hadley Mid Rise Satin Pant - Black](https://www.thereformation.com/products/hadley-mid-rise-satin-pant/1320410BLK.html) | Acetate 63% / Polyester 34% / Elastane 3% |  |
| Reformation | [Arlette Pant - Black](https://www.thereformation.com/products/arlette-pant/1320190BLK.html) | Nylon 100% |  |
| Reformation | [Olina Linen Pant - Black](https://www.thereformation.com/products/olina-linen-pant/1308705BLK.html) | Linen 100% |  |
| Athleta | [Salutation High Rise Legging](https://athleta.gap.com/browse/product.do?pid=1175535012) | Nylon 73% / Elastane 27% |  |
| Banana Republic | [Embellished Chiffon Open-Back Tank](https://bananarepublic.gap.com/browse/product.do?pid=826160002) | Polyester 100% ‖ Viscose 96% / Elastane 4% | ⚠ 두 줄 |
| Banana Republic | [Jersey + Taffeta Halter Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=852081002) | Nylon 94% / Elastane 6% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Georgette Strappy Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=900049022) | Viscose 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Splendid | [Supersoft Lace Trim Zip Up](https://splendid.com/products/supersoft-lace-trim-zip-up) | Viscose 95% / Elastane 5% |  |
| Splendid | [Supersoft Lace Trim Jogger](https://splendid.com/products/supersoft-lace-trim-jogger) | Viscose 95% / Elastane 5% |  |
| Splendid | [Supersoft Lace Trim Pant](https://splendid.com/products/supersoft-lace-trim-pant) | Viscose 95% / Elastane 5% |  |
| Splendid | [Supersoft Lace Trim Crewneck](https://splendid.com/products/supersoft-lace-trim-crewneck) | Viscose 95% / Elastane 5% |  |
| Splendid | [Splendid x @Cellajaneblog Scubasoft Wide Leg Pant](https://splendid.com/products/splendid-x-cellajaneblog-scubasoft-wide-leg-pant-in-praline) | Polyester 50% / Viscose 44% / Elastane 6% |  |
| Splendid | [Splendid x @Cellajaneblog Scubasoft Short Sleeve Quarter-Zip Sweatshir](https://splendid.com/products/splendid-x-cellajaneblog-scubasoft-short-sleeve-quarter-zip-sweatshirt-in-praline) | Polyester 50% / Viscose 44% / Elastane 6% |  |
| Splendid | [Supersoft Trim Pant Using LENZING™ECOVERO™ Fibers](https://splendid.com/products/supersoft-trim-pant-using-lenzinga-ecoveroa-fibers) | Viscose 95% / Elastane 5% |  |
| Splendid | [Splendid x @Cellajaneblog Scubasoft Turtleneck Sweatshirt](https://splendid.com/products/splendid-x-cellajaneblog-scubasoft-turtleneck-sweatshirt-in-porcelain) | Polyester 50% / Viscose 44% / Elastane 6% |  |
| Splendid | [Alessandra Silk Short Sleeve Top](https://splendid.com/products/alessandra-silk-short-sleeve-top) | Silk 100% |  |
| Splendid | [Anderson Sweater Tank](https://splendid.com/products/anderson-sweater-tank) | Cotton 60% / Acrylic 40% |  |
| Splendid | [Nicolette Striped Polo Cardigan](https://splendid.com/products/nicolette-striped-polo-cardigan) | Cotton 100% |  |
| Splendid | [Leah Love Sweater](https://splendid.com/products/leah-love-sweater) | Cotton 55% / Nylon 35% / Silk 9% / Elastane 1% |  |
| Splendid | [Brennan Cable Knit Sweater](https://splendid.com/products/brennan-cable-knit-sweater) | Cotton 100% |  |
| Splendid | [Splendid x @Cellajaneblog Mock Neck](https://splendid.com/products/splendid-x-cellajaneblog-mock-neck-in-snow-heather) | Polyester 70% / Viscose 25% / Elastane 5% |  |
| Splendid | [Magnolia Sweater](https://splendid.com/products/magnolia-sweater) | Acrylic 100% |  |
| Splendid | [Banks Sweater Tank](https://splendid.com/products/banks-sweater-tank) | Cotton 100% |  |
| Splendid | [Finn Stripe Sweater](https://splendid.com/products/finn-stripe-sweater) | Viscose 40% / Nylon 35% / Polyester 25% |  |
| Splendid | [Splendid x Wild One Star Sweater](https://splendid.com/products/splendid-x-wild-one-star-sweater) | Cotton 60% / Acrylic 40% |  |
| Splendid | [Santina Stripe Sweater](https://splendid.com/products/santina-stripe-sweater) | Cotton 38% / Nylon 22% / Viscose 20% / Wool 13% / Silk 5% / Cashmere 2% |  |
| Splendid | [Layton Love Sweater](https://splendid.com/products/layton-love-sweater) | Cotton 38% / Nylon 22% / Viscose 20% / Wool 13% / Silk 5% / Cashmere 2% |  |
| Splendid | [Zeena Zip-Up Cardigan](https://splendid.com/products/zeena-zip-up-cardigan) | Acrylic 68% / Polyester 28% / Elastane 4% |  |
| Splendid | [Splendid x @Cellajaneblog Stripe Front Seam Sweater](https://splendid.com/products/splendid-x-cellajaneblog-stripe-front-seam-sweater) | Viscose 72% / Polyester 28% |  |
| Splendid | [Stretch Nylon LYR Twist Top](https://splendid.com/products/stretch-nylon-lyr-twist-top) | Nylon 92% / Elastane 8% |  |
| Splendid | [Cecelia Floral Long Sleeve Tee](https://splendid.com/products/cecelia-floral-long-sleeve-tee) | Polyester 93% / Elastane 7% |  |
| Splendid | [Christa Stripe Sweater Dress](https://splendid.com/products/christa-stripe-sweater-dress) | Viscose 40% / Nylon 35% / Polyester 25% |  |
| Splendid | [Sadie Fringe Sweater Dress](https://splendid.com/products/sadie-fringe-sweater-dress) | Viscose 40% / Nylon 35% / Polyester 25% |  |
| Splendid | [Kelsea Stripe Mini Dress](https://splendid.com/products/kelsea-stripe-mini-dress) | Viscose 100% |  |
| Splendid | [Rosalie Indigo Romper](https://splendid.com/products/rosalie-indigo-romper) | Lyocell 100% |  |
| Splendid | [Splendid x @Cellajaneblog Eyelet Short](https://splendid.com/products/splendid-x-cellajaneblog-eyelet-short-in-white) | Cotton 100% |  |
| Splendid | [Lounge Denim Short](https://splendid.com/products/lounge-denim-short) | Lyocell 100% |  |
| Splendid | [Alie Straight Leg Jean in Light Wash](https://splendid.com/products/alie-straight-leg-jean-in-light-wash) | Cotton 99% / Elastane 1% |  |
| Splendid | [Vintage-Inspired Flare Jean in Medium Wash](https://splendid.com/products/vintage-inspired-flare-jean-in-medium-wash) | Cotton 99% / Elastane 1% |  |
| Splendid | [Wide Leg High Rise Jean](https://splendid.com/products/wide-leg-high-rise-jean) | Cotton 43% / Viscose 33% / Polyester 22% / Elastane 2% |  |
| Splendid | [Emma High Rise Jean in Black](https://splendid.com/products/emma-high-rise-jean-in-black) | Cotton 79% / Lyocell 14% / Elastomultiester 5% / Elastane 2% |  |
| Splendid | [Ravyn Wide Leg Jean](https://splendid.com/products/ravyn-wide-leg-jean) | Cotton 99% / Elastane 1% |  |
| Splendid | [Angie Indigo Straight Leg Pant](https://splendid.com/products/angie-indigo-straight-leg-pant) | Lyocell 100% |  |
| Splendid | [Carson Barrel Leg Jean in Light Wash](https://splendid.com/products/carson-barrel-leg-jean-light-wash) | Cotton 99% / Elastane 1% |  |
| Splendid | [Angie Bleached Indigo Palazzo Pant](https://splendid.com/products/bleached-indigo-angie-palazzo-pant) | Lyocell 100% |  |
| Splendid | [Angie Indigo Palazzo Pant](https://splendid.com/products/angie-indigo-palazzo-pant) | Lyocell 100% |  |
| Splendid | [Lounge Denim Pant](https://splendid.com/products/lounge-denim-pant) | Lyocell 100% |  |
| Splendid | [Angie Indigo Crop Wide Leg Pant](https://splendid.com/products/angie-indigo-pant) | Lyocell 100% |  |
| Splendid | [Gigi Gingham Short](https://splendid.com/products/gigi-gingham-short) | Viscose 60% / Cotton 38% / Elastane 2% |  |
| Splendid | [Gigi Gingham Midi Skirt](https://splendid.com/products/gigi-gingham-midi-skirt) | Viscose 60% / Cotton 38% / Elastane 2% |  |
| Splendid | [Melanie Indigo Skirt](https://splendid.com/products/melanie-indigo-skirt) | Lyocell 100% |  |
| Splendid | [Lounge Denim Jort](https://splendid.com/products/lounge-denim-jort) | Lyocell 100% |  |
| Splendid | [SunSoft UPF 50+ Midi Skirt](https://splendid.com/products/sunsoft-midi-skirt) | Modal 83% / Elastane 17% |  |
| Splendid | [Stella Linen Trim Short](https://splendid.com/products/stella-linen-trim-short) | Linen 100% |  |
| Splendid | [Pia Eyelet Skirt](https://splendid.com/products/pia-eyelet-skirt) | Polyester 100% |  |
| Splendid | [Rosalie Short](https://splendid.com/products/rosalie-short) | Lyocell 77% / Linen 22% / Elastane 1% |  |
| Splendid | [Ava Gauze Maxi Skirt](https://splendid.com/products/ava-gauze-maxi-skirt) | Cotton 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Splendid | [Barrel Leg Denim Pant](https://splendid.com/products/barrel-leg-denim-pant) | Cotton 69% / Polyester 29% / Elastane 2% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 14 · KV put 14 (오버레이 7 · 상세 7) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 460
