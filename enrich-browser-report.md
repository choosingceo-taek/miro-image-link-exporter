# 혼용률 보강 — 진짜 크롬 (2027-01-02 02:09Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 434개 · **채움 164개** (38%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 677 | 4 | **4** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 213 | 3 | **0** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 800 | 103 | **94** | 1 | 8 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **22** | 94 | 1 | 3 | 0 |
| The upside | firefox 새 창 · 차선 | 345 | 8 | **1** | 6 | 1 | 0 | 0 |
| Gap | firefox · 차선 | 461 | 2 | **2** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 576 | 8 | **8** | 0 | 0 | 0 | 0 |
| The white company | firefox | 75 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 104 | 10 | **0** | 4 | 0 | 6 | 0 |
| Coldwatercreek | firefox | 203 | 1 | **0** | 1 | 0 | 0 | 0 |
| FP Movement | playwright | 398 | 120 | **0** | 0 | 0 | 120 | 0 |
| Boden | firefox | 368 | 51 | **33** | 3 | 2 | 13 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 9일 · 차선) · Chico's(firefox 1일 · 차선) · Addidas(firefox 14일) · Anthropologie(firefox 12일) · Fatface(firefox 8일) · Free People(firefox 14일) · Joules(firefox 7일) · Loft(firefox 5일) · &Other Stories(firefox 9일) · H&M(firefox 12일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop g
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content The End of Season Sale: up to 50% off original prices* Shop women Shop men Shop girls Shop boys Party Dressing ALL 
- Massimo Dutti · Sand-colored sleeveless top set with a round neckline, black — https://www.massimodutti.com/us/flowing-silk-top--limited-edition-l05700555
  > Flowing silk top - LIMITED EDITION · Sand · Topsâ Andâ Others / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK FLOWING SILK TOP - LIMITED E
- Massimo Dutti · Heather gray sleeveless top set with a V-neck and frayed edg — https://www.massimodutti.com/us/vneck-mottled-top-coord-l05710541
  > V-neck mottled top co-ord · Grey Marl · Topsâ Andâ Others / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG V-NECK MOTTLED TOP CO-ORD $130 -30% $85 Co
- Massimo Dutti · Side view of a brown ballerina-style shoe with a low, square — https://www.massimodutti.com/us/heeled-ballet-flat-l11409850
  > Heeled ballet flat · Brown · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG HEELED BALLET FLAT $220 Colour Brown ADD TO BASKET Ref. 140
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 -35% $220 Colour Brown ADD TO
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 -50% $120 Colour Black ADD 
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SOFT LEATHER LACE-UP SHOES $240 -35% $150 Colour Wh
- Massimo Dutti · Side view of a sand-colored loafer with a white sole and vis — https://www.massimodutti.com/us/split-leather-loafers-with-moc-toe-l12422650
  > Split leather loafers with moc toe · Sand, Blue · Loafer / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG SPLIT LEATHER LOAFERS WITH MOC TOE $200 Col
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hi

</details>

