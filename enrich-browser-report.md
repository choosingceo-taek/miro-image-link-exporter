# 혼용률 보강 — 진짜 크롬 (2026-12-25 01:18Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 635개 · **채움 153개** (24%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 500 | 62 | **62** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 203 | 4 | **1** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 734 | 4 | **0** | 0 | 4 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **36** | 75 | 2 | 7 | 0 |
| The upside | firefox 새 창 · 차선 | 171 | 2 | **0** | 2 | 0 | 0 | 0 |
| WHBM | firefox 새 창 · 차선 | 412 | 15 | **0** | 6 | 0 | 9 | 0 |
| Gap | firefox · 차선 | 471 | 8 | **8** | 0 | 0 | 0 | 0 |
| Athleta | firefox · 차선 | 382 | 9 | **9** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 590 | 37 | **37** | 0 | 0 | 0 | 0 |
| H&M | playwright | 741 | 120 | **0** | 0 | 0 | 120 | 0 |
| The white company | firefox | 85 | 4 | **0** | 4 | 0 | 0 | 0 |
| Prana | firefox | 102 | 9 | **0** | 0 | 0 | 9 | 0 |
| Anthropologie | playwright | 693 | 120 | **0** | 0 | 0 | 120 | 0 |
| Coldwatercreek | firefox | 201 | 1 | **0** | 1 | 0 | 0 | 0 |
| Joules | playwright | 516 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): Chico's(firefox 9일 · 차선) · Addidas(firefox 7일) · FP Movement(firefox 9일) · Free People(firefox 7일) · Garnet hill(firefox 7일) · Loft(firefox 14일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 9개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content New, new, new... New arrivals are here! Shop now Free shipping on orders of CAD 2
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content New, new, new... New arrivals are here! Shop now Free shipping on orders of CAD 2
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content New, new, new... New arrivals are here! Shop now Free shipping on orders of CAD 250. Learn more New, new, new... Ne
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 -50% $120 12/25 AT 8 PM Col
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 -35% $150
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hi
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hide your wallet. Free express shipping

</details>

