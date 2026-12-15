# 혼용률 보강 — 진짜 크롬 (2026-12-15 15:29Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 427개 · **채움 59개** (14%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 498 | 35 | **35** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 229 | 4 | **0** | 1 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 716 | 6 | **0** | 0 | 6 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **20** | 95 | 3 | 1 | 1 |
| The upside | firefox 새 창 · 차선 | 170 | 2 | **0** | 2 | 0 | 0 | 0 |
| Gap | firefox · 차선 | 464 | 4 | **0** | 4 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 582 | 4 | **4** | 0 | 0 | 0 | 0 |
| The white company | firefox | 84 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 104 | 8 | **0** | 0 | 0 | 8 | 0 |
| Addidas | playwright | 516 | 120 | **0** | 0 | 0 | 120 | 0 |
| FP Movement | playwright | 409 | 120 | **0** | 0 | 0 | 120 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 8일 · 차선) · Chico's(firefox 4일 · 차선) · Anthropologie(firefox 13일) · Fatface(firefox 2일) · Free People(firefox 3일) · Garnet hill(firefox 3일) · Loft(firefox 8일) · &Other Stories(firefox 5일) · H&M(firefox 13일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls 
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Up to 40% off select styles, including cashmere!* Shop Women Shop Men Shop Girls Shop Boys Get it there by 12/24! ·
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Massimo Dutti · Side view of a sand-colored loafer shoe. It features a flat  — https://www.massimodutti.com/us/soft-split-leather-loafers-l12454750
  > Soft split leather loafers · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT SPLIT LEATHER LOAFERS $220 Colour Sa
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select styles. Order by 12/16 to 
- Reformation · pullovers — https://www.thereformation.com/sweaters/pullover-sweaters
  > Pullover Sweaters / Sustainable Sweaters / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% off select 
- Reformation · knitted tops — https://www.thereformation.com/sweaters/sweater-tops
  > Sweater Tops / Sustainable Sweaters / Reformation / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s here. Shop 30% of

</details>

