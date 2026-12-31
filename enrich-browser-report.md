# 혼용률 보강 — 진짜 크롬 (2026-12-31 01:51Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 413개 · **채움 179개** (43%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 664 | 120 | **120** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 205 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 734 | 4 | **0** | 0 | 4 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **40** | 77 | 1 | 2 | 0 |
| The upside | firefox 새 창 · 차선 | 315 | 5 | **1** | 3 | 1 | 0 | 0 |
| Gap | firefox · 차선 | 464 | 7 | **6** | 1 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 577 | 12 | **12** | 0 | 0 | 0 | 0 |
| The white company | firefox | 85 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 102 | 9 | **0** | 3 | 1 | 5 | 0 |
| Coldwatercreek | firefox | 201 | 3 | **0** | 3 | 0 | 0 | 0 |
| Addidas | playwright | 516 | 120 | **0** | 0 | 0 | 120 | 0 |
| Poetry | firefox | 308 | 6 | **0** | 6 | 0 | 0 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 11일 · 차선) · Chico's(firefox 3일 · 차선) · Anthropologie(firefox 14일) · Fatface(firefox 10일) · Free People(firefox 1일) · Joules(firefox 9일) · Loft(firefox 7일) · &Other Stories(firefox 11일) · H&M(firefox 14일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop girls Shop boys Party Dressing ALL 
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 -35% $220 Colour Brown ADD TO
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER LACE-UP SHOES $240 -35% $150 Colour Wh
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 -50% $120 Colour Black ADD 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hi
- The upside · “CCT_PLP_2026 — https://www.theupside.com/the-cambodian-childrens-trust/
  > The Cambodian Children's Trust Please note: This website includes an accessibility system. Press Control-F11 to adjust the website to people with visual disabil
- The white company · Plush Cord Wide-Leg Trousers — https://www.thewhitecompany.com/uk/Plush-Cord-Wide-Leg-Trousers/p/A20912
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,
- The white company · Brushed Cord Wide Leg Trousers — https://www.thewhitecompany.com/uk/Brushed-Cord-Wide-Leg-Trousers/p/A20088
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,
- The white company · Ultimate Leggings — https://www.thewhitecompany.com/uk/Ultimate-Leggings/p/LLCNG
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,

</details>

