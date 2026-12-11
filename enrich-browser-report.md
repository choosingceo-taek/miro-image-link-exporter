# 혼용률 보강 — 진짜 크롬 (2026-12-11 10:57Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 437개 · **채움 75개** (17%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 498 | 27 | **27** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 218 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 703 | 7 | **0** | 0 | 7 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **45** | 68 | 4 | 3 | 0 |
| The upside | firefox 새 창 · 차선 | 171 | 2 | **0** | 2 | 0 | 0 | 0 |
| Gap | firefox · 차선 | 347 | 1 | **1** | 0 | 0 | 0 | 0 |
| Athleta | firefox · 차선 | 388 | 2 | **2** | 0 | 0 | 0 | 0 |
| Prana | firefox | 103 | 8 | **0** | 0 | 0 | 8 | 0 |
| Coldwatercreek | firefox | 201 | 2 | **0** | 1 | 1 | 0 | 0 |
| Fatface | playwright | 459 | 120 | **0** | 0 | 0 | 120 | 0 |
| Boden | firefox | 368 | 25 | **0** | 0 | 4 | 21 | 0 |
| Arket | playwright | 405 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 12일 · 차선) · Chico's(firefox 8일 · 차선) · Addidas(firefox 6일) · Anthropologie(firefox 3일) · FP Movement(firefox 8일) · Free People(firefox 7일) · Garnet hill(firefox 7일) · Joules(firefox 4일) · Loft(firefox 12일) · &Other Stories(firefox 9일) · H&M(firefox 3일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls Shop Boys It's here! Our second ap
- Massimo Dutti · Side view of a black, closed-toe, slingback flat shoe with a — https://www.massimodutti.com/us/soft-leather-mule-l11519850
  > Soft leather mule · Black · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER MULE $220 Colour Black ADD TO BASKET Ref. 1519/
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% 
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select 

</details>

