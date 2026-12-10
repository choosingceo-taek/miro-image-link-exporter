# 혼용률 보강 — 진짜 크롬 (2026-12-10 09:22Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 441개 · **채움 103개** (23%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 498 | 51 | **51** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 216 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 702 | 7 | **0** | 0 | 7 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **47** | 65 | 4 | 4 | 0 |
| The upside | firefox 새 창 · 차선 | 220 | 6 | **2** | 3 | 1 | 0 | 0 |
| Athleta | firefox · 차선 | 386 | 4 | **3** | 1 | 0 | 0 | 0 |
| H&M | playwright | 745 | 120 | **0** | 0 | 0 | 120 | 0 |
| Anthropologie | playwright | 708 | 120 | **0** | 0 | 0 | 120 | 0 |
| Prana | firefox | 104 | 8 | **0** | 0 | 0 | 8 | 0 |
| Coldwatercreek | firefox | 200 | 2 | **0** | 1 | 1 | 0 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 13일 · 차선) · Chico's(firefox 9일 · 차선) · Addidas(firefox 7일) · FP Movement(firefox 9일) · Free People(firefox 8일) · Garnet hill(firefox 8일) · Joules(firefox 6일) · Loft(firefox 13일) · &Other Stories(firefox 10일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content It's here! Our second après collection with U.S. Ski & Snowboard Shop Women Shop 
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content It's here! Our second après collection with U.S. Ski & Snowboard Shop Women Shop Men New arrivals are here… Shop wo
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content It's here! Our second après collection with U.S. Ski & Snowboard Shop Women Shop 
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Side view of a black, closed-toe, slingback flat shoe with a — https://www.massimodutti.com/us/soft-leather-mule-l11519850
  > Soft leather mule · Black · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER MULE $220 Colour Black ADD TO BASKET Ref. 1519/
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Free shipping on every
- Reformation · knitted tops — https://www.thereformation.com/sweaters/sweater-tops
  > Sweater Tops / Sustainable Sweaters / Reformation / Reformation Skip to main content Read our latest Sustainability Report. Right here. Free shipping on everyth

</details>

