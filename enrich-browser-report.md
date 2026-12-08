# 혼용률 보강 — 진짜 크롬 (2026-12-08 07:16Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 328개 · **채움 100개** (30%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 499 | 10 | **10** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 204 | 6 | **5** | 0 | 1 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 696 | 7 | **0** | 0 | 7 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 106 | **66** | 34 | 4 | 2 | 0 |
| The upside | firefox 새 창 · 차선 | 231 | 1 | **0** | 0 | 1 | 0 | 0 |
| WHBM | firefox 새 창 · 차선 | 443 | 7 | **0** | 0 | 3 | 4 | 0 |
| Gap | firefox · 차선 | 471 | 4 | **4** | 0 | 0 | 0 | 0 |
| Athleta | firefox · 차선 | 389 | 5 | **5** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 594 | 4 | **4** | 0 | 0 | 0 | 0 |
| Loft | playwright | 706 | 120 | **0** | 0 | 120 | 0 | 0 |
| Prana | firefox | 103 | 8 | **0** | 0 | 0 | 8 | 0 |
| Coldwatercreek | firefox | 206 | 3 | **0** | 2 | 1 | 0 | 0 |
| Boden | firefox | 364 | 33 | **6** | 0 | 0 | 27 | 0 |
| Ann Taylor | firefox | 396 | 14 | **0** | 0 | 14 | 0 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): Chico's(firefox 11일 · 차선) · Addidas(firefox 9일) · Anthropologie(firefox 6일) · Fatface(firefox 9일) · FP Movement(firefox 11일) · Free People(firefox 10일) · Garnet hill(firefox 10일) · Joules(firefox 8일) · Lululemon(firefox 6일) · &Other Stories(firefox 12일) · H&M(firefox 6일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Our second collection with U.S. Ski & Snowboard drops at 9am ET Don't miss it New arrivals are here… Shop women Sho
- Massimo Dutti · Side view of a black, closed-toe, slingback flat shoe with a — https://www.massimodutti.com/us/soft-leather-mule-l11519850
  > Soft leather mule · Black · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER MULE $220 Colour Black ADD TO BASKET Ref. 1519/
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER LACE-UP SHOES $240 Colour White ADD TO
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Cuter in person. Find 
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Cuter in person. Find a store near you. Free shipping on ev
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Cuter in person. Find a store nea
- Reformation · knitted tops — https://www.thereformation.com/sweaters/sweater-tops
  > Sweater Tops / Sustainable Sweaters / Reformation / Reformation Skip to main content Read our latest Sustainability Report. Right here. Cuter in person. Find a 

</details>