<details><summary>읽은 혼용률 59개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [WIDE STRAP POLYAMIDE T-SHIRT](https://www.zara.com/us/en/wide-strap-polyamide-t-shirt-p03905681.html?v1=621858259) | Nylon 94% / Elastane 6% |  |
| Zara | [RAGLAN T-SHIRT](https://www.zara.com/us/en/raglan-t-shirt-p04174709.html?v1=622010092) | Modal 95% / Elastane 5% |  |
| Zara | [LONG SLEEVE COTTON T-SHIRT](https://www.zara.com/us/en/long-sleeve-cotton-t-shirt-p04424802.html?v1=622597071) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=621858216) | Cotton 100% |  |
| Zara | [MINIMAL SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/minimal-short-sleeve-t-shirt-p02335637.html?v1=619020541) | Modal 48% / Cotton 47% / Elastane 5% |  |
| Zara | [RIBBED STRAPPY TOP](https://www.zara.com/us/en/ribbed-strappy-top-p04424300.html?v1=619004534) | Cotton 95% / Elastane 5% |  |
| Zara | [RIBBED SNAP T-SHIRT](https://www.zara.com/us/en/ribbed-snap-t-shirt-p03641849.html?v1=578264943) | Cotton 95% / Elastane 5% |  |
| Zara | [TURTLENECK T-SHIRT](https://www.zara.com/us/en/turtleneck-t-shirt-p02335646.html?v1=615161636) | Cotton 57% / Modal 38% / Elastane 5% |  |
| Zara | [ANIMAL PRINT T-SHIRT](https://www.zara.com/us/en/animal-print-t-shirt-p06050129.html?v1=588041043) | Cotton 95% / Elastane 5% |  |
| Zara | [SHORT SLEEVE CROP TOP](https://www.zara.com/us/en/short-sleeve-crop-top-p02335299.html?v1=555526599) | Cotton 95% / Elastane 5% |  |
| Zara | [SOFT ZIP-UP SWEATSHIRT](https://www.zara.com/us/en/soft-zip-up-sweatshirt-p04813837.html?v1=595042247) | Polyester 78% / Viscose 22% |  |
| Zara | [LINEN BLEND T-SHIRT](https://www.zara.com/us/en/linen-blend-t-shirt-p04174112.html?v1=548990061) | Cotton 50% / Linen 50% |  |
| Zara | [ZIP-UP SWEATSHIRT JACKET](https://www.zara.com/us/en/zip-up-sweatshirt-jacket-p04174816.html?v1=548237580) | Cotton 85% / Elastane 2% / Polyester 13% |  |
| Zara | [UNIVERSITY OF CAMBRIDGE © WASHED EFFECT SWEATSHIRT](https://www.zara.com/us/en/university-of-cambridge---washed-effect-sweatshirt-p01165180.html?v1=584645967) | Cotton 87% / Polyester 13% |  |
| Zara | [CHECKED SHOULDER-BUTTON BLOUSE](https://www.zara.com/us/en/checked-blouse-with-shoulder-buttons-p03564187.html?v1=589809071) | Viscose 85% / Nylon 15% |  |
| Zara | [HARVARD UNIVERSITY RIBBED SWEATSHIRT](https://www.zara.com/us/en/harvard-university-ribbed-sweatshirt-p06050127.html?v1=587323139) | Cotton 74% / Polyester 26% |  |
| Zara | [METALLIC YARN CHECKED SHIRT](https://www.zara.com/us/en/metallic-yarn-checked-shirt-p09065687.html?v1=593916463) | Viscose 99% / Polyester 1% |  |
| Zara | [STRIPED KNOT BLOUSE](https://www.zara.com/us/en/striped-knot-blouse-p01165187.html?v1=590649459) | Viscose 85% / Nylon 15% |  |
| Zara | [ZW COLLECTION SATIN LACE CUT-OUT DRESS](https://www.zara.com/us/en/zw-collection-satin-lace-cut-out-dress-p05919041.html?v1=622506454) | Polyester 100% |  |
| Zara | [SHORT LACE HEM DRESS](https://www.zara.com/us/en/short-lace-hem-dress-p01165193.html?v1=596601623) | Polyester 71% / Viscose 22% / Elastane 7% |  |
| Zara | [HIGH NECK STRIPED POCKET DRESS](https://www.zara.com/us/en/high-neck-striped-pocket-dress-p07866888.html?v1=602868769) | Polyester 93% / Elastane 5% / Viscose 2% |  |
| Zara | [ZIP-UP SHORT JUMPSUIT](https://www.zara.com/us/en/zip-up-short-jumpsuit-p03152211.html?v1=590129747) | Polyester 64% / Viscose 34% / Elastane 2% |  |
| Zara | [VELVET HALTER DRESS](https://www.zara.com/us/en/velvet-halter-dress-p09084561.html?v1=599939545) | Polyester 93% / Elastane 7% |  |
| Zara | [SEAMLESS JACQUARD THERMAL LEGGINGS SKI COLLECTION](https://www.zara.com/us/en/jacquard-seamless-thermal-leggings-ski-collection-p04388023.html?v1=605238678) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [ELASTICATED ANKLE PANTS](https://www.zara.com/us/en/elastic-ankle-pants-p01255598.html?v1=618910053) | Polyester 63% / Viscose 34% / Elastane 3% |  |
| Zara | [ZW COLLECTION PINSTRIPE PLEATED PANTS](https://www.zara.com/us/en/zw-collection-pinstripe-pleated-pants-p04344249.html?v1=559699693) | Polyester 70% / Viscose 30% |  |
| Zara | [ZW COLLECTION BELTED PLEATED PANTS](https://www.zara.com/us/en/zw-collection-belted-pleated-trousers-p01998130.html?v1=554768933) | Cotton 50% / Polyester 50% |  |
| Zara | [ZW COLLECTION SATIN PANTS](https://www.zara.com/us/en/zw-collection-satin-finish-pants-p05344272.html?v1=622506452) | Acetate 100% |  |
| Zara | [POCKET PANTS](https://www.zara.com/us/en/pocket-pants-p05584633.html?v1=551145233) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [CONTRAST STITCH CAPRI PANTS](https://www.zara.com/us/en/contrast-stitch-capri-pants-p05584653.html?v1=561605043) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [LOW-RISE CARGO PANTS](https://www.zara.com/us/en/low-rise-cargo-pants-p02362215.html?v1=596601636) | Cotton 100% |  |
| Zara | [FRONT PLEAT PANTS ZW COLLECTION](https://www.zara.com/us/en/front-pleat-pants-zw-collection-p05247246.html?v1=562441787) | Polyester 75% / Viscose 19% / Elastane 6% |  |
| Zara | [ZW COLLECTION PLEATED PANTS](https://www.zara.com/us/en/zw-collection-pleated-pants-p04043267.html?v1=571541716) | Polyester 49% / Viscose 48% / Elastane 3% |  |
| Zara | [TURN-UP WAIST DRAWSTRING PANTS](https://www.zara.com/us/en/drawstring-fold-over-waist-pants-p03253836.html?v1=577022951) | Cotton 80% / Polyester 16% / Viscose 4% |  |
| Zara | [COMBINED CARGO JOGGER PANTS](https://www.zara.com/us/en/combination-cargo-jogger-pants-p00085825.html?v1=582694223) | Cotton 100% |  |
| Reformation | [Joan Knit Bodysuit - Black](https://www.thereformation.com/products/joan-knit-bodysuit/1320996BLK.html) | Polyester 95% / Elastane 5% |  |
| Reformation | [Eveline Top - White](https://www.thereformation.com/products/eveline-top/1319766WHT.html) | Cotton 50% / Viscose 50% |  |
| Reformation | [Soren Sheer Alpaca Sweater Top](https://www.thereformation.com/products/soren-sheer-alpaca-sweater-top/1318668THU.html) | Alpaca 70% / Nylon 30% |  |
| Reformation | [Comelle Dress - Lipstick](https://www.thereformation.com/products/comelle-dress/1321360LPS.html) | Viscose 100% |  |
| Reformation | [Emmie Knit Dress - Pavement](https://www.thereformation.com/products/emmie-knit-dress/1321122PVT.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Isabella Knit Dress - Black](https://www.thereformation.com/products/isabella-knit-dress/1319307BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Carrie Set - Cherry Blossom](https://www.thereformation.com/products/carrie-set/1321019HRY.html) | Polyester 100% |  |
| Reformation | [Marissa Knit Dress - Black](https://www.thereformation.com/products/marissa-knit-dress/1320935BLK.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Anna Pant - Charcoal](https://www.thereformation.com/products/anna-pant/1321731CHC.html) | Polyester 100% |  |
| Reformation | [Olina Cropped Pant - Black](https://www.thereformation.com/products/olina-cropped-pant/1317892BLK.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Veda Cary Wide Leg Leather Pant - Black](https://www.thereformation.com/products/veda-cary-wide-leg-leather-pant/1313689BLK.html) | Leather 100% |  |
| Reformation | [Kara Knit Pant - Black](https://www.thereformation.com/products/kara-knit-pant/1321023BLK.html) | Viscose 68% / Nylon 27% / Elastane 5% |  |
| Reformation | [Gere Trouser - Navy](https://www.thereformation.com/products/gere-trouser/1320767NVY.html) | Polyester 62% / Viscose 24% / Wool 10% / Elastane 4% |  |
| Reformation | [Gale Linen Mid Rise Short Pant - Black](https://www.thereformation.com/products/gale-linen-mid-rise-short-pant/1320000BLK.html) | Linen 100% |  |
| Reformation | [Gale Mid Rise Pant - Black](https://www.thereformation.com/products/gale-mid-rise-pant/1316922BLK.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Olina Linen Pant - Oatmeal](https://www.thereformation.com/products/olina-linen-pant/1308705OAT.html) | Linen 100% |  |
| Reformation | [Vida Low Rise Pant - Nutmeg Stripe](https://www.thereformation.com/products/vida-low-rise-pant/1314838NMR.html) | Polyester 69% / Viscose 29% / Elastane 2% |  |
| Reformation | [Vida Low Rise Pant - Midnight](https://www.thereformation.com/products/vida-low-rise-pant/1314838MDN.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Oliver Low Rise Velvet Pant - Black](https://www.thereformation.com/products/oliver-low-rise-velvet-pant/1320948BLK.html) | Polyester 100% |  |
| Reformation | [Elara Pant - Bright White](https://www.thereformation.com/products/elara-pant/1320293BGW.html) | Cotton 100% |  |
| Banana Republic | [Airy Cotton Long-Sleeve Mock-Neck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1180108022) | Cotton 100% |  |
| Banana Republic | [Refined Scoop-Neck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=579807012) | Cotton 91% / Elastane 9% |  |
| Banana Republic | [Vintage Cotton Funnel-Neck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1183323002) | Cotton 100% |  |
| Banana Republic | [Luxe Wool-Blend Turtleneck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1180980052) | Viscose 66% / Wool 29% / Elastane 5% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 12 · KV put 12 (오버레이 6 · 상세 6) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 428