<details><summary>읽은 혼용률 164개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [BOW POPLIN BLOUSE](https://www.zara.com/us/en/poplin-bow-blouse-p04387274.html?v1=605321105) | Cotton 98% / Elastane 2% |  |
| Zara | [FITTED SHORT-SLEEVE T-SHIRT](https://www.zara.com/us/en/fitted-short-sleeve-t-shirt-p04174325.html?v1=605300700) | Cotton 93% / Elastane 7% |  |
| Zara | [COTTON WIDE-SLEEVE T-SHIRT](https://www.zara.com/us/en/cotton-wide-sleeve-t-shirt-p04424631.html?v1=619020493) | Cotton 100% |  |
| Zara | [RUSTIC COTTON T-SHIRT](https://www.zara.com/us/en/rustic-cotton-t-shirt-p04424807.html?v1=605310762) | Cotton 100% |  |
| Massimo Dutti | [Black sleeveless round-neck top set with gathering at the shoulder and](https://www.massimodutti.com/us/flowing-asymmetric-top-with-gathered-detail-%E2%80%93-limited-edition-l05101555) | Viscose 100% |  |
| Massimo Dutti | [Sleeveless top set in vintage gold color with a glossy finish, round n](https://www.massimodutti.com/us/shimmery-knit-top-l05757300) | Viscose 70% / Metallic 15% / Nylon 13% / Elastane 2% |  |
| Massimo Dutti | [Beige sleeveless vest set with a round neck, snap-button front, adjust](https://www.massimodutti.com/us/linen-cargo-vest-with-flap-pockets-l05790300) | Viscose 56% / Linen 44% |  |
| Massimo Dutti | [Medium-length tobacco-colored top with a V-neck, long sleeves, and a f](https://www.massimodutti.com/us/stretch-long-sleeve-vneck-top--limited-edition-l05104555) | Wool 85% / Nylon 10% / Elastane 5% |  |
| Massimo Dutti | [Open-knit asymmetric top - STUDIO](https://www.massimodutti.com/us/openknit-asymmetric-top--studio-l09445953) | Viscose 100% |  |
| Massimo Dutti | [Fringe detail knit top - STUDIO](https://www.massimodutti.com/us/fringe-detail-knit-top--studio-l09443953) | Linen 100% |  |
| Massimo Dutti | [White sleeveless top set with an asymmetrical hem, overlay, and tonal ](https://www.massimodutti.com/us/flowing-striped-cape-top--studio-l09421950) | Lyocell 83% / Nylon 17% |  |
| Massimo Dutti | [Medium shot of a sleeveless neon yellow halter top with a back zipper ](https://www.massimodutti.com/us/linen-blend-halter-top-l05135610) | Linen 88% / Nylon 12% |  |
| Massimo Dutti | [Cotton modal blend halter top](https://www.massimodutti.com/us/cotton-modal-blend-halter-top-l06257578) | Cotton 48% / Modal 48% / Elastane 4% |  |
| Massimo Dutti | [Long flowing asymmetric top](https://www.massimodutti.com/us/long-flowing-asymmetric-top-l05796300) | Acetate 100% |  |
| Massimo Dutti | [Camisole top with leather with fur detail - STUDIO](https://www.massimodutti.com/us/camisole-top-with-leather-with-fur-detail--studio-l09423950) | Cupro 66% / Lambskin 34% | ⚠ 이름에 leather, 혼용률에 없음 |
| Massimo Dutti | [Flowing striped ramie blend wrap top](https://www.massimodutti.com/us/flowing-striped-ramie-blend-wrap-top-l05763251) | Lyocell 52% / Ramie 48% |  |
| Massimo Dutti | [100% Cashmere Knit Top](https://www.massimodutti.com/us/100-cashmere-knit-top-l05713565) | Cashmere 100% |  |
| Massimo Dutti | [Off-the-shoulder top with jewel detail](https://www.massimodutti.com/us/offtheshoulder-top-with-jewel-detail-l06844500) | Cotton 100% |  |
| Massimo Dutti | [Flowy halter top with tie detail](https://www.massimodutti.com/us/flowy-halter-top-with-tie-detail-l05785300) | Viscose 100% |  |
| Massimo Dutti | [Cotton blend high neck knit top](https://www.massimodutti.com/us/cotton-blend-high-neck-knit-top-l05737537) | Cotton 95% / Silk 5% |  |
| Massimo Dutti | [Mustard yellow top set with square neckline and wide straps, black bel](https://www.massimodutti.com/us/ribbed-knit-tank-top-l05725510) | Cotton 61% / Nylon 30% / Linen 9% |  |
| Massimo Dutti | [Beige sleeveless knit vest set with a round neckline and a double-butt](https://www.massimodutti.com/us/cotton-blend-knit-doublebreasted-vest-l05681300) | Cotton 65% / Polyester 35% |  |
| Massimo Dutti | [Dark blue sleeveless top set with a round neckline and white pants wit](https://www.massimodutti.com/us/sleeveless-round-neck-top-l05666300) | Viscose 100% |  |
| Massimo Dutti | [Brown long-sleeve top set with a crew neck and crossover draped detail](https://www.massimodutti.com/us/draped-long-sleeve-top--limited-edition-l06830555) | Viscose 100% |  |
| Massimo Dutti | [White sleeveless knit top set with a round neckline, paired with a flo](https://www.massimodutti.com/us/textured-cotton-knit-top-l05706506) | Cotton 51% / Polyester 26% / Nylon 23% |  |
| Massimo Dutti | [Red sleeveless top set with a V-neck, buttons, and a draped front knot](https://www.massimodutti.com/us/100-silk-semisheer-top-with-tie-l05116616) | Silk 100% |  |
| Massimo Dutti | [Black ribbed tank top set with a round, fitted neckline, paired with h](https://www.massimodutti.com/us/round-neck-camisole-top-l05792300) | Viscose 100% |  |
| Massimo Dutti | [Anthracite gray ribbed top set with a round neckline and sleeveless de](https://www.massimodutti.com/us/100-cashmere-ribbed-knit-top-l05712565) | Cashmere 100% |  |
| Massimo Dutti | [short-sleeved, crew neck shirt set, long black pants with side pockets](https://www.massimodutti.com/us/flowing-elbowlength-sleeve-top-l05199599) | Viscose 100% |  |
| Massimo Dutti | [Sleeveless top set with black and white vertical stripes, black pants ](https://www.massimodutti.com/us/cottonblend-flecked-knit-top-l05736536) | Cotton 62% / Nylon 30% / Linen 8% |  |
| Massimo Dutti | [Medium shot of a beige jacket with a deep V-neckline and short sleeves](https://www.massimodutti.com/us/suede-sleeveless-top-l04752852) | Leather 100% |  |
| Massimo Dutti | [Ecru strapless top set with an asymmetric fold at the neckline and dar](https://www.massimodutti.com/us/ribbed-knit-bandeau-top-l05734846) | Cotton 77% / Polyester 23% ‖ Polyester 23% / Cotton 77% | ⚠ 두 줄 |
| Massimo Dutti | [Mid-length shot of a black top made of fine spaghetti straps, a straig](https://www.massimodutti.com/us/thinstrap-lace-camisole-l05190990) | Viscose 100% ‖ Nylon 100% | ⚠ 두 줄 |
| Massimo Dutti | [plaintext Medium shot of a gray top with thin straps and metallic embr](https://www.massimodutti.com/us/strappy-top-with-embroidered-detail-l06895777) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Massimo Dutti | [Bottle green top set with a deep V-neck, spaghetti straps, and a flowy](https://www.massimodutti.com/us/asymmetric-spaghetti-strap-top-l05149949) | Cotton 41% / Linen 36% / Cupro 23% |  |
| Massimo Dutti | [Marengo-colored knit vest set with a turtleneck, wide armholes, and a ](https://www.massimodutti.com/us/speckled-wool-silk-turtleneck-knit-top-l05735566) | Wool 80% / Silk 20% |  |
| Massimo Dutti | [Medium shot of a brown camisole with spaghetti straps and lace on the ](https://www.massimodutti.com/us/camisole-top-with-contrast-lace-detail-l06280505) | Viscose 100% |  |
| Massimo Dutti | [oyster-white sleeveless set with a turned asymmetric collar and ribbed](https://www.massimodutti.com/us/flowing-top-with-asymmetric-neckline-l05656300) | Linen 55% / Viscose 45% |  |
| Massimo Dutti | [Red sleeveless halter-neck crop top with a crossover neckline and side](https://www.massimodutti.com/us/linen-halter-top-with-tie-detail-l05141541) | Linen 100% |  |
| Massimo Dutti | [Khaki set featuring a loose-fitting boat neck top with fluid short sle](https://www.massimodutti.com/us/flowing-cape-top-total-look-l05100300) | Viscose 81% / Nylon 19% ‖ Polyester 100% | ⚠ 두 줄 |
| Massimo Dutti | [Black long top set with a strapless neckline and a draped asymmetrical](https://www.massimodutti.com/us/strapless-flowing-top-l06848202) | Polyester 100% |  |
| Massimo Dutti | [Orange sleeveless top set with a crew neck and straight hem, with gree](https://www.massimodutti.com/us/cotton-blend-poplin-top--limited-edition-l05115555) | Cotton 98% / Elastane 2% |  |
| Massimo Dutti | [Navy blue crossover top set with V-neck, sleeveless, button closure wi](https://www.massimodutti.com/us/100-linen-crossover-top-with-button-detail-l05720300) | Linen 100% |  |
| Massimo Dutti | [Light yellow sleeveless top set with a cross design, a pointed necklin](https://www.massimodutti.com/us/100-linen-wrap-top-with-button-detail-l05788300) | Linen 100% |  |
| Massimo Dutti | [Loose-fitting dark pants with darts and a gray crew-neck tank top set.](https://www.massimodutti.com/us/cotton-blend-ribbed-doublelayer-top-l06848511) | Cotton 94% / Viscose 6% ‖ Cotton 100% | ⚠ 두 줄 |
| Massimo Dutti | [Set of a sleeveless top in gray with a Perkins collar, a dark brown mi](https://www.massimodutti.com/us/wool-blend-mock-turtleneck-knit-top-l05738593) | Wool 95% / Cashmere 5% |  |
| Massimo Dutti | [Knit vest set in a metallic silver color with a crossed V-neck and rib](https://www.massimodutti.com/us/metallic-knit-vneck-vest-l05793300) | Viscose 70% / Metallic 30% |  |
| Massimo Dutti | [Medium shot of an Oyster-white top with a crew neck, dropped short sle](https://www.massimodutti.com/us/100-cotton-knit-top-with-knot-detail-l05743300) | Cotton 100% |  |
| Massimo Dutti | [Brown lencería camisole set with thin straps featuring black lace deta](https://www.massimodutti.com/us/contrast-lace-camisole-top-l05164664) | Acetate 100% ‖ Cotton 24% / Nylon 76% | ⚠ 두 줄 |
| Massimo Dutti | [100% linen flowing halter top](https://www.massimodutti.com/us/100-linen-flowing-halter-top-l05770300) | Linen 100% |  |
| Massimo Dutti | [Medium shot of a black sleeveless top, with a draped neckline and lace](https://www.massimodutti.com/us/flowing-lacedetail-top-l05116816) | Acetate 86% / Polyamide 14% ‖ Polyamide 100% | ⚠ 두 줄 |
| Massimo Dutti | [Vanilla ribbed knit vest set with a Perkins collar and short sleeves, ](https://www.massimodutti.com/us/100-cashmere-ribbed-knit-top-l05716565) | Cashmere 100% |  |
| Massimo Dutti | [Set consisting of a green sleeveless top with a draped high neck and c](https://www.massimodutti.com/us/draped-high-neck-knit-top-l05720504) | Cotton 45% / Paper 32% / Viscose 23% |  |
| Massimo Dutti | [Bottle green sleeveless round-neck flowy top set, with loose-fitting d](https://www.massimodutti.com/us/flowing-satin-top--limited-edition-l05110555) | Viscose 100% |  |
| Massimo Dutti | [Medium shot of a sleeveless, fitted black knit mock neck top.](https://www.massimodutti.com/us/100-wool-turtleneck-top--limited-edition-l06878555) | Wool 100% |  |
| Massimo Dutti | [Medium shot of a brown sleeveless halter top, body-hugging, with a squ](https://www.massimodutti.com/us/fitted-knit-halter-top-l05620530) | Viscose 52% / Nylon 48% |  |
| Massimo Dutti | [Medium shot of a beige sleeveless top with a cowl neckline and a wrap ](https://www.massimodutti.com/us/flowy-draped-detail-top-l05780300) | Modal 73% / Nylon 17% / Silk 10% |  |
| Massimo Dutti | [Turquoise sleeveless top set with a high neck and integrated long scar](https://www.massimodutti.com/us/high-neck-top-with-scarf-detail-l05707504) | Paper 42% / Cotton 35% / Viscose 23% |  |
| Massimo Dutti | [Black set featuring a halter-neck top with an open back and asymmetric](https://www.massimodutti.com/us/flowing-openback-top-l05768300) | Viscose 100% |  |
| Massimo Dutti | [Sand-colored sleeveless vest set with a round neck and front button-an](https://www.massimodutti.com/us/linen-blend-buttondetail-vest-l06001300) | Linen 82% / Lyocell 18% |  |
| Massimo Dutti | [Sleeveless black top set with a turtleneck and button-front closure, p](https://www.massimodutti.com/us/velvet-funnel-neck-top-with-button-detail-l06835520) | Nylon 100% |  |
| Massimo Dutti | [Ribbed knit sleeveless top set in gold with a round neckline and wide ](https://www.massimodutti.com/us/metallic-rib-knit-top-l06837505) | Viscose 79% / Metallic 13% / Polyester 8% |  |
| Massimo Dutti | [Toast-colored camisole top set with a V-neck and lace trim, paired wit](https://www.massimodutti.com/us/100-cotton-lace-detail-camisole-l06895215) | Cotton 100% |  |
| Massimo Dutti | [Long-sleeve stone-colored shirt set with a button-down collar, button ](https://www.massimodutti.com/us/shirt-with-100-wool-fabric-detail-l05190890) | Wool 100% |  |
| Massimo Dutti | [Medium shot of a raw sleeveless top with a V-neckline and lace detail ](https://www.massimodutti.com/us/vneck-top-with-lace-detail-l06810918) | Cotton 97% / Elastane 3% |  |
| Massimo Dutti | [Long-sleeve red top with an asymmetrical neckline and draped detailing](https://www.massimodutti.com/us/asymmetric-neckline-blouse-l05174874) | Viscose 100% |  |
| Massimo Dutti | [Off-white camisole top set with a V-neck and lace trim detail, paired ](https://www.massimodutti.com/us/strappy-lacetrim-top-l06811918) | Cotton 97% / Elastane 3% |  |
| Massimo Dutti | [Loose-cut brown blouse set with a deep V-neck, partial button placket,](https://www.massimodutti.com/us/100-linen-vneck-buttoned-blouse-l05854300) | Linen 100% |  |
| Massimo Dutti | [Close-up of an indigo-colored shirt with a plaid pattern, a shirt coll](https://www.massimodutti.com/us/100-cotton-check-shirt-l05138839) | Cotton 100% |  |
| Massimo Dutti | [Dark gray long-sleeve crewneck shirt set with a turtleneck, and brown ](https://www.massimodutti.com/us/wideleg-pants-with-cuffed-hem-l05009509) | Cotton 98% / Elastane 2% |  |
| Massimo Dutti | [Beige knit sweater set with a high neck and long sleeves, paired with ](https://www.massimodutti.com/us/pleated-nappa-leather-pants-with-belt-l05300758) | Leather 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Massimo Dutti | [Fine-knit white sweater set over a gray T-shirt and black tailored str](https://www.massimodutti.com/us/extra-fine-wool-pleated-pants-l05006685) | Wool 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Massimo Dutti | [Black bomber-style jacket set, white T-shirt, brown straight-leg pants](https://www.massimodutti.com/us/cropped-technical-straightfit-pants-l05000500) | Cotton 59% / Polyamide 38% / Elastane 3% |  |
| Massimo Dutti | [Button-up shirt set in khaki with rolled-up sleeves and a straight-leg](https://www.massimodutti.com/us/straightleg-elastic-pants-with-linen-l05067300) | Viscose 79% / Linen 21% ‖ Cotton 100% | ⚠ 두 줄 |
| Massimo Dutti | [Gray button-top t-shirt set with pleated sand-colored wide-leg pants a](https://www.massimodutti.com/us/straightleg-pants-with-flap-detail-l05020720) | Cotton 60% / Nylon 40% ‖ Cotton 100% | ⚠ 두 줄 |
| Massimo Dutti | [long-sleeved, crew-neck t-shirt set, beige skirt with side pockets and](https://www.massimodutti.com/us/100-cotton-long-sleeve-tshirt-l06244810) | Cotton 100% |  |
| Massimo Dutti | [short-sleeve crewneck T-shirt and blue jeans set with front pockets an](https://www.massimodutti.com/us/short-sleeve-interlock-tshirt-l06825541) | Cotton 100% |  |
| Massimo Dutti | [Two-piece set of pants and a long-sleeve blouse in ecru. The blouse fe](https://www.massimodutti.com/us/pants-culottes-total-look-l05000400) | Cotton 64% / Nylon 32% / Cashmere 4% |  |
| Massimo Dutti | [Cream-colored sleeveless top set with a chocolate-brown barrel-cut pan](https://www.massimodutti.com/us/barrel-fit-pants-with-dart-detail-l05104300) | Acetate 100% |  |
| Massimo Dutti | [Side view of a black high boot with a flat sole, back pull tab, and st](https://www.massimodutti.com/us/leather-riding-boots-l11003650) | Leather 100% |  |
| Massimo Dutti | [Cauldron-colored long blouse set with a high neck, asymmetrical wrap c](https://www.massimodutti.com/us/flowing-blouse-with-tie-detail-l05166542) | Viscose 71% / Cotton 29% |  |
| Massimo Dutti | [Light blue long-sleeve shirt set, light blue wide-leg pants with pocke](https://www.massimodutti.com/us/flowing-100-linen-shirt-l05140730) | Linen 100% |  |
| Massimo Dutti | [100% Cotton Short Sleeve Raglan T-Shirt](https://www.massimodutti.com/us/100-cotton-short-sleeve-raglan-tshirt-l06817815) | Cotton 100% |  |
| Massimo Dutti | [Close-up of the shoulder of a black sleeveless t-shirt with a round ne](https://www.massimodutti.com/us/sleeveless-top-with-lace-detail-l06813128) | Cotton 100% |  |
| Massimo Dutti | [Side view of a brown loafers with a textured finish, with a blindfold ](https://www.massimodutti.com/us/embossed-leather-loafers-l11548650) | Leather 100% |  |
| Massimo Dutti | [High-heel ballerinas](https://www.massimodutti.com/us/highheel-ballerinas-l11433750) | Sheep Leather 100% ‖ Goat Leather 79% / Polyamide 21% | ⚠ 두 줄 |
| Massimo Dutti | [Front view of brown belt with silver-tone buckle, keeper, and tip deta](https://www.massimodutti.com/us/nappa-leather-belt-with-metal-detail-l06199660) | Leather 100% |  |
| Massimo Dutti | [Light-colored sleeveless high-neck top set, beige straight-leg trouser](https://www.massimodutti.com/us/straightleg-linen-blend-trousers-l05088888) | Linen 51% / Viscose 48% / Elastane 1% ‖ Cotton 100% | ⚠ 두 줄 |
| Massimo Dutti | [Set consisting of a white short-sleeve T-shirt and dark blue jeans wit](https://www.massimodutti.com/us/100-cotton-interlock-vneck-tshirt-l06834542) | Cotton 100% |  |
| Massimo Dutti | [Brown sleeveless square-neck top, loose-fitting gray pants, heathered ](https://www.massimodutti.com/us/100-cotton-straight-neckline-tshirt-l06241810) | Cotton 100% |  |
| Massimo Dutti | [Side view of a black toe-post sandal with a low block heel.](https://www.massimodutti.com/us/midheel-toe-sandal-l11603750) | Goat Leather 100% ‖ Sheep Leather 100% | ⚠ 두 줄 |
| Massimo Dutti | [Brown belted jacket outfit, white t-shirt, camel trousers with belt lo](https://www.massimodutti.com/us/100-wool-melange-suit-pants-l05028661) | Wool 100% |  |
| Massimo Dutti | ["Side view of brown ballerina with ruching and bow on top."](https://www.massimodutti.com/us/gathered-ballet-flats-with-bow-l11560750) | Leather 100% |  |
| Massimo Dutti | [Black top with thin straps and wide-leg pants set with black and beige](https://www.massimodutti.com/us/strappy-cotton-blend-top-l06226620) | Lyocell 33% / Cotton 31% / Nylon 31% / Elastane 5% |  |
| Massimo Dutti | [Raw transparent bomber jacket and matching pants with elastic cuffs.](https://www.massimodutti.com/us/fluid-overshirt-with-puff-detail-l06774357) | Lyocell 84% / Nylon 16% |  |
| Massimo Dutti | [Side view of a brown loafer with visible stitching and a light-colored](https://www.massimodutti.com/us/split-leather-loafers-l11511750) | Leather 100% |  |
| Massimo Dutti | [Front view of navy blue slim fit trousers with button closure, belt lo](https://www.massimodutti.com/us/cotton-blend-slim-fit-pants-l00101001) | Cotton 96% / Elastane 4% ‖ Polyester 65% / Cotton 35% | ⚠ 두 줄 |
| Massimo Dutti | [Side view of a solid brown loafer with a dark flat sole and visible st](https://www.massimodutti.com/us/split-suede-leather-loafer-l12400850) | Cow Leather 100% ‖ Rubber 100% | ⚠ 두 줄 |
| Reformation | [Valina Knit Top - Candlelight](https://www.thereformation.com/products/valina-knit-top/1321273CJL.html) | Viscose 85% / Metallic 12% / Elastane 3% |  |
| Reformation | [Alessandra Knit Top - Ivory Velvet](https://www.thereformation.com/products/alessandra-knit-top/1320998IVV.html) | Polyester 92% / Elastane 8% |  |
| Reformation | [Avaia Top - Purple](https://www.thereformation.com/products/avaia-top/1321305PRP.html) | Viscose 100% |  |
| Reformation | [Belany Silk Dress - Black](https://www.thereformation.com/products/belany-silk-dress/1321237BLK.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Lilibeth Silk Dress - Mineral](https://www.thereformation.com/products/lilibeth-silk-dress/1318768MNL.html) | Silk 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Reformation | [Emi Knit Two Piece - Crushed Violet](https://www.thereformation.com/products/emi-knit-two-piece/1316926CUV.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Cali Knit Dress - Saddle](https://www.thereformation.com/products/cali-knit-dress/1320719SLZ.html) | Acetate 79% / Polyester 21% |  |
| Reformation | [Ailany Dress - Jade Green](https://www.thereformation.com/products/ailany-dress/1319572JGR.html) | Viscose 100% |  |
| Reformation | [Birdie Linen Dress - Cloud Blue](https://www.thereformation.com/products/birdie-linen-dress/1320101OUD.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Amias Knit Dress - Black](https://www.thereformation.com/products/amias-knit-dress/1321032BLK.html) | Lyocell 88% / Elastane 12% |  |
| Reformation | [Maddie Knit Dress - Carnelian](https://www.thereformation.com/products/maddie-knit-dress/1320715CNX.html) | Lyocell 88% / Elastane 12% ‖ Nylon 94% / Elastane 6% | ⚠ 두 줄 |
| Reformation | [Neri Linen Dress - White](https://www.thereformation.com/products/neri-linen-dress/1319619WHT.html) | Linen 100% ‖ Cotton 100% | ⚠ 두 줄 |
| Reformation | [Roma Linen Dress - Muted Navy](https://www.thereformation.com/products/roma-linen-dress/1320130MUN.html) | Linen 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Claribel Dress - Cream](https://www.thereformation.com/products/claribel-dress/1319500CRM.html) | Viscose 100% |  |
| Reformation | [Naira Dress - Dolly](https://www.thereformation.com/products/naira-dress/1316318LLY.html) | Viscose 100% |  |
| Reformation | [Opaline Silk Dress - Samba](https://www.thereformation.com/products/opaline-silk-dress/1320057SBA.html) | Silk 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Reformation | [Dale Dress - Bambi](https://www.thereformation.com/products/dale-dress/1317608BIM.html) | Viscose 100% |  |
| Reformation | [Astrid Two Piece - Walnut](https://www.thereformation.com/products/astrid-two-piece/1319606WNT.html) | Polyester 100% |  |
| Reformation | [Bryanna Dress - Black](https://www.thereformation.com/products/bryanna-dress/1321249BLK.html) | Acetate 71% / Polyester 29% |  |
| Reformation | [Heaven Silk Dress - Almond](https://www.thereformation.com/products/heaven-silk-dress/1320942ALO.html) | Silk 100% |  |
| Reformation | [Woodson Dress - Black](https://www.thereformation.com/products/woodson-dress/1312497BLK.html) | Viscose 100% |  |
| Reformation | [Ghost Dress - Grey](https://www.thereformation.com/products/ghost-dress/1320806GRY.html) | Polyester 100% |  |
| The upside | [SOHO DOLCI SHORT - COCOA [USW226118]](https://www.theupside.com/soho-dolci-short-cocoa-usw226118/) | Cotton 100% |  |
| Gap | [VintageSoft Terry Raw Hem Shorts](https://www.gap.com/browse/product.do?pid=1200208002) | Cotton 77% / Polyester 23% |  |
| Gap | [3.5" VintageSoft Terry Relaxed Sweat Shorts](https://www.gap.com/browse/product.do?pid=887729032) | Cotton 92% / Polyester 8% |  |
| Banana Republic | [Ribbed Crew-Neck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=851636152) | Cotton 57% / Modal 37% / Elastane 6% |  |
| Banana Republic | [Mesh Boat-Neck Top](https://bananarepublic.gap.com/browse/product.do?pid=1187762012) | Nylon 100% |  |
| Banana Republic | [Cotton Layered-Collar Shirt](https://bananarepublic.gap.com/browse/product.do?pid=1180991012) | Cotton 100% |  |
| Banana Republic | [Vintage Cotton Crew-Neck T-Shirt](https://bananarepublic.gap.com/browse/product.do?pid=834994382) | Cotton 100% |  |
| Banana Republic | [Drapey Twill Cowl-Neck Midi Dress](https://bananarepublic.gap.com/browse/product.do?pid=915709002) | Viscose 94% / Nylon 6% |  |
| Banana Republic | [Mesh Tie-Neck Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180126002) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Lightweight Cotton Wrap Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=911277002) | Cotton 100% |  |
| Banana Republic | [Embroidered Linen Square-Neck Dress](https://bananarepublic.gap.com/browse/product.do?pid=900006002) | Linen 100% |  |
| Boden | [Sienna Cotton Shirt-Bright Blue](https://us.boden.com/products/women-sienna-cotton-shirt-bright-blue-t2164pbl) | Cotton 100% |  |
| Boden | [Sienna Cotton Shirt-Heart Confetti](https://us.boden.com/products/women-sienna-cotton-shirt-heart-confetti-t2164col) | Cotton 100% |  |
| Boden | [Sienna Cotton Shirt-French Marigold](https://us.boden.com/products/women-sienna-cotton-shirt-french-marigold-t2164lye) | Cotton 100% |  |
| Boden | [Sienna Cropped Cotton Shirt-Blue, Red Wide Stripe](https://us.boden.com/products/women-sienna-cropped-cotton-shirt-blue-red-wide-stripe-t2167mbl) | Cotton 100% |  |
| Boden | [Cutaway Collar Shirt-Ivory, Blue Wide Breton Stripe](https://us.boden.com/products/women-cutaway-collar-shirt-ivory-blue-wide-breton-stripe-t2274dbl) | Cotton 98% / Elastane 2% |  |
| Boden | [Ivy Notch Neck Linen Top-Soft Purple Chambray](https://us.boden.com/products/women-ivy-notch-neck-linen-top-soft-purple-chambray-t2282pur) | Linen 100% |  |
| Boden | [Sienna Linen Shirt-Brilliant Blue](https://us.boden.com/products/women-sienna-linen-shirt-brilliant-blue-t2301bbl) | Linen 100% |  |
| Boden | [Sasha Cotton Top-Ivory, Floral Heart Burst](https://us.boden.com/products/women-sasha-cotton-top-ivory-floral-heart-burst-t2275pnt) | Cotton 100% |  |
| Boden | [Marcia Jersey Shirt Dress-Navy, Mystic Floral Placement](https://us.boden.com/products/women-marcia-jersey-shirt-dress-navy-mystic-floral-placement-d1033flr) | Cotton 50% / Modal 50% |  |
| Boden | [Strappy Linen Blend Maxi Dress-Highland Green, Ivory Stripe](https://us.boden.com/products/women-strappy-linen-blend-maxi-dress-highland-green-ivory-stripe-d1896grn) | Linen 55% / Cotton 45% |  |
| Boden | [Bea Linen Blend Midi Dress-Orange Lily](https://us.boden.com/products/women-bea-linen-blend-midi-dress-orange-lily-d1894ora) | Linen 55% / Cotton 45% |  |
| Boden | [Una Linen Midi Dress-Chambray Embroidery](https://us.boden.com/products/women-una-linen-midi-dress-chambray-embroidery-d0940cbl) | Linen 100% |  |
| Boden | [Smocked Jersey Dress-French Navy, Bohemia Stamp](https://us.boden.com/products/women-smocked-jersey-dress-french-navy-bohemia-stamp-d1365nar) | Viscose 95% / Elastane 5% |  |
| Boden | [Marcia Jersey Shirt Dress-Ruby Red, Heart Scatter](https://us.boden.com/products/women-marcia-jersey-shirt-dress-ruby-red-heart-scatter-d1033mua) | Cotton 50% / Modal 50% |  |
| Boden | [Belgravia Chino Pants-Cappuccino](https://us.boden.com/products/women-belgravia-chino-pants-cappuccino-r1071neu) | Cotton 98% / Elastane 2% |  |
| Boden | [Belgravia Ponte Pants-Regal Purple](https://us.boden.com/products/women-belgravia-ponte-pants-regal-purple-r0814pur) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Primrose Cropped Pants-Red](https://us.boden.com/products/women-primrose-cropped-pants-red-r0736brd) | Cotton 98% / Elastane 2% |  |
| Boden | [Belgravia Linen Pants-Navy](https://us.boden.com/products/women-belgravia-linen-pants-navy-r0853nnv) | Linen 100% |  |
| Boden | [Belgravia Ponte Crop Pants-Berry Medley](https://us.boden.com/products/women-belgravia-ponte-crop-pants-berry-medley-r1040pin) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Kensington Linen Pants-Red Earth](https://us.boden.com/products/women-kensington-linen-pants-red-earth-r0855drd) | Linen 100% |  |
| Boden | [Islington Linen Pants-Pink, Brown, Blue Multistripe](https://us.boden.com/products/women-islington-linen-pants-pink-brown-blue-multistripe-r1052mul) | Linen 100% |  |
| Boden | [Belgravia Chino Pants-Post Box Red](https://us.boden.com/products/women-belgravia-chino-pants-post-box-red-r1071red) | Cotton 98% / Elastane 2% |  |
| Boden | [Belgravia Chino Pants-Navy](https://us.boden.com/products/women-belgravia-chino-pants-navy-r1071nnv) | Cotton 98% / Elastane 2% |  |
| Boden | [Fitzrovia Ponte pants-Red Pepper](https://us.boden.com/products/women-fitzrovia-ponte-pants-red-pepper-r1082red) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Belgravia Linen Pants-White](https://us.boden.com/products/women-belgravia-linen-pants-white-r0853wht) | Linen 100% |  |
| Boden | [Canonbury Chino 7/8 Pants-Ginger](https://us.boden.com/products/women-canonbury-chino-7-8-pants-ginger-r1044brn) | Cotton 98% / Elastane 2% |  |
| Boden | [Canonbury Ponte 7/8 Pants-Fresh Green](https://us.boden.com/products/women-canonbury-ponte-7-8-pants-fresh-green-r1078mgr) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Canonbury Ponte 7/8 Pants-Navy](https://us.boden.com/products/women-canonbury-ponte-7-8-pants-navy-r1078nav) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Fitzrovia Ponte pants-Promenade Green](https://us.boden.com/products/women-fitzrovia-ponte-pants-promenade-green-r1082grn) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Fitzrovia Ponte pants-Navy](https://us.boden.com/products/women-fitzrovia-ponte-pants-navy-r1082nav) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Canonbury Cotton 7/8 Pants-Deep Red](https://us.boden.com/products/women-canonbury-cotton-7-8-pants-deep-red-r0836rus) | Cotton 96% / Elastane 4% |  |
| Boden | [Canonbury Ponte 7/8 Pants-Black](https://us.boden.com/products/women-canonbury-ponte-7-8-pants-black-r1078blk) | Viscose 65% / Nylon 30% / Elastane 5% |  |
| Boden | [Primrose Cropped Pants-Mid Vintage](https://us.boden.com/products/women-primrose-cropped-pants-mid-vintage-r0736mid) | Cotton 99% / Elastane 1% |  |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 18 · KV put 18 (오버레이 9 · 상세 9) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 466