<details><summary>읽은 혼용률 100개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [FITTED SHORT-SLEEVE T-SHIRT](https://www.zara.com/us/en/fitted-short-sleeve-t-shirt-p04174325.html?v1=620145981) | Cotton 93% / Elastane 7% |  |
| Zara | [SLEEVELESS TOP](https://www.zara.com/us/en/sleeveless-top-p03641871.html?v1=619021390) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [ASYMMETRIC PLEATED T-SHIRT](https://www.zara.com/us/en/asymmetric-pleated-t-shirt-p00085801.html?v1=560830111) | Cotton 100% |  |
| Zara | [TURTLENECK T-SHIRT](https://www.zara.com/us/en/turtleneck-t-shirt-p02335646.html?v1=615161651) | Modal 48% / Cotton 47% / Elastane 5% |  |
| Zara | [POPLIN STAND COLLAR SHIRT](https://www.zara.com/us/en/high-neck-poplin-shirt-p09060534.html?v1=616671307) | Cotton 74% / Polyester 23% / Elastane 3% |  |
| Zara | [ZIP-UP SWEATSHIRT JACKET](https://www.zara.com/us/en/zip-up-sweatshirt-jacket-p04174816.html?v1=606253711) | Cotton 85% / Elastane 2% / Polyester 13% |  |
| Zara | [SEQUIN FEATHER SHIRT](https://www.zara.com/us/en/sequin-feather-shirt-p02896995.html?v1=615853229) | Polyester 100% |  |
| Zara | [STRIPED FLOWY SHIRT](https://www.zara.com/us/en/fluid-striped-shirt-p07054519.html?v1=569270942) | Viscose 71% / Polyester 29% |  |
| Zara | [HIGH-WAISTED PANTS](https://www.zara.com/us/en/high-waisted-pants-p01608262.html?v1=585050948) | Polyester 71% / Viscose 22% / Elastane 7% |  |
| Zara | [WASHED EFFECT CARGO JOGGER PANTS](https://www.zara.com/us/en/washed-effect-cargo-jogger-pants-p01131826.html?v1=590193161) | Cotton 100% |  |
| J crew | [CZ614](https://www.jcrew.com/p/womens/categories/clothing/pants/flare/CZ614) | Cotton 98% / Elastane 2% |  |
| J crew | [CT943](https://www.jcrew.com/p/womens/categories/clothing/sweaters/pullovers/CT943) | Linen 63% / Cotton 24% / Viscose 13% |  |
| J crew | [CZ931](https://www.jcrew.com/p/womens/categories/clothing/skirts/a-line/CZ931) | Polyester 100% |  |
| J crew | [ME771](https://www.jcrew.com/m/womens/categories/clothing/pants/relaxed/luna-pant-in-chambray/ME771) | Cotton 100% |  |
| J crew | [CS092](https://www.jcrew.com/p/womens/categories/clothing/pants/wide-leg/tall-wide-leg-belted-pant-in-luster-canvas/CS092) | Viscose 100% |  |
| Reformation | [Frankie Knit Bodysuit $108](https://www.thereformation.com/products/frankie-knit-bodysuit/1321150LCK.html?dwvar_1321150LCK_color=LCK) | Nylon 92% / Elastane 8% |  |
| Reformation | [Katherine Shirt $128](https://www.thereformation.com/products/katherine-shirt/1320596LPS.html?dwvar_1320596LPS_color=LPS) | Cotton 97% / Elastane 3% |  |
| Reformation | [Katherine Shirt $128](https://www.thereformation.com/products/katherine-shirt/1320596BGW.html?dwvar_1320596BGW_color=BGW) | Cotton 97% / Elastane 3% |  |
| Reformation | [Eli Oversized Shirt $128](https://www.thereformation.com/products/eli-oversized-shirt/1316192HRU.html?dwvar_1316192HRU_color=HRU) | Cotton 98% / Elastane 2% |  |
| Reformation | [Mellen Polo Knit Top $98](https://www.thereformation.com/products/mellen-polo-knit-top/1319584CTF.html?dwvar_1319584CTF_color=CTF) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Haila Mini Dress $248](https://www.thereformation.com/products/haila-mini-dress/1321753CVV.html?dwvar_1321753CVV_color=CVV) | Viscose 100% |  |
| Reformation | [Ashlyn Dress $248](https://www.thereformation.com/products/ashlyn-dress/1321359BLK.html?dwvar_1321359BLK_color=BLK) | Acetate 71% / Polyester 29% |  |
| Reformation | [Frankie Dress $298](https://www.thereformation.com/products/frankie-dress/1314189MGT.html?dwvar_1314189MGT_color=MGT) | Viscose 60% / Polyester 40% |  |
| Reformation | [Raya Fitted Voile Shirt $128](https://www.thereformation.com/products/raya-fitted-voile-shirt/1320073WHT.html?dwvar_1320073WHT_color=WHT) | Cotton 50% / Viscose 50% |  |
| Reformation | [Aqualune Dress $378](https://www.thereformation.com/products/aqualune-dress/1320384FZZ.html?dwvar_1320384FZZ_color=FZZ) | Linen 100% |  |
| Reformation | [Liara Silk Top $168](https://www.thereformation.com/products/liara-silk-top/1321264BSN.html?dwvar_1321264BSN_color=BSN) | Silk 100% |  |
| Reformation | [Iris Knit Top $98](https://www.thereformation.com/products/iris-knit-top/1318710LPS.html?dwvar_1318710LPS_color=LPS) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Norette Knit Top $98](https://www.thereformation.com/products/norette-knit-top/1320799CUV.html?dwvar_1320799CUV_color=CUV) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Alessandra Knit Top $108](https://www.thereformation.com/products/alessandra-knit-top/1320998BLU.html?dwvar_1320998BLU_color=BLU) | Nylon 90% / Elastane 10% |  |
| Reformation | [Cassara Dress $328](https://www.thereformation.com/products/cassara-dress/1321135UBR.html?dwvar_1321135UBR_color=UBR) | Polyester 100% |  |
| Reformation | [Citron Dress $228](https://www.thereformation.com/products/citron-dress/1314484BJQ.html?dwvar_1314484BJQ_color=BJQ) | Viscose 66% / Polyester 34% |  |
| Reformation | [Cali Knit Dress $348](https://www.thereformation.com/products/cali-knit-dress/1320719REY.html?dwvar_1320719REY_color=REY) | Acetate 79% / Polyester 21% |  |
| Reformation | [Jeany Silk Dress $378](https://www.thereformation.com/products/jeany-silk-dress/1311710PNC.html?dwvar_1311710PNC_color=PNC) | Silk 100% |  |
| Reformation | [Elliana Dress $278](https://www.thereformation.com/products/elliana-dress/1320954BLK.html?dwvar_1320954BLK_color=BLK) | Acetate 71% / Polyester 29% |  |
| Reformation | [Magnus Dress $298](https://www.thereformation.com/products/magnus-dress/1312571MEK.html?dwvar_1312571MEK_color=MEK) | Viscose 100% |  |
| Reformation | [Dale Dress $148](https://www.thereformation.com/products/dale-dress/1317608PMW.html?dwvar_1317608PMW_color=PMW) | Viscose 100% |  |
| Reformation | [Bennett Knit Dress $248](https://www.thereformation.com/products/bennett-knit-dress/1319986BKQ.html?dwvar_1319986BKQ_color=BKQ) | Polyester 95% / Elastane 5% |  |
| Reformation | [Ofelia Silk Mini Dress $278](https://www.thereformation.com/products/ofelia-silk-mini-dress/1321245PRP.html?dwvar_1321245PRP_color=PRP) | Silk 100% |  |
| Reformation | [Rene Mesh Knit Dress $198](https://www.thereformation.com/products/rene-mesh-knit-dress/1317961TWR.html?dwvar_1317961TWR_color=TWR) | Polyester 96% / Elastane 4% |  |
| Reformation | [Mariam Dress $328](https://www.thereformation.com/products/mariam-dress/1320692ZMM.html?dwvar_1320692ZMM_color=ZMM) | Polyester 100% |  |
| Reformation | [Briony Dress $278](https://www.thereformation.com/products/briony-dress/1317086FOE.html?dwvar_1317086FOE_color=FOE) | Viscose 100% |  |
| Reformation | [Lilibeth Silk Dress $328](https://www.thereformation.com/products/lilibeth-silk-dress/1318768DOB.html?dwvar_1318768DOB_color=DOB) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Ofelia Silk Dress $348](https://www.thereformation.com/products/ofelia-silk-dress/1320564CSP.html?dwvar_1320564CSP_color=CSP) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Caila Silk Dress $378](https://www.thereformation.com/products/caila-silk-dress/1319559NVY.html?dwvar_1319559NVY_color=NVY) | Silk 100% |  |
| Reformation | [Cecilia Linen Dress $278](https://www.thereformation.com/products/cecilia-linen-dress/1319452DEK.html?dwvar_1319452DEK_color=DEK) | Linen 100% |  |
| Reformation | [Eloise Knit Dress $218](https://www.thereformation.com/products/eloise-knit-dress/1318699CUV.html?dwvar_1318699CUV_color=CUV) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Jillian Silk Dress $378](https://www.thereformation.com/products/jillian-silk-dress/1318344PZZ.html?dwvar_1318344PZZ_color=PZZ) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Woodson Dress $298](https://www.thereformation.com/products/woodson-dress/1312497BLK.html?dwvar_1312497BLK_color=BLK) | Viscose 100% |  |
| Reformation | [Opaline Silk Dress $248](https://www.thereformation.com/products/opaline-silk-dress/1320057SBA.html?dwvar_1320057SBA_color=SBA) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Hugo Knit Dress $198](https://www.thereformation.com/products/hugo-knit-dress/1319773OOL.html?dwvar_1319773OOL_color=OOL) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Odette Knit Dress $198](https://www.thereformation.com/products/odette-knit-dress/1321169JMB.html?dwvar_1321169JMB_color=JMB) | Polyester 95% / Elastane 5% |  |
| Reformation | [Birdie Linen Dress $298](https://www.thereformation.com/products/birdie-linen-dress/1320101OUD.html?dwvar_1320101OUD_color=OUD) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Jeany Silk Dress $378](https://www.thereformation.com/products/jeany-silk-dress/1311710NVY.html?dwvar_1311710NVY_color=NVY) | Silk 100% |  |
| Reformation | [Daniela Silk Dress $398](https://www.thereformation.com/products/daniela-silk-dress/1314260PZZ.html?dwvar_1314260PZZ_color=PZZ) | Silk 100% |  |
| Reformation | [Elara Pant $218](https://www.thereformation.com/products/elara-pant/1320293AKE.html?dwvar_1320293AKE_color=AKE) | Nylon 100% |  |
| Reformation | [Olina Cropped Pant $198](https://www.thereformation.com/products/olina-cropped-pant/1317892DPU.html?dwvar_1317892DPU_color=DPU) | Viscose 70% / Polyester 30% |  |
| Reformation | [Jill Cropped Knit Pant $128](https://www.thereformation.com/products/jill-cropped-knit-pant/1319465BLK.html?dwvar_1319465BLK_color=BLK) | Viscose 62% / Nylon 33% / Elastane 5% |  |
| Reformation | [Olina Cropped Pant $198](https://www.thereformation.com/products/olina-cropped-pant/1317892USE.html?dwvar_1317892USE_color=USE) | Viscose 66% / Polyester 34% |  |
| Reformation | [Cailen Velvet Dress $278](https://www.thereformation.com/products/cailen-velvet-dress/1321204BLK.html?dwvar_1321204BLK_color=BLK) | Viscose 65% / Nylon 35% |  |
| Reformation | [Olina Cropped Pant $218](https://www.thereformation.com/products/olina-cropped-pant/1317892BJH.html?dwvar_1317892BJH_color=BJH) | Viscose 66% / Polyester 34% |  |
| Reformation | [Olina Cropped Pant $198](https://www.thereformation.com/products/olina-cropped-pant/1317892NVY.html?dwvar_1317892NVY_color=NVY) | Viscose 68% / Polyester 32% |  |
| Reformation | [Elisa Barrel Pant $228](https://www.thereformation.com/products/elisa-barrel-pant/1321123MDN.html?dwvar_1321123MDN_color=MDN) | Cotton 97% / Elastane 3% |  |
| Reformation | [Olina Cropped Pant $198](https://www.thereformation.com/products/olina-cropped-pant/1317892CRM.html?dwvar_1317892CRM_color=CRM) | Polyester 100% |  |
| Reformation | [Aven Pant $198](https://www.thereformation.com/products/aven-pant/1319708WHT.html?dwvar_1319708WHT_color=WHT) | Viscose 100% |  |
| Reformation | [Aven Pant $198](https://www.thereformation.com/products/aven-pant/1319708BLK.html?dwvar_1319708BLK_color=BLK) | Viscose 100% |  |
| Reformation | [Ines Pant $248](https://www.thereformation.com/products/ines-pant/1321157BLK.html?dwvar_1321157BLK_color=BLK) | Acetate 71% / Polyester 29% |  |
| Reformation | [Ines Pant $248](https://www.thereformation.com/products/ines-pant/1321157BWJ.html?dwvar_1321157BWJ_color=BWJ) | Viscose 55% / Polyester 45% |  |
| Reformation | [Elara Pant $218](https://www.thereformation.com/products/elara-pant/1320293RSY.html?dwvar_1320293RSY_color=RSY) | Viscose 53% / Lyocell 25% / Linen 22% |  |
| Reformation | [Elara Pant $218](https://www.thereformation.com/products/elara-pant/1320293THD.html?dwvar_1320293THD_color=THD) | Cotton 100% |  |
| Reformation | [Elisa Barrel Pant $228](https://www.thereformation.com/products/elisa-barrel-pant/1321123OAJ.html?dwvar_1321123OAJ_color=OAJ) | Cotton 97% / Elastane 3% |  |
| Reformation | [Arlette Pant $218](https://www.thereformation.com/products/arlette-pant/1320190BLK.html?dwvar_1320190BLK_color=BLK) | Nylon 100% |  |
| Reformation | [Elara Pant $218](https://www.thereformation.com/products/elara-pant/1320293BLK.html?dwvar_1320293BLK_color=BLK) | Cotton 100% |  |
| Reformation | [Frances Low Rise Relaxed Pant $248](https://www.thereformation.com/products/frances-low-rise-relaxed-pant/1320739FRX.html?dwvar_1320739FRX_color=FRX) | Viscose 53% / Lyocell 25% / Linen 22% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Carolina Pant $248](https://www.thereformation.com/products/carolina-pant/1319208BLK.html?dwvar_1319208BLK_color=BLK) | Silk 100% |  |
| Reformation | [Darian Dress $278](https://www.thereformation.com/products/darian-dress/1321021OLN.html?dwvar_1321021OLN_color=OLN) | Nylon 100% |  |
| Reformation | [Blythe Silk Top - Black](https://www.thereformation.com/products/blythe-silk-top/1320738BLK.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Leven Knit Top - Chianti](https://www.thereformation.com/products/leven-knit-top/1320705CHN.html) | Polyester 100% |  |
| Reformation | [Veya Silk Top - Magnetic](https://www.thereformation.com/products/veya-silk-top/1319462MGN.html) | Silk 100% |  |
| Reformation | [Katherine Poplin Shirt - Lipstick](https://www.thereformation.com/products/katherine-poplin-shirt/1320596LPS.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [Soren Sheer Alpaca Sweater Top](https://www.thereformation.com/products/soren-sheer-alpaca-sweater-top/1318668PPS.html) | Alpaca 70% / Nylon 30% |  |
| Reformation | [Katherine Poplin Shirt - Bright White](https://www.thereformation.com/products/katherine-poplin-shirt/1320596BGW.html) | Cotton 97% / Elastane 3% |  |
| Gap | [100% Cotton Authentic Raglan Big T-Shirt](https://www.gap.com/browse/product.do?pid=1187079022) | Cotton 100% |  |
| Gap | [Knit Big T-Shirt](https://www.gap.com/browse/product.do?pid=1194849032) | Cotton 100% |  |
| Gap | [Supima® Cotton Relaxed T-Shirt](https://www.gap.com/browse/product.do?pid=500100252) | Cotton 100% |  |
| Gap | [Adult VintageSoft NAP Logo Hoodie](https://www.gap.com/browse/product.do?pid=898155112) | Cotton 77% / Polyester 23% |  |
| Athleta | [Move With Ease V-Neck Top](https://athleta.gap.com/browse/product.do?pid=1174491042) | Polyester 56% / Modal 37% / Elastane 7% |  |
| Athleta | [TrainKnit Tank](https://athleta.gap.com/browse/product.do?pid=1174482032) | Polyester 94% / Elastane 6% |  |
| Athleta | [Midday Mid Rise Midi Poplin Skirt](https://athleta.gap.com/browse/product.do?pid=686392002) | Polyester 100% |  |
| Athleta | [Seasoft V-Neck Sweatshirt](https://athleta.gap.com/browse/product.do?pid=1174523012) | Polyester 49% / Modal 43% / Elastane 8% |  |
| Athleta | [Salutation Stash Wide Leg](https://athleta.gap.com/browse/product.do?pid=1183445022) | Nylon 73% / Elastane 27% |  |
| Banana Republic | [Denim Shift Dress](https://bananarepublic.gap.com/browse/product.do?pid=743577022) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Hammered Satin Tie-Front Tank](https://bananarepublic.gap.com/browse/product.do?pid=1183818012) | Viscose 100% |  |
| Banana Republic | [Ruffle Trim Mini Dress](https://bananarepublic.gap.com/browse/product.do?pid=900032002) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Banana Republic | [Oversized Denim Utility Pocket Shirt](https://bananarepublic.gap.com/browse/product.do?pid=875347012) | Cotton 100% |  |
| Boden | [Annie Essential Crew Neck Top-White](https://us.boden.com/products/women-annie-essential-crew-neck-top-white-t2211wht) | Cotton 95% / Elastane 5% |  |
| Boden | [Velvet Ruffle Trim Henley Top-Black](https://us.boden.com/products/women-velvet-ruffle-trim-henley-top-black-t2264bla) | Cotton 59% / Modal 39% / Elastane 2% |  |
| Boden | [Lace Trim Top-Black](https://us.boden.com/products/women-lace-trim-top-black-t2197blk) | Lyocell 76% / Nylon 24% |  |
| Boden | [Lace Puff Sleeve Top-Warm Ivory](https://us.boden.com/products/women-lace-puff-sleeve-top-warm-ivory-t2203ivo) | Cotton 52% / Nylon 32% / Viscose 16% |  |
| Boden | [Thea Cord Shirt-French Navy, Ditsy Carnation](https://us.boden.com/products/women-thea-cord-shirt-french-navy-ditsy-carnation-t2194nav) | Cotton 100% |  |
| Boden | [Violet Cotton Top-Maroon and Olive Check](https://us.boden.com/products/women-violet-cotton-top-maroon-and-olive-check-t2192prp) | Cotton 100% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 16 · KV put 16 (오버레이 8 · 상세 8) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 699