<details><summary>읽은 혼용률 75개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [THIN STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/thin-strap-polyamide-tank-top-p03905682.html?v1=616977515) | Nylon 94% / Elastane 6% |  |
| Zara | [DOUBLE LAYER LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/double-layer-long-sleeve-t-shirt-p01044648.html?v1=607258295) | Polyester 48% / Modal 48% / Elastane 4% |  |
| Zara | [RIBBED STRAPPY TOP](https://www.zara.com/us/en/ribbed-strappy-top-p04424300.html?v1=619004535) | Cotton 95% / Elastane 5% |  |
| Zara | [HIGH NECK RIB T-SHIRT](https://www.zara.com/us/en/mock-neck-rib-t-shirt-p01044626.html?v1=606185819) | Cotton 96% / Elastane 4% |  |
| Zara | [BOW BLOUSE](https://www.zara.com/us/en/bow-detail-blouse-p09077568.html?v1=598719385) | Polyester 100% |  |
| Zara | [CONTRAST STITCH SCARF BLOUSE](https://www.zara.com/us/en/contrast-topstitch-scarf-blouse-p08870572.html?v1=587357841) | Polyester 100% |  |
| Zara | [ANIMAL PRINT TULLE DRESS](https://www.zara.com/us/en/animal-print-tulle-dress-p05039846.html?v1=581709294) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN BELTED SHIRT](https://www.zara.com/us/en/satin-belted-shirt-p08030896.html?v1=615550115) | Polyester 97% / Elastane 3% |  |
| Zara | [ANIMAL PRINT TULLE DRESS](https://www.zara.com/us/en/animal-print-tulle-dress-p05039406.html?v1=615161583) | Polyester 93% / Elastane 7% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SHOULDER PAD SHORT JUMPSUIT](https://www.zara.com/us/en/shoulder-pad-short-jumpsuit-p04772246.html?v1=613288196) | Polyester 68% / Viscose 28% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [RUFFLE HALTER DRESS](https://www.zara.com/us/en/halter-ruffle-dress-p03564051.html?v1=615161457) | Viscose 72% / Nylon 28% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [VOLUMINOUS SEAM MINI DRESS](https://www.zara.com/us/en/voluminous-seam-mini-dress-p07874444.html?v1=594797201) | Polyester 89% / Elastane 11% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN LACE DRESS](https://www.zara.com/us/en/satin-lace-dress-p09671581.html?v1=608730277) | Polyester 100% |  |
| Zara | [POLKA DOT POPLIN MIDI DRESS](https://www.zara.com/us/en/polka-dot-poplin-midi-dress-p07624423.html?v1=548999384) | Cotton 65% / Nylon 29% / Elastane 6% |  |
| Zara | [LACE TEXTURE MINI DRESS](https://www.zara.com/us/en/lace-texture-mini-dress-p04772293.html?v1=583441499) | Polyester 100% |  |
| Zara | [GINGHAM MIDI DRESS](https://www.zara.com/us/en/gingham-midi-dress-p07953524.html?v1=561603690) | Polyester 47% / Cotton 28% / Viscose 20% / Elastane 5% |  |
| Zara | [PRINTED OVERSIZE CARGO PANTS](https://www.zara.com/us/en/printed-oversized-cargo-pants-p00695250.html?v1=619020105) | Cotton 100% |  |
| Zara | [SATIN SIDE STRIPE PANTS](https://www.zara.com/us/en/satin-side-stripe-pants-p08006593.html?v1=621369276) | Polyester 74% / Elastane 7% / Viscose 19% |  |
| Zara | [ZW COLLECTION PINSTRIPE PLEATED WAISTBAND PANTS](https://www.zara.com/us/en/zw-collection-pinstripe-pleated-waistband-pants-p02015312.html?v1=619021179) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [CUFFED HEM BELTED PANTS](https://www.zara.com/us/en/cuffed-hem-belted-pants-p01478534.html?v1=619018302) | Cotton 55% / Polyester 42% / Elastane 3% |  |
| Zara | [ZW COLLECTION WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-wide-leg-pants-p04344242.html?v1=619021794) | Polyester 68% / Viscose 24% / Wool 4% / Elastane 4% |  |
| Zara | [FLOWY WIDE LEG PANTS](https://www.zara.com/us/en/flowy-wide-leg-pants-p09929249.html?v1=545426650) | Polyester 100% |  |
| Zara | [SOFT CARROT PANTS](https://www.zara.com/us/en/soft-carrot-pants-p01165719.html?v1=576180565) | Polyester 82% / Viscose 15% / Elastane 3% |  |
| Zara | [SOFT STRAIGHT-LEG PANTS](https://www.zara.com/us/en/soft-straight-leg-pants-p08372497.html?v1=610871108) | Polyester 50% / Viscose 31% / Nylon 15% / Elastane 4% |  |
| Zara | [CROPPED STRAIGHT PANTS](https://www.zara.com/us/en/cropped-straight-pants-p08907649.html?v1=590615163) | Polyester 68% / Viscose 29% / Elastane 3% |  |
| Zara | [FAUX SUEDE CARGO PANTS](https://www.zara.com/us/en/faux-suede-cargo-pants-p03454626.html?v1=573088686) | Polyester 93% / Elastane 7% |  |
| Zara | [ZW COLLECTION CARGO CAPRI PANTS](https://www.zara.com/us/en/zw-collection-cargo-capri-pants-p04840243.html?v1=585686576) | Cotton 100% |  |
| Reformation | [Viola Linen Top - Sugar](https://www.thereformation.com/products/viola-linen-top/1317270USG.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Liam Oversized Tee - Black](https://www.thereformation.com/products/liam-oversized-tee/1316462BLK.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Blythe Silk Top - Chartreuse](https://www.thereformation.com/products/blythe-silk-top/1320738USE.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Jule Silk Top - Black](https://www.thereformation.com/products/jule-silk-top/1320027BLK.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [cashmere](https://www.thereformation.com/sweaters/cashmere-sweaters) | Cashmere 95% |  |
| Reformation | [Max Slim Tee - Midnight](https://www.thereformation.com/products/max-slim-tee/1316453MDN.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Jonie Cashmere Oversized Scoop Neck](https://www.thereformation.com/products/jonie-cashmere-oversized-scoop-neck/1319252OAT.html) | Cashmere 95% / Wool 5% ‖ Cashmere 100% | ⚠ 두 줄 |
| Reformation | [Jonie Cashmere Oversized Scoop Neck](https://www.thereformation.com/products/jonie-cashmere-oversized-scoop-neck/1319252GHG.html) | Cashmere 95% / Wool 5% ‖ Cashmere 100% | ⚠ 두 줄 |
| Reformation | [Ashley Regenerative Wool Crew](https://www.thereformation.com/products/ashley-regenerative-wool-crew/1320628PXG.html) | Wool 100% |  |
| Reformation | [Ofelia Silk Dress - Black](https://www.thereformation.com/products/ofelia-silk-dress/1320564BLK.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Dale Dress - Parma Stripe](https://www.thereformation.com/products/dale-dress/1317608PMW.html) | Viscose 100% |  |
| Reformation | [Briony Dress - Forest](https://www.thereformation.com/products/briony-dress/1317086FOE.html) | Viscose 100% |  |
| Reformation | [Ghost Dress - Black](https://www.thereformation.com/products/ghost-dress/1320806BLK.html) | Polyester 100% |  |
| Reformation | [Emma-Rose Silk Dress - Purple](https://www.thereformation.com/products/emma-rose-silk-dress/1319970PRP.html) | Silk 100% |  |
| Reformation | [Cailen Velvet Dress - Black](https://www.thereformation.com/products/cailen-velvet-dress/1321204BLK.html) | Viscose 65% / Nylon 35% |  |
| Reformation | [Conroy Dress - Black](https://www.thereformation.com/products/conroy-dress/1321177BLK.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Manhattan Silk Dress - Almond](https://www.thereformation.com/products/manhattan-silk-dress/1320880ALO.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Marissa Knit Dress - Redwood](https://www.thereformation.com/products/marissa-knit-dress/1320935REY.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Lilibeth Silk Dress - Memory Lane](https://www.thereformation.com/products/lilibeth-silk-dress/1318768MEU.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Cecilia Denim Midi Dress - Wheeler](https://www.thereformation.com/products/cecilia-denim-midi-dress/1320468WHE.html) | Cotton 94% / Elastomultiester 5% / Elastane 1% |  |
| Reformation | [Citron Dress - Black Jacquard](https://www.thereformation.com/products/citron-dress/1314484BJQ.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Zoah Velvet Dress - Black](https://www.thereformation.com/products/zoah-velvet-dress/1321031BLK.html) | Viscose 82% / Silk 18% |  |
| Reformation | [Ginie Dress - Ivory](https://www.thereformation.com/products/ginie-dress/1321317IVO.html) | Lyocell 65% / Polyester 32% / Elastane 3% |  |
| Reformation | [Kel Dress - Black](https://www.thereformation.com/products/kel-dress/1321176BLK.html) | Viscose 100% |  |
| Reformation | [Mariam Dress - Hummingbird Embroidery](https://www.thereformation.com/products/mariam-dress/1320692ZMM.html) | Polyester 100% |  |
| Reformation | [Ginie Dress - Grey](https://www.thereformation.com/products/ginie-dress/1321317GRY.html) | Lyocell 65% / Polyester 32% / Elastane 3% |  |
| Reformation | [Nemy Knit Dress - Mole](https://www.thereformation.com/products/nemy-knit-dress/1316530OOL.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Heaven Silk Dress - Almond](https://www.thereformation.com/products/heaven-silk-dress/1320942ALO.html) | Silk 100% |  |
| Reformation | [Claudia Knit Dress - Sangre](https://www.thereformation.com/products/claudia-knit-dress/1320459SNG.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Jillian Silk Dress - Danube](https://www.thereformation.com/products/jillian-silk-dress/1318344DAN.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Moya Linen Two Piece - White](https://www.thereformation.com/products/moya-linen-two-piece/1314481WHT.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Belany Silk Dress - Vitrine](https://www.thereformation.com/products/belany-silk-dress/1321237VRQ.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Olina Cropped Pant - Dark Purple](https://www.thereformation.com/products/olina-cropped-pant/1317892DPU.html) | Viscose 70% / Polyester 30% |  |
| Reformation | [Olina Cropped Pant - Black Jacquard Hem](https://www.thereformation.com/products/olina-cropped-pant/1317892BJH.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Hartley Low Rise Baby Bootcut Pant - Claystone](https://www.thereformation.com/products/hartley-low-rise-baby-bootcut-pant/1320443CTV.html) | Polyester 100% |  |
| Reformation | [Olina Cropped Pant - Chartreuse](https://www.thereformation.com/products/olina-cropped-pant/1317892USE.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Olina Cropped Pant - Navy](https://www.thereformation.com/products/olina-cropped-pant/1317892NVY.html) | Viscose 68% / Polyester 32% |  |
| Reformation | [Aven Pant - White](https://www.thereformation.com/products/aven-pant/1319708WHT.html) | Viscose 100% |  |
| Reformation | [Olina Cropped Pant - Maroon](https://www.thereformation.com/products/olina-cropped-pant/1317892MRK.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Cary Low Rise Slouchy Wide Leg Jeans - Petoskey](https://www.thereformation.com/products/cary-low-rise-slouchy-wide-leg-jeans/1313451SKO.html) | Cotton 100% |  |
| Reformation | [Blair High Rise Baby Bootcut Jeans - Morel](https://www.thereformation.com/products/blair-high-rise-baby-bootcut-jeans/1318918MOR.html) | Cotton 100% |  |
| Reformation | [Jill Cropped Knit Pant - Black](https://www.thereformation.com/products/jill-cropped-knit-pant/1319465BLK.html) | Viscose 62% / Nylon 33% / Elastane 5% |  |
| Reformation | [Olina Cropped Pant - Cream](https://www.thereformation.com/products/olina-cropped-pant/1317892CRM.html) | Polyester 100% |  |
| Reformation | [Olina Cropped Pant - Mercury](https://www.thereformation.com/products/olina-cropped-pant/1317892MCY.html) | Viscose 68% / Polyester 32% |  |
| Reformation | [Cary Low Rise Slouchy Wide Leg Jeans - Morel](https://www.thereformation.com/products/cary-low-rise-slouchy-wide-leg-jeans/1313451MOR.html) | Cotton 100% |  |
| Gap | [Heavyweight French Terry Barrel Sweatpants](https://www.gap.com/browse/product.do?pid=817099002) | Cotton 86% / Polyester 14% |  |
| Athleta | [Momentum Seamless Tank](https://athleta.gap.com/browse/product.do?pid=624858002) | Nylon 76% / Polyester 20% ‖ Nylon 62% / Polyester 38% | ⚠ 두 줄 |
| Athleta | [Salutation Stash Slim Fit Flare Pant](https://athleta.gap.com/browse/product.do?pid=1174492062) | Nylon 75% / Elastane 25% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 12 · KV put 12 (오버레이 6 · 상세 6) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 484