<details><summary>읽은 혼용률 179개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [SATIN HALTER TOP](https://www.zara.com/us/en/satin-halter-top-p07092625.html?v1=619021810) | Polyester 97% / Elastane 3% |  |
| Zara | [FITTED WAIST KNIT TOP](https://www.zara.com/us/en/fitted-waist-knit-top-p03921069.html?v1=619019780) | Viscose 61% / Polyester 39% |  |
| Zara | [RUCHED KNIT TOP](https://www.zara.com/us/en/ruched-knit-top-p02142108.html?v1=626562090) | Nylon 53% / Viscose 47% |  |
| Zara | [DOUBLE DRAPED TOP](https://www.zara.com/us/en/double-draped-top-p05644839.html?v1=620977816) | Polyester 62% / Cotton 38% ‖ Cotton 100% | ⚠ 두 줄 |
| Zara | [LONG SLEEVE BODYSUIT](https://www.zara.com/us/en/long-sleeve-polyamide-bodysuit-p01026800.html?v1=616715148) | Nylon 93% / Elastane 7% |  |
| Zara | [POLIAMIDE BLEND BUSTIER TOP](https://www.zara.com/us/en/poliamide-blend-bustier-top-p01355457.html?v1=619023901) | Nylon 60% / Elastane 40% ‖ Nylon 88% / Elastane 12% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION LACE CAMISOLE TOP](https://www.zara.com/us/en/zw-collection-lace-camisole-top-p01758204.html?v1=623449612) | Polyester 100% |  |
| Zara | [SOFT LACE TOP](https://www.zara.com/us/en/soft-lace-top-p01165817.html?v1=607225004) | Polyester 65% / Viscose 35% |  |
| Zara | [HIGH NECK TOP](https://www.zara.com/us/en/plaid-high-neck-top-p07769210.html?v1=620977782) | Polyester 62% / Viscose 34% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [DRAPED KNIT TOP](https://www.zara.com/us/en/draped-knit-top-p03921120.html?v1=605316579) | Acrylic 36% / Polyester 32% / Nylon 25% / Silk 5% / Wool 2% |  |
| Zara | [SOFT-TOUCH KNIT TOP](https://www.zara.com/us/en/soft-touch-knit-top-p05755130.html?v1=619019951) | Polyester 30% / Acrylic 25% / Nylon 22% / Modal 19% / Wool 4% |  |
| Zara | [GOLD APPLIQUÉ KNIT TOP](https://www.zara.com/us/en/gold-applique-knit-top-p05536006.html?v1=605310920) | Nylon 42% / Polyester 29% / Acrylic 15% / Wool 12% / Elastane 2% |  |
| Zara | [BEADED FEATHER TOP](https://www.zara.com/us/en/beaded-feather-top-p02583990.html?v1=621369261) | Polyester 100% |  |
| Zara | [PEPLUM TOP](https://www.zara.com/us/en/peplum-top-p04764027.html?v1=622699673) | Polyester 92% / Elastane 8% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [ASYMMETRIC LACE TOP](https://www.zara.com/us/en/asymmetric-lace-top-p01165766.html?v1=619333713) | Polyester 63% / Viscose 34% / Elastane 3% |  |
| Zara | [FAUX LEATHER AND LACE TOP](https://www.zara.com/us/en/faux-leather-and-lace-top-p02006752.html?v1=608056496) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% |  |
| Zara | [FAUX LEATHER ZIP-UP TOP](https://www.zara.com/us/en/faux-leather-zip-up-top-p02034752.html?v1=607225066) | Viscose 72% / Metallic 4% / Polyester 14% / Cotton 10% |  |
| Zara | [CONTRAST LACE SATIN TOP](https://www.zara.com/us/en/satin-top-with-contrasting-lace-p02056748.html?v1=612598456) | Polyester 97% / Elastane 3% |  |
| Zara | [Polyamide Spaghetti Strap Top](https://www.zara.com/us/en/polyamide-spaghetti-strap-top-p01058451.html?v1=605300540) | Nylon 60% / Elastane 40% |  |
| Zara | [LYOCELL MOCK NECK TOP](https://www.zara.com/us/en/lyocell-mock-neck-top-p00858731.html?v1=611954040) | Lyocell 67% / Cotton 32% / Elastane 1% |  |
| Zara | [SHORT SLEEVE KNIT WRAP TOP](https://www.zara.com/us/en/short-sleeve-knit-wrap-top-p02142228.html?v1=605269649) | Nylon 44% / Acrylic 44% / Viscose 9% / Elastane 3% |  |
| Zara | [RIBBED TANK TOP](https://www.zara.com/us/en/ribbed-tank-top-p03253301.html?v1=619019151) | Cotton 95% / Elastane 5% |  |
| Zara | [DOUBLE LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/double-long-sleeve-t-shirt-p01044648.html?v1=607258295) | Polyester 48% / Modal 48% / Elastane 4% |  |
| Zara | [SATIN HALTER TOP](https://www.zara.com/us/en/satin-halter-top-p08020343.html?v1=619016895) | Polyester 97% / Elastane 3% |  |
| Zara | [SHORT SLEEVE INTERLOCK T-SHIRT](https://www.zara.com/us/en/short-sleeve-interlock-t-shirt-p04174378.html?v1=619023052) | Cotton 100% |  |
| Zara | [RIBBED STRAPPY TOP](https://www.zara.com/us/en/ribbed-strappy-top-p04424300.html?v1=619004528) | Cotton 95% / Elastane 5% |  |
| Zara | [THIN STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/thin-strap-polyamide-tank-top-p03905682.html?v1=624596307) | Nylon 94% / Elastane 6% |  |
| Zara | [CROPPED SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/cropped-short-sleeve-t-shirt-p03641305.html?v1=605300650) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424807.html?v1=605310760) | Cotton 100% |  |
| Zara | [FITTED SUPIMA® T-SHIRT](https://www.zara.com/us/en/supima--fitted-t-shirt-p03431641.html?v1=608052900) | Cotton 100% |  |
| Zara | [CROPPED LACE T-SHIRT](https://www.zara.com/us/en/cropped-lace-t-shirt-p05063821.html?v1=605300660) | Cotton 93% / Elastane 7% |  |
| Zara | [RC DEPORTIVO 120 CONTRAST TRIM T-SHIRT](https://www.zara.com/us/en/rc-deportivo-120-contrast-trim-t-shirt-p00085162.html?v1=605321393) | Cotton 97% / Elastane 3% |  |
| Zara | [RC DEPORTIVO 120 TEXT T-SHIRT](https://www.zara.com/us/en/rc-deportivo-120-text-t-shirt-p00085161.html?v1=605321380) | Cotton 100% |  |
| Zara | [RC DEPORTIVO 120 STRIPED T-SHIRT](https://www.zara.com/us/en/rc-deportivo-120-striped-t-shirt-p01165260.html?v1=605321455) | Cotton 100% |  |
| Zara | [RC DEPORTIVO 120 TEXT T-SHIRT](https://www.zara.com/us/en/rc-deportivo-120-text-t-shirt-p00085160.html?v1=605321268) | Cotton 100% |  |
| Zara | [COTTON WIDE-SLEEVE T-SHIRT](https://www.zara.com/us/en/cotton-wide-sleeve-t-shirt-p04424631.html?v1=620348442) | Cotton 100% |  |
| Zara | [LONG SLEEVE COTTON T-SHIRT](https://www.zara.com/us/en/cotton-long-sleeve-t-shirt-p04424802.html?v1=605238426) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=624875509) | Cotton 100% |  |
| Zara | [STRAPPY POLYAMIDE TANK TOP](https://www.zara.com/us/en/strappy-polyamide-tank-top-p03905532.html?v1=619023547) | Nylon 94% / Elastane 6% |  |
| Zara | [ROUNDED HEM HALTER TOP](https://www.zara.com/us/en/rounded-hem-halter-top-p04424332.html?v1=611976391) | Cotton 95% / Elastane 5% |  |
| Zara | [TURTLENECK T-SHIRT](https://www.zara.com/us/en/turtleneck-t-shirt-p02335646.html?v1=605300571) | Cotton 57% / Modal 38% / Elastane 5% |  |
| Zara | [BASIC HOODIE](https://www.zara.com/us/en/basic-hoodie-p03199634.html?v1=619022203) | Cotton 65% / Polyester 35% |  |
| Zara | [TOPSTITCHED OVERSIZED SWEATSHIRT ZARA / KOLOR](https://www.zara.com/us/en/topstitched-oversized-sweatshirt-zara---kolor-p05968006.html?v1=605305536) | Cotton 100% |  |
| Zara | [SHIRT WITH DARTS AND TURN-UP CUFFS](https://www.zara.com/us/en/poplin-shirt-with-darts-and-back-button-p01971051.html?v1=626562055) | Cotton 100% |  |
| Zara | [HOODIE BOMBER JACKET](https://www.zara.com/us/en/hoodie-bomber-jacket-p08372241.html?v1=619022185) | Polyester 97% / Elastane 3% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN SHIRT WITH JEWEL BUTTONS](https://www.zara.com/us/en/satin-shirt-with-jewel-buttons-p02022581.html?v1=607162990) | Polyester 100% |  |
| Zara | [STRIPED DOUBLE-BREASTED SHIRT](https://www.zara.com/us/en/striped-wrap-shirt-p09060565.html?v1=607249846) | Cotton 82% / Nylon 18% |  |
| Zara | [BASIC OXFORD SHIRT](https://www.zara.com/us/en/basic-oxford-shirt-p08741239.html?v1=619004475) | Cotton 56% / Polyester 44% |  |
| Zara | [SATIN DRAPED SHIRT](https://www.zara.com/us/en/draped-satin-shirt-p02021335.html?v1=605237603) | Polyester 100% |  |
| Zara | [RC DEPORTIVO 120 CHECKED SHIRT](https://www.zara.com/us/en/rc-deportivo-120-plaid-shirt-p03564053.html?v1=605246091) | Cotton 100% |  |
| Zara | [DRAPED SATIN SHIRT](https://www.zara.com/us/en/draped-satin-shirt-p01165192.html?v1=605301363) | Polyester 100% |  |
| Zara | [SATIN CROPPED SHIRT](https://www.zara.com/us/en/cropped-satin-shirt-p05063868.html?v1=619004501) | Polyester 100% |  |
| Zara | [DOUBLE-BREASTED LAPEL SHIRT](https://www.zara.com/us/en/double-breasted-shirt-with-lapel-collar-p02298173.html?v1=616670960) | Modal 86% / Polyester 14% |  |
| Zara | [PAISLEY PRINT BLOUSE](https://www.zara.com/us/en/paisley-print-blouse-p02008104.html?v1=617321017) | Polyester 100% |  |
| Zara | [COMBINED POPLIN SHIRT ZARA / KOLOR](https://www.zara.com/us/en/combined-poplin-shirt-zara---kolor-p04550163.html?v1=605286624) | Cotton 36% / Lyocell 36% / Polyester 28% |  |
| Zara | [CHECK RUFFLE BLOUSE](https://www.zara.com/us/en/checked-ruffle-blouse-p09505172.html?v1=615853226) | Viscose 38% / Cotton 31% / Polyester 31% |  |
| Zara | [ZW COLLECTION FLOWY RUFFLE SHIRT](https://www.zara.com/us/en/zw-collection-flowy-ruffle-shirt-p01385375.html?v1=619016848) | Polyester 100% |  |
| Zara | [POPLIN PAJAMA SHIRT ZARA / KOLOR](https://www.zara.com/us/en/poplin-pajama-shirt-zara---kolor-p04551156.html?v1=605305587) | Cotton 100% |  |
| Zara | [POPLIN HIGH-NECK BUTTON SHIRT ZARA / KOLOR](https://www.zara.com/us/en/poplin-high-neck-button-shirt-zara---kolor-p04552156.html?v1=605305623) | Cotton 100% |  |
| Zara | [COMBINED PLEATED SHIRT ZARA / KOLOR](https://www.zara.com/us/en/combined-pleated-shirt-zara---kolor-p00455163.html?v1=605278627) | Cotton 36% / Lyocell 36% / Polyester 28% |  |
| Zara | [FAUX LEATHER MINI DRESS](https://www.zara.com/us/en/faux-leather-mini-dress-p04764201.html?v1=609450166) | Polyester 100% |  |
| Zara | [SATIN SLIP DRESS](https://www.zara.com/us/en/satin-slip-dress-p02298051.html?v1=618693229) | Polyester 96% / Elastane 4% |  |
| Zara | [VOLUMINOUS SEAM MINI DRESS](https://www.zara.com/us/en/voluminous-seam-mini-dress-p07874444.html?v1=622699666) | Polyester 90% / Elastane 10% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [100% WOOL CUTOUT MIDI DRESS ZARA / KOLOR](https://www.zara.com/us/en/100-wool-cutout-midi-dress-zara---kolor-p00255157.html?v1=605300941) | Wool 100% |  |
| Zara | [SATIN MINI DRESS](https://www.zara.com/us/en/satin-mini-dress-p00387808.html?v1=614742015) | Polyester 100% |  |
| Zara | [PRINTED WIDE-LEG DRAWSTRING PANTS](https://www.zara.com/us/en/printed-drawstring-wide-leg-pants-p06688312.html?v1=609450315) | Cotton 100% |  |
| Zara | [ZW COLLECTION PINSTRIPE PLEATED WAISTBAND PANTS](https://www.zara.com/us/en/zw-collection-waistband-pleat-pants-p02015312.html?v1=621369331) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [ELASTIC WAIST WIDE LEG PANTS](https://www.zara.com/us/en/elastic-waist-wide-leg-pants-p08372242.html?v1=608044485) | Polyester 97% / Elastane 3% |  |
| Zara | [BASIC FLEECE PANTS](https://www.zara.com/us/en/basic-fleece-pants-p03199635.html?v1=619024331) | Cotton 52% / Polyester 48% |  |
| Zara | [PLEATED PANTS WITH FLAPS](https://www.zara.com/us/en/pleated-pants-with-flaps-p04391525.html?v1=619022403) | Polyester 67% / Viscose 29% / Elastane 4% |  |
| Zara | [CUFFED HEM BELTED PANTS](https://www.zara.com/us/en/cuffed-hem-belted-pants-p01478534.html?v1=619018298) | Cotton 55% / Polyester 42% / Elastane 3% |  |
| Zara | [WATER-RESISTANT WINDPROOF RECCO® TECHNOLOGY SKI COLLECTION PANTS](https://www.zara.com/us/en/water-resistant-windproof-recco--technology-ski-collection-pants-p08073035.html?v1=605279233) | Nylon 75% / Elastane 25% ‖ Polyester 93% / Elastane 7% | ⚠ 두 줄 |
| Zara | [WIDE-LEG CORDUROY PANTS](https://www.zara.com/us/en/wide-leg-corduroy-pants-p07484115.html?v1=624961027) | Cotton 100% |  |
| Zara | [PLEATED FLARE PANTS ZARA / KOLOR](https://www.zara.com/us/en/pleated-flare-pants-zara---kolor-p00155156.html?v1=605300789) | Polyester 63% / Viscose 25% / Wool 10% / Elastane 2% |  |
| Zara | [PLEATED CARGO PANTS ZARA / KOLOR](https://www.zara.com/us/en/pleated-cargo-pants-zara---kolor-p01550156.html?v1=605300814) | Cotton 100% |  |
| Zara | [LOW-RISE STRAIGHT LEG PANTS](https://www.zara.com/us/en/checked-low-rise-straight-leg-pants-p03067449.html?v1=620977860) | Polyester 62% / Viscose 32% / Elastane 6% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [FAUX LEATHER CULOTTE PANTS](https://www.zara.com/us/en/faux-leather-culotte-pants-p02511728.html?v1=618968436) | Viscose 95% / Metallic 5% |  |
| Zara | [SATIN PALAZZO PANTS](https://www.zara.com/us/en/satin-palazzo-pants-p08338934.html?v1=619016806) | Polyester 100% |  |
| Zara | [WOOL BLEND FLARE PANTS SKI COLLECTION](https://www.zara.com/us/en/wool-blend-flare-pants-ski-collection-p05755027.html?v1=605259933) | Wool 85% / Yak 15% |  |
| Zara | [SKI COLLECTION WOOL BLEND WIDE-LEG PANTS](https://www.zara.com/us/en/ski-collection-wool-blend-wide-leg-pants-p04070023.html?v1=605237532) | Wool 72% / Polyester 24% |  |
| Zara | [ZW COLLECTION 100% LEATHER WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-100-leather-wide-leg-pants-p05479254.html?v1=608110594) | Leather 100% |  |
| Zara | [THERMOLITE® CORE SEAMLESS THERMAL LEGGINGS SKI COLLECTION](https://www.zara.com/us/en/thermolite--core-seamless-thermal-leggings-ski-collection-p04388100.html?v1=605316251) | Nylon 60% / Polyester 30% / Elastane 10% |  |
| Zara | [DRAPED KNIT TOP](https://www.zara.com/us/en/draped-knit-top-p03921120.html?v1=618935450) | Acrylic 36% / Polyester 32% / Nylon 25% / Silk 5% / Wool 2% |  |
| Zara | [RUCHED KNIT TOP](https://www.zara.com/us/en/ruched-knit-top-p02142108.html?v1=618922491) | Nylon 53% / Viscose 47% |  |
| Zara | [BOAT NECK T-SHIRT](https://www.zara.com/us/en/boat-neck-t-shirt-p04424640.html?v1=624875517) | Cotton 100% |  |
| Zara | [SUPIMA® FITTED T-SHIRT](https://www.zara.com/us/en/supima--fitted-t-shirt-p03431641.html?v1=616513959) | Cotton 100% |  |
| Zara | [COTTON WIDE-SLEEVE T-SHIRT](https://www.zara.com/us/en/cotton-wide-sleeve-t-shirt-p04424631.html?v1=619021410) | Cotton 100% |  |
| Zara | [Crew Neck T-Shirt](https://www.zara.com/us/en/crew-neck-t-shirt-p00858720.html?v1=622699221) | Cotton 100% |  |
| Zara | [FITTED WAIST KNIT TOP](https://www.zara.com/us/en/fitted-waist-knit-top-p03921069.html?v1=605246146) | Viscose 61% / Polyester 39% |  |
| Zara | [SHORT SLEEVE CROPPED T-SHIRT](https://www.zara.com/us/en/cropped-short-sleeve-t-shirt-p03641305.html?v1=619022289) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [SATIN HALTER TOP](https://www.zara.com/us/en/satin-halter-top-p07092625.html?v1=619021313) | Polyester 100% |  |
| Zara | [RC DEPORTIVO 120 HOODIE](https://www.zara.com/us/en/rc-deportivo-120-hoodie-sweatshirt-p06145263.html?v1=605254870) | Cotton 85% / Viscose 2% / Polyester 13% ‖ Cotton 85% / Polyester 13% / Viscose 2% | ⚠ 두 줄 |
| Zara | [POPLIN STAND COLLAR SHIRT](https://www.zara.com/us/en/high-neck-poplin-shirt-p09060534.html?v1=619022715) | Cotton 74% / Polyester 23% / Elastane 3% |  |
| Zara | [POLO COLLAR KNIT MIDI DRESS ZARA / KOLOR](https://www.zara.com/us/en/polo-collar-knit-midi-dress-zara---kolor-p02142019.html?v1=622044710) | Acrylic 41% / Polyester 28% / Nylon 26% / Wool 5% |  |
| Zara | [COTTON LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/cotton-long-sleeve-t-shirt-p04424802.html?v1=619019823) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [LYOCELL MOCK NECK TOP](https://www.zara.com/us/en/lyocell-mock-neck-top-p00858731.html?v1=624596343) | Lyocell 67% / Cotton 32% / Elastane 1% |  |
| Zara | [RC DEPORTIVO 120 STRIPED TEXT T-SHIRT](https://www.zara.com/us/en/rc-deportivo-120-text-striped-t-shirt-p01165261.html?v1=605321464) | Cotton 100% |  |
| Zara | [CONTRAST CUFF SHIRT](https://www.zara.com/us/en/contrast-cuff-shirt-p03564056.html?v1=624961031) | Cotton 100% |  |
| Zara | [CONTRAST CUFF SHIRT](https://www.zara.com/us/en/contrast-cuff-shirt-p02028310.html?v1=624961029) | Cotton 100% |  |
| Zara | [ZW COLLECTION PINSTRIPE PLEATED WAISTBAND PANTS](https://www.zara.com/us/en/zw-collection-waistband-pleated-pants-p02015312.html?v1=621369331) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [CUFFED HEM BELTED PANTS](https://www.zara.com/us/en/cuffed-hem-belted-pants-p01478534.html?v1=624971962) | Cotton 55% / Polyester 42% / Elastane 3% |  |
| Zara | [FLEECE FLARE PANTS](https://www.zara.com/us/en/fleece-flare-pants-p04174817.html?v1=623122585) | Cotton 85% / Elastane 2% / Polyester 13% |  |
| Zara | [ASYMMETRIC LACE TOP](https://www.zara.com/us/en/asymmetric-lace-top-p01165766.html?v1=619333715) | Polyester 63% / Viscose 34% / Elastane 3% |  |
| Zara | [LONG SLEEVE BODYSUIT](https://www.zara.com/us/en/long-sleeve-polyamide-bodysuit-p01026800.html?v1=616715149) | Nylon 93% / Elastane 7% |  |
| Zara | [DOUBLE DRAPED TOP](https://www.zara.com/us/en/double-draped-top-p05644839.html?v1=619016665) | Polyester 52% / Cotton 48% ‖ Cotton 100% | ⚠ 두 줄 |
| Zara | [PLEATED WIDE-LEG PANTS](https://www.zara.com/us/en/pleated-wide-leg-pants-p02011636.html?v1=605237315) | Polyester 74% / Viscose 20% / Elastane 6% |  |
| Zara | [WIDE SLEEVE STRIPED T-SHIRT](https://www.zara.com/us/en/wide-sleeve-striped-t-shirt-p04424629.html?v1=548172239) | Cotton 100% |  |
| Zara | [COTTON RIB T-SHIRT](https://www.zara.com/us/en/rib-cotton-t-shirt-p00858700.html?v1=551417456) | Cotton 98% / Elastane 2% |  |
| Zara | [TEXTURED CORSET TOP](https://www.zara.com/us/en/textured-corset-top-p05039818.html?v1=554730261) | Polyester 98% / Elastane 2% |  |
| Zara | [RIB KNIT MOCK NECK T-SHIRT](https://www.zara.com/us/en/ribbed-mock-neck-t-shirt-p04174663.html?v1=598725465) | Cotton 48% / Modal 48% / Elastane 4% |  |
| Zara | [WIDE STRAP POLYAMIDE TANK TOP](https://www.zara.com/us/en/wide-strap-polyamide-t-shirt-p03905681.html?v1=619023307) | Nylon 94% / Elastane 6% |  |
| Zara | [RIBBED BUTTON-UP T-SHIRT](https://www.zara.com/us/en/buttoned-ribbed-t-shirt-p03253802.html?v1=547392332) | Cotton 48% / Modal 48% / Elastane 4% |  |
| Zara | [ASYMMETRICAL SLIT T-SHIRT](https://www.zara.com/us/en/asymmetric-slit-t-shirt-p05644804.html?v1=561233428) | Cotton 94% / Elastane 6% |  |
| Zara | [V-NECK T-SHIRT](https://www.zara.com/us/en/v-neck-t-shirt-p02335239.html?v1=551780159) | Cotton 100% |  |
| Zara | [METALLIC SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/metallic-short-sleeve-t-shirt-p00264150.html?v1=545422263) | Cotton 100% |  |
| Zara | [STRIPED SHORT SLEEVE T-SHIRT](https://www.zara.com/us/en/striped-short-sleeve-t-shirt-p04424116.html?v1=547483352) | Cotton 80% / Linen 20% |  |
| Zara | [SUPIMA® CAPE T-SHIRT](https://www.zara.com/us/en/supima--cape-t-shirt-p03431637.html?v1=555480612) | Cotton 100% |  |
| Zara | [HIGH-NECK MIXED T-SHIRT](https://www.zara.com/us/en/mock-neck-combined-t-shirt-p05644800.html?v1=549528304) | Polyester 55% / Cotton 45% ‖ Cotton 100% | ⚠ 두 줄 |
| Zara | [FLUID TEXT T-SHIRT](https://www.zara.com/us/en/fluid-text-t-shirt-p00264141.html?v1=557451555) | Cotton 50% / Modal 50% |  |
| Zara | [FITTED BOAT NECK T-SHIRT](https://www.zara.com/us/en/fitted-boat-neck-t-shirt-p01044637.html?v1=577845087) | Cotton 100% |  |
| Reformation | [Lowell Silk Top - Black](https://www.thereformation.com/products/lowell-silk-top/1321391BLK.html) | Silk 100% |  |
| Reformation | [Thatcher Top - Luminous](https://www.thereformation.com/products/thatcher-top/1320742OUS.html) | Viscose 100% |  |
| Reformation | [Donella Silk Top - Smoky Quartz](https://www.thereformation.com/products/donella-silk-top/1321394SYQ.html) | Silk 100% |  |
| Reformation | [Larson Knit Top - Almond](https://www.thereformation.com/products/larson-knit-top/1321631ALO.html) | Lyocell 100% |  |
| Reformation | [Camille Knit Top - Black](https://www.thereformation.com/products/camille-knit-top/1318712BLK.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Garbo Knit Top - Bleach](https://www.thereformation.com/products/garbo-knit-top/1321409BLX.html) | Cotton 97% / Elastane 3% |  |
| Reformation | [cardigans](https://www.thereformation.com/sweaters/cardigans) | Cashmere 95% |  |
| Reformation | [Sarah Regenerative Wool Crew - Espresso Float Stripe](https://www.thereformation.com/products/sarah-regenerative-wool-crew/1321226EFS.html) | Wool 100% |  |
| Reformation | [Eli Oversized Shirt - Bright White](https://www.thereformation.com/products/eli-oversized-shirt/1316192BGW.html) | Cotton 98% / Elastane 2% |  |
| Reformation | [Ashley Regenerative Wool Crew](https://www.thereformation.com/products/ashley-regenerative-wool-crew/1320628SDC.html) | Wool 100% |  |
| Reformation | [Alfie Linen Shirt - White](https://www.thereformation.com/products/alfie-linen-shirt/1317236WHT.html) | Linen 100% |  |
| Reformation | [Eli Oversized Linen Shirt - Parmesan](https://www.thereformation.com/products/eli-oversized-linen-shirt/1317243PMN.html) | Linen 100% |  |
| Reformation | [Demi Dress - Moss Jacquard](https://www.thereformation.com/products/demi-dress/1321084MJQ.html) | Polyester 97% / Elastane 3% |  |
| Reformation | [Marceline Knit Dress - Black](https://www.thereformation.com/products/marceline-knit-dress/1320583BLK.html) | Cotton 88% / Elastane 12% |  |
| Reformation | [Cali Knit Dress - Olivewood](https://www.thereformation.com/products/cali-knit-dress/1320719OLW.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Frankie Dress - Citrine](https://www.thereformation.com/products/frankie-dress/1314189CTF.html) | Viscose 60% / Polyester 40% |  |
| Reformation | [Jillian Silk Dress - Boysenberry](https://www.thereformation.com/products/jillian-silk-dress/1318344BSN.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Emma-Rose Silk Dress - Citrine](https://www.thereformation.com/products/emma-rose-silk-dress/1319970CTF.html) | Silk 100% |  |
| Reformation | [Heaven Mini Silk Dress - Verbena](https://www.thereformation.com/products/heaven-mini-silk-dress/1321571VEX.html) | Silk 100% |  |
| Reformation | [Cali Knit Dress - Huckleberry](https://www.thereformation.com/products/cali-knit-dress/1320719HBY.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Jillian Dress - Black Velvet Burnout](https://www.thereformation.com/products/jillian-dress/1321063BVB.html) | Viscose 100% |  |
| Reformation | [Arti Velvet Dress - Pomegranate](https://www.thereformation.com/products/arti-velvet-dress/1321153POQ.html) | Polyester 100% |  |
| Reformation | [Ofelia Silk Dress - Emerald Tapestry](https://www.thereformation.com/products/ofelia-silk-dress/1320564ETP.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Citron Dress - Bronze Jacquard](https://www.thereformation.com/products/citron-dress/1314484BJD.html) | Polyester 65% / Viscose 35% |  |
| Reformation | [Caila Silk Dress - Navy](https://www.thereformation.com/products/caila-silk-dress/1319559NVY.html) | Silk 100% |  |
| Reformation | [Lilibeth Silk Dress - Navy](https://www.thereformation.com/products/lilibeth-silk-dress/1318768NVY.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Astrid Two Piece - Purple](https://www.thereformation.com/products/astrid-two-piece/1319606PRP.html) | Polyester 100% |  |
| Reformation | [Jillian Silk Dress - Pear](https://www.thereformation.com/products/jillian-silk-dress/1318344PZZ.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Hugo Knit Dress - Mole](https://www.thereformation.com/products/hugo-knit-dress/1319773OOL.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Ofelia Silk Dress - Caspian](https://www.thereformation.com/products/ofelia-silk-dress/1320564CSP.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Jillian Silk Dress - Parmesan](https://www.thereformation.com/products/jillian-silk-dress/1318344PMN.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Ofelia Silk Mini Dress - Purple](https://www.thereformation.com/products/ofelia-silk-mini-dress/1321245PRP.html) | Silk 100% |  |
| Reformation | [Emmie Knit Dress - Black](https://www.thereformation.com/products/emmie-knit-dress/1321122BLK.html) | Lyocell 67% / Cotton 29% / Elastane 4% |  |
| Reformation | [Raelin Silk Dress - Cornflower](https://www.thereformation.com/products/raelin-silk-dress/1321380CFL.html) | Silk 100% |  |
| Reformation | [Solas Silk Dress - Dark Teal](https://www.thereformation.com/products/solas-silk-dress/1321175GHF.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Comelle Dress - Parma Stripe](https://www.thereformation.com/products/comelle-dress/1321360PMW.html) | Viscose 100% |  |
| Reformation | [Hadley Knit Dress - Black](https://www.thereformation.com/products/hadley-knit-dress/1320919BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Kel Dress - Black](https://www.thereformation.com/products/kel-dress/1321176BLK.html) | Viscose 100% |  |
| Reformation | [Citron Dress - Black Jacquard](https://www.thereformation.com/products/citron-dress/1314484BJQ.html) | Viscose 66% / Polyester 34% |  |
| Reformation | [Lottie Knit Dress - Black](https://www.thereformation.com/products/lottie-knit-dress/1321024BLK.html) | Viscose 68% / Nylon 27% / Elastane 5% |  |
| The upside | [CASTILLA JUNIPER KNIT PANT - OLIVE [USW126121]](https://www.theupside.com/castilla-juniper-knit-pant-olive-usw126121/) | Cotton 98% / Nylon 2% |  |
| Gap | [VintageSoft Oversized Off-Shoulder Logo Sweatshirt](https://www.gap.com/browse/product.do?pid=1202163012) | Cotton 77% / Polyester 23% |  |
| Gap | [VintageSoft Oversized Off-Shoulder Logo Sweatshirt](https://www.gap.com/browse/product.do?pid=1202163002) | Cotton 77% / Polyester 23% |  |
| Gap | [VintageSoft Oversized Off-Shoulder Logo Sweatshirt](https://www.gap.com/browse/product.do?pid=1202163022) | Cotton 77% / Polyester 23% |  |
| Gap | [VintageSoft Oversized Off-Shoulder Logo Sweatshirt](https://www.gap.com/browse/product.do?pid=1202163032) | Cotton 77% / Polyester 23% |  |
| Gap | [Adult Los Tacos No. 1 Heavyweight French Terry Oversized Sweatshirt](https://www.gap.com/browse/product.do?pid=1179940002) | Cotton 86% / Polyester 14% |  |
| Gap | [Barrel-Sleeve Denim Mini Dress](https://www.gap.com/browse/product.do?pid=716266002) | Cotton 100% |  |
| Banana Republic | [Georgette Paneled Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=915536032) | Viscose 100% ‖ Viscose 96% / Elastane 4% | ⚠ 두 줄 |
| Banana Republic | [Cotton Poplin Twist-Front Top](https://bananarepublic.gap.com/browse/product.do?pid=875337012) | Cotton 100% |  |
| Banana Republic | [Cotton Crochet Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=900160002) | Cotton 100% |  |
| Banana Republic | [Pocket Mini Dress](https://bananarepublic.gap.com/browse/product.do?pid=899185032) | Cotton 100% ‖ Linen 100% | ⚠ 두 줄 |
| Banana Republic | [Stretch-Cotton Pleated Midi Shirt Dress](https://bananarepublic.gap.com/browse/product.do?pid=915550022) | Cotton 97% / Elastane 3% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311042) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Oversized Cotton Twill Utility Jumpsuit](https://bananarepublic.gap.com/browse/product.do?pid=915553012) | Cotton 100% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473192) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473202) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311052) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311062) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180271062) | Cotton 98% / Elastane 2% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 16 · KV put 16 (오버레이 8 · 상세 8) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 486