<details><summary>읽은 혼용률 103개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [SUPIMA® FITTED T-SHIRT](https://www.zara.com/us/en/supima--fitted-t-shirt-p03431641.html?v1=616708180) | Cotton 100% |  |
| Zara | [THERMAL DRAPED NECK TOP SKI COLLECTION](https://www.zara.com/us/en/ski-collection-thermal-draped-neck-t-shirt-p02375021.html?v1=605237911) | Nylon 75% / Elastane 25% |  |
| Zara | [SKI COLLECTION THERMAL TOP](https://www.zara.com/us/en/thermal-top-ski-collection-p02375022.html?v1=605237913) | Nylon 75% / Elastane 25% |  |
| Zara | [MOCK NECK T-SHIRT](https://www.zara.com/us/en/mock-neck-t-shirt-p03641857.html?v1=620977802) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [JACQUARD SEAMLESS THERMAL T-SHIRT SKI COLLECTION](https://www.zara.com/us/en/seamless-jacquard-thermal-t-shirt-ski-collection-p04388021.html?v1=605238277) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [THERMOLITE® CORE SEAMLESS THERMAL T-SHIRT SKI COLLECTION](https://www.zara.com/us/en/seamless-thermolite--core-thermal-t-shirt-ski-collection-p04388101.html?v1=605316249) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [THERMOLITE® CORE THERMAL T-SHIRT SKI COLLECTION](https://www.zara.com/us/en/thermolite--core-thermal-t-shirt-ski-collection-p01368023.html?v1=605279248) | Lyocell 53% / Nylon 28% / Wool 15% / Elastane 4% |  |
| Zara | [SKI COLLECTION BACK ZIP THERMAL TOP](https://www.zara.com/us/en/ski-collection-thermal-zip-back-top-p02375023.html?v1=605246093) | Nylon 75% / Elastane 25% |  |
| Zara | [CONTRAST LAYERED TOP](https://www.zara.com/us/en/contrast-double-effect-top-p08779629.html?v1=557788494) | Polyester 45% / Acrylic 30% / Nylon 21% / Wool 4% |  |
| Zara | [SOFT CUMMERBUND T-SHIRT](https://www.zara.com/us/en/soft-fajin-t-shirt-p01165825.html?v1=596838681) | Polyester 82% / Viscose 15% / Elastane 3% |  |
| Zara | [FITTED BOAT NECK T-SHIRT](https://www.zara.com/us/en/fitted-boat-neck-t-shirt-p01044637.html?v1=577845086) | Cotton 100% |  |
| Zara | [FITTED ZIP-UP JACKET](https://www.zara.com/us/en/fitted-zip-up-jacket-p03641827.html?v1=614749830) | Modal 49% / Polyester 45% / Elastane 6% |  |
| Zara | [HIGH NECK SWEATSHIRT SKI COLLECTION](https://www.zara.com/us/en/high-neck-sweatshirt-ski-collection-p04805021.html?v1=605287144) | Cotton 100% |  |
| Zara | [PLEATED APPLIQUÉ POPLIN SHIRT](https://www.zara.com/us/en/poplin-shirt-with-pleats-and-applique-p08889593.html?v1=608385193) | Cotton 100% |  |
| Zara | [CHECKED BOW BLOUSE WITH LACE TRIM](https://www.zara.com/us/en/checked-blouse-with-bow-and-lace-trim-p03564173.html?v1=619004490) | Cotton 68% / Polyester 32% |  |
| Zara | [CROPPED FROG FASTENING BLOUSE](https://www.zara.com/us/en/cropped-blouse-with-toggles-p02515627.html?v1=607313306) | Polyester 100% |  |
| Zara | [ZW COLLECTION STRIPED BOMBER SHIRT](https://www.zara.com/us/en/zw-collection-striped-bomber-shirt-p01331386.html?v1=553008941) | Viscose 88% / Nylon 12% |  |
| Zara | [FLOWY OVERSIZED SHIRT](https://www.zara.com/us/en/flowy-oversized-shirt-p06929267.html?v1=551788958) | Lyocell 100% |  |
| Zara | [ZW COLLECTION BIB SHIRT](https://www.zara.com/us/en/zw-collection-bib-front-shirt-p01351859.html?v1=564399761) | Cotton 100% |  |
| Zara | [ZW COLLECTION CONTRAST FLOWY SHIRT](https://www.zara.com/us/en/zw-collection-flowy-contrast-shirt-p01379988.html?v1=586978200) | Viscose 100% |  |
| Zara | [BUTTONED MINI DRESS](https://www.zara.com/us/en/checked-button-mini-dress-p07894210.html?v1=620977807) | Polyester 62% / Viscose 33% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [Bubble Hem Mini Dress](https://www.zara.com/us/en/balloon-hem-mini-dress-p03152206.html?v1=620977805) | Polyester 62% / Viscose 34% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN MIDI DRESS WITH RHINESTONES](https://www.zara.com/us/en/satin-midi-dress-with-shine-detail-p08614989.html?v1=618972844) | Polyester 100% |  |
| Zara | [SUEDE EFFECT MINI DRESS](https://www.zara.com/us/en/faux-suede-mini-dress-p04764304.html?v1=605310539) | Polyester 90% / Elastane 10% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN SLIP DRESS](https://www.zara.com/us/en/satin-slip-dress-p02298051.html?v1=621369267) | Polyester 96% / Elastane 4% |  |
| Zara | [POLYAMIDE MIDI DRESS](https://www.zara.com/us/en/polyamide-midi-dress-p01058506.html?v1=620977833) | Nylon 60% / Elastane 40% |  |
| Zara | [TUXEDO JUMPSUIT - THE ITEM ZARA WOMAN COLLECTION](https://www.zara.com/us/en/smoking-jumpsuit---the-item-zara-woman-collection-p00395129.html?v1=605286574) | Polyester 100% |  |
| Zara | [LACE COMBINED MIDI DRESS](https://www.zara.com/us/en/combined-lace-midi-dress-p08613999.html?v1=618972876) | Polyester 100% ‖ Nylon 100% | ⚠ 두 줄 |
| Zara | [MIXED FABRIC CORSET DRESS](https://www.zara.com/us/en/mixed-fabric-corset-dress-p01355801.html?v1=615161574) | Nylon 60% / Elastane 40% |  |
| Zara | [LACE-UP RUFFLE MINI DRESS](https://www.zara.com/us/en/lace-up-ruffled-mini-dress-p00881211.html?v1=545437152) | Cotton 100% |  |
| Zara | [STRAIGHT SATIN PANTS](https://www.zara.com/us/en/satin-straight-pants-p08938978.html?v1=597452379) | Polyester 85% / Viscose 13% / Elastane 2% |  |
| Zara | [ELASTICATED ANKLE PANTS](https://www.zara.com/us/en/elastic-ankle-pants-p01255598.html?v1=620977819) | Polyester 62% / Viscose 32% / Elastane 6% |  |
| Zara | [FAUX LEATHER ELASTIC WAIST PANTS](https://www.zara.com/us/en/faux-leather-elastic-waist-pants-p04387482.html?v1=605294477) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% |  |
| Zara | [ZW COLLECTION WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-wide-leg-pants-p04344242.html?v1=610871116) | Polyester 68% / Viscose 24% / Wool 4% / Elastane 4% |  |
| Zara | [FAUX LEATHER BARREL PANTS](https://www.zara.com/us/en/faux-leather-barrel-pants-p08005728.html?v1=600172524) | Viscose 95% / Metallic 5% |  |
| Zara | [PLEATED BALLOON PANTS](https://www.zara.com/us/en/pleated-balloon-pants-p01255527.html?v1=619024431) | Polyester 62% / Viscose 32% / Elastane 6% |  |
| Zara | [SATIN SIDE STRIPE PANTS](https://www.zara.com/us/en/satin-side-stripe-pants-p08006593.html?v1=585007223) | Polyester 74% / Elastane 7% / Viscose 19% |  |
| Zara | [BASIC FLEECE PANTS](https://www.zara.com/us/en/basic-fleece-pants-p03199635.html?v1=619018908) | Cotton 65% / Polyester 35% |  |
| Zara | [BASIC STRAIGHT-LEG PLUSH PANTS WITH ADJUSTABLE HEM](https://www.zara.com/us/en/basic-straight-leg-plush-pants-with-adjustable-hem-p08417803.html?v1=562577350) | Polyester 65% / Cotton 35% |  |
| Zara | [ZW COLLECTION BALLOON PANTS](https://www.zara.com/us/en/zw-collection-balloon-pants-p01955570.html?v1=548778203) | Polyester 62% / Viscose 33% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [WOOL STRAIGHT-LEG PANTS ZW COLLECTION](https://www.zara.com/us/en/wool-straight-leg-pants-zw-collection-p02039305.html?v1=599244884) | Wool 88% / Nylon 8% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION WOOL BLEND PINSTRIPE PANTS](https://www.zara.com/us/en/zw-collection-wool-pinstripe-pants-p02040305.html?v1=599929682) | Wool 88% / Nylon 8% / Elastane 4% |  |
| Zara | [ZW COLLECTION WOOL PLEATED PANTS](https://www.zara.com/us/en/zw-collection-wool-pleated-pants-p07290242.html?v1=556918510) | Polyester 55% / Wool 45% ‖ Viscose 100% | ⚠ 두 줄 |
| Zara | [POLKA DOT SATIN EFFECT DRAWSTRING PANTS](https://www.zara.com/us/en/satin-drawstring-pants-p01255480.html?v1=579226095) | Polyester 97% / Elastane 3% |  |
| Zara | [PLEATED LINEN PANTS](https://www.zara.com/us/en/pleated-linen-pants-p07725841.html?v1=556131897) | Cotton 77% / Linen 23% |  |
| Zara | [LINEN BELTED PANTS](https://www.zara.com/us/en/linen-belted-pants-p07801398.html?v1=545494555) | Linen 52% / Viscose 48% |  |
| Zara | [ZW COLLECTION ELASTIC WAIST PANTS](https://www.zara.com/us/en/zw-collection-elastic-waist-pants-p04333246.html?v1=582764597) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [STRIPED CHINO PANTS](https://www.zara.com/us/en/striped-chino-pants-p01003056.html?v1=556131895) | Cotton 97% / Elastane 3% |  |
| Zara | [FAUX LEATHER BALLOON PANTS](https://www.zara.com/us/en/faux-leather-balloon-pants-p01255595.html?v1=571964335) | Polyester 100% |  |
| Zara | [CAPRI PANTS WITH POLYAMIDE](https://www.zara.com/us/en/capri-pants-with-polyamide-p01355462.html?v1=550617757) | Nylon 60% / Elastane 40% |  |
| Zara | [BALLOON PANTS](https://www.zara.com/us/en/bloomer-pants-p05644821.html?v1=562322590) | Lyocell 100% |  |
| Reformation | [Margaret Knit Top - Navy Sparkle](https://www.thereformation.com/products/margaret-knit-top/1317229NVK.html) | Polyester 50% / Metallic 50% |  |
| Reformation | [Avaia Top - Purple](https://www.thereformation.com/products/avaia-top/1321305PRP.html) | Viscose 100% |  |
| Reformation | [Alessandra Knit Top - Ivory Velvet](https://www.thereformation.com/products/alessandra-knit-top/1320998IVV.html) | Polyester 92% / Elastane 8% |  |
| Reformation | [Valina Knit Top - Candlelight](https://www.thereformation.com/products/valina-knit-top/1321273CJL.html) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Eli Oversized Cropped Silk Shirt - Fern](https://www.thereformation.com/products/eli-oversized-cropped-silk-shirt/1321410FER.html) | Silk 100% |  |
| Reformation | [Andy Oversized Shirt - Sunshine](https://www.thereformation.com/products/andy-oversized-shirt/1313819SUN.html) | Cotton 98% / Elastane 2% |  |
| Reformation | [Barrett Knit Dress - Dark Teal](https://www.thereformation.com/products/barrett-knit-dress/1321308GHF.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Cali Knit Dress - Saddle](https://www.thereformation.com/products/cali-knit-dress/1320719SLZ.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Maddie Knit Dress - Carnelian](https://www.thereformation.com/products/maddie-knit-dress/1320715CNX.html) | Lyocell 88% / Elastane 12% ‖ Nylon 94% / Elastane 6% | ⚠ 두 줄 |
| Reformation | [Belany Silk Dress - Black](https://www.thereformation.com/products/belany-silk-dress/1321237BLK.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Solas Silk Dress - Dark Teal](https://www.thereformation.com/products/solas-silk-dress/1321175GHF.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Birdie Linen Dress - Cloud Blue](https://www.thereformation.com/products/birdie-linen-dress/1320101OUD.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Amias Knit Dress - Black](https://www.thereformation.com/products/amias-knit-dress/1321032BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Roma Linen Dress - Muted Navy](https://www.thereformation.com/products/roma-linen-dress/1320130MUN.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Cecilia Linen Dress - Dark Oatmeal](https://www.thereformation.com/products/cecilia-linen-dress/1319452DEK.html) | Linen 100% |  |
| Reformation | [Cole Knit Dress - Black](https://www.thereformation.com/products/cole-knit-dress/1321665BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Demi Knit Two Piece - Midnight](https://www.thereformation.com/products/demi-knit-two-piece/1319743MDN.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Lila Sleep Dress - Midnight](https://www.thereformation.com/products/lila-sleep-dress/1317662MDN.html) | Cotton 50% / Viscose 50% |  |
| Reformation | [Esra Dress - Mesa](https://www.thereformation.com/products/esra-dress/1318659MEJ.html) | Viscose 100% |  |
| Reformation | [Roy Satin Dress - Fior Di Latte](https://www.thereformation.com/products/roy-satin-dress/1317459FDL.html) | Viscose 100% |  |
| Reformation | [Mitzi Knit Dress - Sangre](https://www.thereformation.com/products/mitzi-knit-dress/1321365SNG.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Petites Cassara Dress - Black](https://www.thereformation.com/products/petites-cassara-dress/1321363BLK.html) | Polyester 100% |  |
| Reformation | [Bryanna Dress - Black](https://www.thereformation.com/products/bryanna-dress/1321249BLK.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Petites Ginie Dress - Ivory](https://www.thereformation.com/products/petites-ginie-dress/1321362IVO.html) | Lyocell 65% / Polyester 32% / Elastane 3% |  |
| Reformation | [Birdie Linen Dress - Black](https://www.thereformation.com/products/birdie-linen-dress/1320101BLK.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Opaline Silk Dress - Samba](https://www.thereformation.com/products/opaline-silk-dress/1320057SBA.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Loxley Dress - Sentimental](https://www.thereformation.com/products/loxley-dress/1321152NSG.html) | Viscose 100% |  |
| Reformation | [Carlson Velvet Dress - Citrine](https://www.thereformation.com/products/carlson-velvet-dress/1321184CTF.html) | Viscose 100% |  |
| Reformation | [Pomelina Silk Two Piece - Black](https://www.thereformation.com/products/pomelina-silk-two-piece/1321231BLK.html) | Silk 100% |  |
| Reformation | [Emi Knit Two Piece - Crushed Violet](https://www.thereformation.com/products/emi-knit-two-piece/1316926CUV.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Astrid Two Piece - Walnut](https://www.thereformation.com/products/astrid-two-piece/1319606WNT.html) | Polyester 100% |  |
| Reformation | [Ailany Dress - Jade Green](https://www.thereformation.com/products/ailany-dress/1319572JGR.html) | Viscose 100% |  |
| Reformation | [Lottie Knit Dress - Black](https://www.thereformation.com/products/lottie-knit-dress/1321024BLK.html) | Viscose 68% / Nylon 27% / Elastane 5% |  |
| Reformation | [Claribel Dress - Cream](https://www.thereformation.com/products/claribel-dress/1319500CRM.html) | Viscose 100% |  |
| Reformation | [Naira Dress - Dolly](https://www.thereformation.com/products/naira-dress/1316318LLY.html) | Viscose 100% |  |
| Reformation | [Neri Linen Dress - White](https://www.thereformation.com/products/neri-linen-dress/1319619WHT.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Hadley Knit Dress - Black](https://www.thereformation.com/products/hadley-knit-dress/1320919BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Ghost Dress - Grey](https://www.thereformation.com/products/ghost-dress/1320806GRY.html) | Polyester 100% |  |
| Reformation | [Clive Knit Dress - Black](https://www.thereformation.com/products/clive-knit-dress/1321335BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Ofelia Silk Dress - Verbena](https://www.thereformation.com/products/ofelia-silk-dress/1320564VEX.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Lilibeth Silk Dress - Mineral](https://www.thereformation.com/products/lilibeth-silk-dress/1318768MNL.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Woodson Dress - Black](https://www.thereformation.com/products/woodson-dress/1312497BLK.html) | Viscose 100% |  |
| Reformation | [Jeany Silk Dress - Fior Di Latte](https://www.thereformation.com/products/jeany-silk-dress/1311710FDL.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Arlet Dress - Fior Di Latte](https://www.thereformation.com/products/arlet-dress/1320714FDL.html) | Viscose 100% |  |
| Reformation | [Arlet Dress - Crushed Violet](https://www.thereformation.com/products/arlet-dress/1320714CUV.html) | Viscose 100% |  |
| Reformation | [Pomona Linen Dress - Lipstick](https://www.thereformation.com/products/pomona-linen-dress/1319811LPS.html) | Linen 100% |  |
| Reformation | [Romi Silk Dress - Moss Garden](https://www.thereformation.com/products/romi-silk-dress/1319142OGN.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| The upside | [MARLON CAMILA HOODIE - CHAI [USW326018]](https://www.theupside.com/marlon-camila-hoodie-chai-usw326018/) | Cotton 97% / Nylon 3% |  |
| The upside | [PEACHED HARLEY BRA - WHITE [USW026008]](https://www.theupside.com/peached-harley-bra-white-usw026008/) | Nylon 75% / Elastane 25% |  |
| Athleta | [Venice Ultra Wide Leg Pant](https://athleta.gap.com/browse/product.do?pid=1191833002) | Nylon 75% / Elastane 25% |  |
| Athleta | [Venice Ultra Wide Leg Pant](https://athleta.gap.com/browse/product.do?pid=1191833022) | Nylon 75% / Elastane 25% |  |
| Athleta | [Venice Ultra Wide Leg Pant](https://athleta.gap.com/browse/product.do?pid=1191833012) | Nylon 75% / Elastane 25% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 10 · KV put 10 (오버레이 5 · 상세 5) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 497