<details><summary>읽은 혼용률 153개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [TURTLENECK T-SHIRT](https://www.zara.com/us/en/turtleneck-t-shirt-p02335646.html?v1=624875523) | Modal 48% / Cotton 47% / Elastane 5% |  |
| Zara | [PIQUÉ MOCK NECK T-SHIRT](https://www.zara.com/us/en/pique-mock-neck-t-shirt-p05067177.html?v1=612704451) | Polyester 98% / Elastane 2% |  |
| Zara | [THIN STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/thin-strap-polyamide-tank-top-p03905682.html?v1=624596308) | Nylon 94% / Elastane 6% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424306.html?v1=624875542) | Cotton 100% |  |
| Zara | [SUPIMA® LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/supima--long-sleeve-t-shirt-p00858777.html?v1=587684914) | Cotton 100% |  |
| Zara | [METALLIC BEAD TRIM T-SHIRT](https://www.zara.com/us/en/metallic-bead-t-shirt-p01165129.html?v1=548574495) | Cotton 100% |  |
| Zara | [COTTON EMBROIDERED T-SHIRT](https://www.zara.com/us/en/cotton-embroidered-t-shirt-p02855640.html?v1=547364900) | Cotton 100% |  |
| Zara | [WASHED EFFECT STRIPED T-SHIRT](https://www.zara.com/us/en/striped-wash-effect-t-shirt-p04174668.html?v1=560746394) | Cotton 100% |  |
| Zara | [NBA NEW YORK KNICKS T-SHIRT](https://www.zara.com/us/en/nba-new-york-knicks-t-shirt-p00085156.html?v1=580472381) | Cotton 100% |  |
| Zara | [COTTON SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/short-sleeve-cotton-t-shirt-p06912628.html?v1=547524837) | Cotton 100% |  |
| Zara | [DOUBLE-EFFECT SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/double-effect-short-sleeve-t-shirt-p03641157.html?v1=555132329) | Polyester 48% / Modal 48% / Elastane 4% |  |
| Zara | [Cotton V-Neck T-Shirt](https://www.zara.com/us/en/cotton-v-neck-t-shirt-p00858005.html?v1=549311918) | Cotton 100% |  |
| Zara | [INTERLOCK POCKET T-SHIRT](https://www.zara.com/us/en/interlock-pocket-t-shirt-p00264703.html?v1=549311920) | Cotton 100% |  |
| Zara | [CREW NECK SWEATSHIRT](https://www.zara.com/us/en/crew-neck-sweatshirt-p00858717.html?v1=612704445) | Cotton 53% / Polyester 47% |  |
| Zara | [COLORBLOCK RAGLAN T-SHIRT](https://www.zara.com/us/en/combined-raglan-t-shirt-p00858728.html?v1=560607328) | Cotton 100% |  |
| Zara | [ZIP SWEATSHIRT](https://www.zara.com/us/en/zip-sweatshirt-p02615803.html?v1=611996839) | Cotton 82% / Polyester 17% / Elastane 1% |  |
| Zara | [BASIC FLEECE SWEATSHIRT](https://www.zara.com/us/en/basic-fleece-sweatshirt-p08417800.html?v1=612309378) | Cotton 59% / Polyester 41% |  |
| Zara | [SIDE STRIPE JACKET](https://www.zara.com/us/en/side-stripe-jacket-p02615805.html?v1=576983196) | Cotton 100% |  |
| Zara | [ZIP-UP SWEATSHIRT](https://www.zara.com/us/en/zip-up-sweatshirt-p02615800.html?v1=611996832) | Cotton 79% / Polyester 21% |  |
| Zara | [MOCK NECK INTERLOCK SWEATSHIRT](https://www.zara.com/us/en/mock-neck-interlock-sweatshirt-p02335668.html?v1=602503046) | Cotton 80% / Polyester 20% |  |
| Zara | [SOFT TOP](https://www.zara.com/us/en/soft-top-p01058627.html?v1=560150409) | Acrylic 45% / Polyester 31% / Nylon 24% |  |
| Zara | [VOLUMINOUS TECHNICAL SWEATSHIRT](https://www.zara.com/us/en/technical-volume-sweatshirt-p05063825.html?v1=611996834) | Polyester 80% / Viscose 16% / Elastane 4% |  |
| Zara | [DISTRESSED EMBROIDERED SWEATSHIRT](https://www.zara.com/us/en/distressed-embroidered-sweatshirt-p00858745.html?v1=583452687) | Cotton 100% |  |
| Zara | [ZIP-UP HOODIE SWEATSHIRT](https://www.zara.com/us/en/zip-up-hoodie-sweatshirt-p05070494.html?v1=561615312) | Cotton 91% / Nylon 9% |  |
| Zara | [HIGH COLLAR POPLIN SHIRT](https://www.zara.com/us/en/poplin-shirt-with-stand-up-collar-p02025534.html?v1=624875511) | Cotton 74% / Polyester 23% / Elastane 3% |  |
| Zara | [SATIN FINISH JEWEL BUTTON SHIRT](https://www.zara.com/us/en/satin-finish-jewel-button-shirt-p02066306.html?v1=615366936) | Polyester 100% |  |
| Zara | [SATIN SHIRT WITH JEWEL BUTTONS](https://www.zara.com/us/en/satin-shirt-with-jewel-buttons-p02022581.html?v1=624596304) | Polyester 100% |  |
| Zara | [BACK BOW DRAPED BLOUSE](https://www.zara.com/us/en/draped-back-bow-blouse-p07819627.html?v1=624596337) | Polyester 100% |  |
| Zara | [STRIPED POPLIN SHIRT](https://www.zara.com/us/en/striped-poplin-shirt-p08920816.html?v1=602868859) | Viscose 87% / Nylon 13% |  |
| Zara | [STRIPED HIGH-NECK SHIRT](https://www.zara.com/us/en/stand-collar-striped-shirt-p05029198.html?v1=555140701) | Cotton 82% / Nylon 18% |  |
| Zara | [ZW COLLECTION LINEN BLEND SHIRT](https://www.zara.com/us/en/zw-collection-linen-shirt-p02183243.html?v1=590173025) | Cotton 50% / Linen 50% |  |
| Zara | [ZW COLLECTION WRAP-FRONT POPLIN SHIRT](https://www.zara.com/us/en/zw-collection-crossover-poplin-shirt-p09479257.html?v1=580755188) | Cotton 100% |  |
| Zara | [CONTRAST TRIM PLEATED SHIRT](https://www.zara.com/us/en/contrast-piping-pleated-shirt-p07041312.html?v1=561212547) | Viscose 87% / Nylon 13% |  |
| Zara | [SEQUIN FLORAL BLOUSE](https://www.zara.com/us/en/sequin-floral-blouse-p08042991.html?v1=593507070) | Acetate 80% / Nylon 20% |  |
| Zara | [OVERSIZED HIGH-NECK SHIRT](https://www.zara.com/us/en/oversized-high-neck-shirt-p04772043.html?v1=553606724) | Cotton 100% |  |
| Zara | [EMBROIDERED RUFFLE BLOUSE](https://www.zara.com/us/en/embroidered-ruffle-blouse-p07969235.html?v1=564534119) | Cotton 68% / Polyester 32% |  |
| Zara | [CONTOURING MIDI DRESS](https://www.zara.com/us/en/contouring-midi-dress-p01355455.html?v1=547021373) | Nylon 60% / Elastane 40% |  |
| Zara | [VOLUME SLEEVE MINI DRESS](https://www.zara.com/us/en/voluminous-sleeve-mini-dress-p04772226.html?v1=610629294) | Polyester 84% / Viscose 14% / Elastane 2% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [OPEN BACK LONG JUMPSUIT](https://www.zara.com/us/en/open-back-long-jumpsuit-p01355459.html?v1=545969141) | Nylon 60% / Elastane 40% |  |
| Zara | [POLYAMIDE BLEND MIDI DRESS](https://www.zara.com/us/en/polyamide-blend-midi-dress-p01355452.html?v1=545951294) | Nylon 60% / Elastane 40% |  |
| Zara | [ZW COLLECTION SLIP DRESS](https://www.zara.com/us/en/zw-collection-slip-dress-p02276887.html?v1=579839774) | Viscose 100% |  |
| Zara | [ZW COLLECTION PRINTED MIDI DRESS](https://www.zara.com/us/en/zw-collection-printed-midi-dress-p02281020.html?v1=562441779) | Viscose 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [POLKA DOT HALTER MIDI DRESS](https://www.zara.com/us/en/polka-dot-halter-midi-dress-p01165169.html?v1=557838617) | Polyester 100% |  |
| Zara | [SHINY SATIN-EFFECT MIDI DRESS](https://www.zara.com/us/en/satin-gloss-effect-midi-dress-p08741246.html?v1=550281614) | Polyester 100% |  |
| Zara | [STRAPPY MAXI DRESS](https://www.zara.com/us/en/long-strappy-dress-p02298705.html?v1=560613342) | Polyester 95% / Elastane 5% |  |
| Zara | [BELTED JUMPSUIT](https://www.zara.com/us/en/belted-combined-jumpsuit-p03897159.html?v1=550423020) | Polyester 100% |  |
| Zara | [PLEATED WIDE-LEG PANTS](https://www.zara.com/us/en/pleated-wide-leg-pants-p02011636.html?v1=624875500) | Polyester 74% / Viscose 20% / Elastane 6% |  |
| Zara | [FROG FASTENING SHORT DRESS](https://www.zara.com/us/en/frog-fastening-mini-dress-p03897164.html?v1=551420276) | Polyester 92% / Elastane 8% |  |
| Zara | [COTTON POCKET PANTS](https://www.zara.com/us/en/cotton-pocket-pants-p03253811.html?v1=548574503) | Cotton 100% |  |
| Zara | [WIDE-LEG DOUBLE-WAIST PANTS](https://www.zara.com/us/en/wide-leg-double-waist-pants-p01608425.html?v1=575054085) | Polyester 62% / Elastane 5% / Viscose 33% |  |
| Zara | [PLEATED CARROT PANTS](https://www.zara.com/us/en/pleated-carrot-pants-p02753226.html?v1=569985629) | Polyester 67% / Viscose 28% / Elastane 5% |  |
| Zara | [BLOOMER PANTS](https://www.zara.com/us/en/balloon-pants-p04786454.html?v1=550388816) | Lyocell 77% / Wool 17% / Elastane 6% |  |
| Zara | [RUSTIC PANTS](https://www.zara.com/us/en/rustic-pants-p01223464.html?v1=560653659) | Polyester 56% / Cotton 40% / Wool 1% / Nylon 1% / Acrylic 1% / Elastane 1% |  |
| Zara | [ZW COLLECTION FRONT PLEAT PANTS](https://www.zara.com/us/en/zw-collection-front-pleat-pants-p04333241.html?v1=569243608) | Polyester 100% |  |
| Zara | [LONG FLEECE BERMUDA SHORTS](https://www.zara.com/us/en/long-fleece-bermuda-shorts-p04174831.html?v1=605502536) | Cotton 78% / Polyester 15% / Viscose 4% / Elastane 3% |  |
| Zara | [SATIN EFFECT BALLOON PANTS](https://www.zara.com/us/en/satin-effect-pants-p04387276.html?v1=574371170) | Polyester 100% |  |
| Zara | [PALAZZO PANTS](https://www.zara.com/us/en/palazzo-pants-p05039640.html?v1=553260080) | Cotton 56% / Polyester 41% / Elastane 3% |  |
| Zara | [PINSTRIPE GATHERED PANTS](https://www.zara.com/us/en/pinstripe-gathered-pants-p01255579.html?v1=553031684) | Polyester 92% / Elastane 5% / Viscose 3% |  |
| Zara | [BURNOUT BALLOON PANTS](https://www.zara.com/us/en/burnout-pants-p08741280.html?v1=553008957) | Viscose 65% / Nylon 35% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN PANTS WITH BUTTONED HEMS](https://www.zara.com/us/en/satin-pants-with-buttoned-hem-p07826961.html?v1=556949116) | Polyester 84% / Viscose 16% |  |
| Zara | [FLOWY BAGGY PANTS](https://www.zara.com/us/en/flowy-baggy-pants-p05644709.html?v1=549809082) | Lyocell 100% |  |
| Zara | [LINEN BLEND STRAIGHT LEG PANTS](https://www.zara.com/us/en/linen-straight-leg-pants-p09929141.html?v1=562838463) | Linen 52% / Viscose 48% |  |
| J crew | [CC539](https://www.jcrew.com/p/womens/categories/clothing/jeans/slim/slim-jean/CC539) | Cotton 94% / Polyester 4% / Elastane 2% |  |
| Reformation | [Thatcher Top - Tan Tiger](https://www.thereformation.com/products/thatcher-top/1320742TGT.html) | Viscose 100% |  |
| Reformation | [Veya Silk Top - Purple](https://www.thereformation.com/products/veya-silk-top/1319462PRP.html) | Silk 100% |  |
| Reformation | [Aylani Knit Top - Fior Di Latte](https://www.thereformation.com/products/aylani-knit-top/1319748FDL.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Dusk Knit Top - Crushed Violet](https://www.thereformation.com/products/dusk-knit-top/1312627CUV.html) | Cotton 88% / Elastane 12% |  |
| Reformation | [Roscoe Tee - Midnight With Racecar](https://www.thereformation.com/products/roscoe-tee/1321433MWQ.html) | Cotton 100% |  |
| Reformation | [Zev Top - Fior Di Latte](https://www.thereformation.com/products/zev-top/1320594FDL.html) | Viscose 100% |  |
| Reformation | [Iris Knit Top - Midnight](https://www.thereformation.com/products/iris-knit-top/1318710MDN.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Liam Oversized Tee - Heather Grey](https://www.thereformation.com/products/liam-oversized-tee/1316462HTR.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Leven Knit Top - Black](https://www.thereformation.com/products/leven-knit-top/1320705BLK.html) | Polyester 100% |  |
| Reformation | [Landon Knit Top - Black](https://www.thereformation.com/products/landon-knit-top/1320608BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Rowan Crew Tee - White](https://www.thereformation.com/products/rowan-crew-tee/1316467WHT.html) | Cotton 100% |  |
| Reformation | [Asher Oversized Long Sleeve Tee - White](https://www.thereformation.com/products/asher-oversized-long-sleeve-tee/1316459WHT.html) | Cotton 100% |  |
| Reformation | [Veya Silk Top - Boysenberry](https://www.thereformation.com/products/veya-silk-top/1319462BSN.html) | Silk 100% |  |
| Reformation | [Eli Oversized Shirt - Sheer Brown](https://www.thereformation.com/products/eli-oversized-shirt/1316192SHN.html) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Larah Knit Top - Black](https://www.thereformation.com/products/larah-knit-top/1320794BLK.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Ezra Slim Fit Long Sleeve - Heather Taupe](https://www.thereformation.com/products/ezra-slim-fit-long-sleeve/1316457HEP.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Eli Oversized Shirt - Sheer Black](https://www.thereformation.com/products/eli-oversized-shirt/1316192HRK.html) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Raya Fitted Silk Shirt - Black](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179BLK.html) | Silk 100% |  |
| Reformation | [Iris Knit Top - Lipstick](https://www.thereformation.com/products/iris-knit-top/1318710LPS.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Thatcher Top - Crushed Violet](https://www.thereformation.com/products/thatcher-top/1320742CUV.html) | Viscose 100% |  |
| Reformation | [Raya Fitted Silk Shirt - Hibiscus Tea](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179HTE.html) | Silk 100% |  |
| Reformation | [Iris Knit Top - Fior Di Latte](https://www.thereformation.com/products/iris-knit-top/1318710FDL.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Asher Oversized Long Sleeve Tee - Black](https://www.thereformation.com/products/asher-oversized-long-sleeve-tee/1316459BLK.html) | Cotton 100% |  |
| Reformation | [Norette Knit Top - Fior Di Latte](https://www.thereformation.com/products/norette-knit-top/1320799FDL.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Rowan Crew Tee - Slate With Babygirl](https://www.thereformation.com/products/rowan-crew-tee/1316467SWG.html) | Cotton 100% |  |
| Reformation | [Haley-Kate Top - Ivory](https://www.thereformation.com/products/haley-kate-top/1319905IVO.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Noelle Tee - Skyline With Midnight](https://www.thereformation.com/products/noelle-tee/1320260SWM.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Wren Oversized Long Sleeve Tee - White](https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048WHT.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Nox Knit Cardigan Set - Black](https://www.thereformation.com/products/nox-knit-cardigan-set/1321146BLK.html) | Lyocell 100% |  |
| Reformation | [Raya Fitted Silk Shirt - Smoky Quartz](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179SYQ.html) | Silk 100% |  |
| Reformation | [Zev Top - Mole](https://www.thereformation.com/products/zev-top/1320594OOL.html) | Viscose 100% |  |
| Reformation | [Hetty Top - Deep Red](https://www.thereformation.com/products/hetty-top/1320726DPR.html) | Viscose 53% / Lyocell 25% / Linen 22% |  |
| Reformation | [Esti Linen Top - White](https://www.thereformation.com/products/esti-linen-top/1320440WHT.html) | Linen 100% |  |
| Reformation | [Raya Fitted Silk Shirt - Nebula](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179NBN.html) | Silk 100% |  |
| Reformation | [Raya Fitted Shirt - Citrine](https://www.thereformation.com/products/raya-fitted-shirt/1319018CTF.html) | Viscose 82% / Silk 18% |  |
| Reformation | [Raya Fitted Silk Shirt - Vitrine](https://www.thereformation.com/products/raya-fitted-silk-shirt/1319179VRQ.html) | Silk 100% |  |
| Gap | [Modern Rib Henley T-Shirt](https://www.gap.com/browse/product.do?pid=1203304022) | Cotton 58% / Modal 38% / Elastane 4% |  |
| Gap | [Modern Boatneck Baseball T-Shirt](https://www.gap.com/browse/product.do?pid=1197384012) | Cotton 58% / Modal 39% / Elastane 3% |  |
| Gap | [Modern Rib Henley T-Shirt](https://www.gap.com/browse/product.do?pid=1203304032) | Cotton 58% / Modal 38% / Elastane 4% |  |
| Gap | [Modern Boatneck Baseball T-Shirt](https://www.gap.com/browse/product.do?pid=1197384002) | Cotton 58% / Modal 39% / Elastane 3% |  |
| Gap | [Modern Rib Henley T-Shirt](https://www.gap.com/browse/product.do?pid=1203304012) | Cotton 58% / Modal 38% / Elastane 4% |  |
| Gap | [Sheer Rib Henley T-Shirt](https://www.gap.com/browse/product.do?pid=843482012) | Polyester 68% / Viscose 29% / Elastane 3% |  |
| Gap | [Linen-Blend Lace-Inset Maxi Dress](https://www.gap.com/browse/product.do?pid=878189002) | Linen 55% / Viscose 45% |  |
| Gap | [Adult The Simpsons VintageSoft Hoodie](https://www.gap.com/browse/product.do?pid=907426012) | Cotton 77% / Polyester 23% |  |
| Athleta | [Signature Rib Scoop Tee](https://athleta.gap.com/browse/product.do?pid=1175457022) | Modal 84% / Elastane 16% |  |
| Athleta | [TrainKnit Top](https://athleta.gap.com/browse/product.do?pid=1174483032) | Polyester 94% / Elastane 6% |  |
| Athleta | [Move With Ease Relaxed Top](https://athleta.gap.com/browse/product.do?pid=1190022042) | Polyester 56% / Modal 37% / Elastane 7% |  |
| Athleta | [Midday Relaxed Poplin Shirt](https://athleta.gap.com/browse/product.do?pid=853636092) | Polyester 100% |  |
| Athleta | [Move With Ease V-Neck Top](https://athleta.gap.com/browse/product.do?pid=1174491022) | Polyester 56% / Modal 37% / Elastane 7% |  |
| Athleta | [TrainKnit Tee](https://athleta.gap.com/browse/product.do?pid=1174487022) | Polyester 94% / Elastane 6% |  |
| Athleta | [Seasoft Boat Neck Tee](https://athleta.gap.com/browse/product.do?pid=865633032) | Polyester 49% / Modal 43% / Elastane 8% |  |
| Athleta | [Seasoft Full Zip](https://athleta.gap.com/browse/product.do?pid=845212162) | Polyester 49% / Modal 43% / Elastane 8% |  |
| Athleta | [Seasoft V-Neck Sweatshirt](https://athleta.gap.com/browse/product.do?pid=1174523122) | Polyester 49% / Modal 43% / Elastane 8% |  |
| Banana Republic | [Ribbed Henley Tank](https://bananarepublic.gap.com/browse/product.do?pid=899792032) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Refined Baby T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=443576202) | Cotton 91% / Elastane 9% |  |
| Banana Republic | [Stretch-Cotton High-Neck Top](https://bananarepublic.gap.com/browse/product.do?pid=1180996002) | Cotton 94% / Elastane 6% |  |
| Banana Republic | [Vintage Cotton Ruched-Side T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1180103002) | Cotton 100% |  |
| Banana Republic | [Minimalist Cotton Tank](https://bananarepublic.gap.com/browse/product.do?pid=872943092) | Cotton 100% |  |
| Banana Republic | [Ribbed Boatneck Top](https://bananarepublic.gap.com/browse/product.do?pid=899784002) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Minimalist Cotton V-Neck Tank](https://bananarepublic.gap.com/browse/product.do?pid=899776032) | Cotton 100% |  |
| Banana Republic | [Ribbed Elbow-Sleeve T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=744449012) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Ribbed Henley Tank](https://bananarepublic.gap.com/browse/product.do?pid=899792002) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Stretch-Satin Lace-Trim Camisole](https://bananarepublic.gap.com/browse/product.do?pid=910755012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Terry Boxy Sweatshirt](https://bananarepublic.gap.com/browse/product.do?pid=1180106012) | Cotton 78% / Polyester 22% |  |
| Banana Republic | [Luxe Wool-Blend Tie-Scarf Turtleneck](https://bananarepublic.gap.com/browse/product.do?pid=1186882012) | Viscose 66% / Wool 29% / Elastane 5% |  |
| Banana Republic | [Bias-Cut Stretch-Satin Mini Dress](https://bananarepublic.gap.com/browse/product.do?pid=1189465012) | Viscose 99% / Elastane 1% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Seamed Denim Mini Dress](https://bananarepublic.gap.com/browse/product.do?pid=873345002) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Merino Wool-Cotton Maxi Sweater Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180141022) | Wool 55% / Cotton 45% |  |
| Banana Republic | [Stretch-Cotton Barrel Midi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180113012) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Drapey Georgette Bias-Cut Slip Dress](https://bananarepublic.gap.com/browse/product.do?pid=900017022) | Viscose 96% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Stretch-Crepe Ruched Midi Dress](https://bananarepublic.gap.com/browse/product.do?pid=829272002) | Viscose 94% / Elastane 6% |  |
| Banana Republic | [Mesh Long-Sleeve Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180120062) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Banana Republic x La Ligne The Mesh Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1183875002) | Nylon 100% |  |
| Banana Republic | [Banana Republic x La Ligne The Wide-Leg Pant](https://bananarepublic.gap.com/browse/product.do?pid=1183884002) | Wool 53% / Polyester 43% / Elastane 4% |  |
| Banana Republic | [Banana Republic x La Ligne The Drapey Ponte Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1183874002) | Viscose 82% / Nylon 14% / Elastane 4% |  |
| Banana Republic | [Mid-Rise Relaxed Corduroy Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180270012) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Ultra High-Rise Modern Straight Italian Lightweight Wool Pant](https://bananarepublic.gap.com/browse/product.do?pid=539384062) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Aurelia Italian Satin Sleeveless Trapeze Dress](https://bananarepublic.gap.com/browse/product.do?pid=909590002) | Viscose 100% |  |
| Banana Republic | [Ultra High-Rise Modern Straight City Stretch Pant](https://bananarepublic.gap.com/browse/product.do?pid=713498032) | Viscose 92% / Elastane 8% |  |
| Banana Republic | [Ultra High-Rise Modern Straight Italian Lightweight Wool Pant](https://bananarepublic.gap.com/browse/product.do?pid=539384022) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Ultra High-Rise Modern Straight City Stretch Pant](https://bananarepublic.gap.com/browse/product.do?pid=713498012) | Viscose 92% / Elastane 8% |  |
| Banana Republic | [High-Rise Slim Drapey Ponte Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=875489032) | Viscose 68% / Nylon 28% / Elastane 4% |  |
| Banana Republic | [Straight Everywhere Ponte Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=445853002) | Viscose 71% / Nylon 24% / Elastane 5% |  |
| Banana Republic | [Ultra High-Rise Modern Slim Italian Lightweight Wool Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=713495082) | Wool 98% / Elastane 2% |  |
| Banana Republic | [High-Rise Slim Drapey Ponte Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=875489042) | Viscose 68% / Nylon 28% / Elastane 4% |  |
| Banana Republic | [Ultra High-Rise Modern Slim Italian Lightweight Wool Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=713495062) | Wool 98% / Elastane 2% |  |
| Banana Republic | [High-Rise Slim Drapey Ponte Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=875489022) | Viscose 68% / Nylon 28% / Elastane 4% |  |
| Banana Republic | [Ultra High-Rise Modern Slim City Stretch Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=713508032) | Viscose 92% / Elastane 8% |  |
| Banana Republic | [Ultra High-Rise Modern Slim Italian Lightweight Wool Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=713495002) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Ultra High-Rise Modern Slim City Stretch Ankle Pant](https://bananarepublic.gap.com/browse/product.do?pid=713508012) | Viscose 92% / Elastane 8% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 20 · KV put 20 (오버레이 10 · 상세 10) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 468
