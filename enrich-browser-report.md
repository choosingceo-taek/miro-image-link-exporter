# 혼용률 보강 — 진짜 크롬 (2026-12-23 01:33Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 470개 · **채움 204개** (43%)


- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Zara | firefox · 차선 | 500 | 120 | **120** | 0 | 0 | 0 | 0 |
| J crew | firefox · 차선 | 209 | 4 | **1** | 0 | 3 | 0 | 0 |
| Massimo Dutti | firefox 새 창 · 차선 | 734 | 4 | **0** | 0 | 4 | 0 | 0 |
| Reformation | firefox 새 창 · 차선 | 800 | 120 | **15** | 95 | 2 | 8 | 0 |
| The upside | firefox 새 창 · 차선 | 172 | 4 | **1** | 2 | 1 | 0 | 0 |
| Gap | firefox · 차선 | 473 | 4 | **4** | 0 | 0 | 0 | 0 |
| Athleta | firefox · 차선 | 379 | 2 | **2** | 0 | 0 | 0 | 0 |
| Banana Republic | firefox · 차선 | 589 | 61 | **61** | 0 | 0 | 0 | 0 |
| The white company | firefox | 85 | 4 | **0** | 0 | 4 | 0 | 0 |
| Prana | firefox | 102 | 9 | **0** | 3 | 1 | 5 | 0 |
| Coldwatercreek | firefox | 201 | 2 | **0** | 2 | 0 | 0 | 0 |
| Loft | playwright | 686 | 120 | **0** | 0 | 120 | 0 | 0 |
| Ann Taylor | firefox | 377 | 16 | **0** | 0 | 16 | 0 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

- 건너뜀(차단 이력): WHBM(firefox 1일 · 차선) · Chico's(firefox 11일 · 차선) · Addidas(firefox 9일) · Anthropologie(firefox 6일) · FP Movement(firefox 11일) · Free People(firefox 9일) · Garnet hill(firefox 9일) · H&M(firefox 6일)

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Ends tonight: Free delivery by 12/24 on orders of $250 or more!* Shop women Shop 
- J crew · MQ462 — https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/wool-fair-isle-rollnecktrade-sweater-dress/MQ462
  > Wool Fair Isle Rollneck™ Sweater-dress For Women / J.Crew Skip to Main Content Ends tonight: Free delivery by 12/24 on orders of $250 or more!* Shop women Shop 
- J crew · RSVP yes — https://www.jcrew.com/shop/party-dressing
  > Party Dressing / J.Crew Skip to Main Content Ends tonight: Free delivery by 12/24 on orders of $250 or more!* Shop women Shop men Shop girls Shop boys Limited t
- Massimo Dutti · Front view of a brown bomber jacket. Design with a buttoned  — https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733
  > Wool blend bomber jacket · Brown · Coats / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG WOOL BLEND BOMBER JACKET $350 Colour Brown ADD TO BASKET Re
- Massimo Dutti · Front view of silver-colored dangling earrings with a teardr — https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863
  > Fluid drop dangle earrings · Silver · Jewelry / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG FLUID DROP DANGLE EARRINGS $90 Colour Silver ADD TO BA
- Massimo Dutti · Side view of a black pointed-toe stiletto heel. — https://www.massimodutti.com/us/leather-highheel-shoe-l11430850
  > Leather high-heel shoe · Black · Heelâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG LEATHER HIGH-HEEL SHOE $240 Colour Black ADD TO BASKET 
- Massimo Dutti · Side view of a white flat shoe with laces and a black sole. — https://www.massimodutti.com/us/soft-leather-laceup-shoes-l11531750
  > Soft leather lace-up shoes · White · Flatâ Shoes / Massimo Dutti NEW IN WOMAN MAN MD WORLD SEARCH LOG IN BAG VIEW LOOK SOFT LEATHER LACE-UP SHOES $240 Colour Wh
- Reformation · basic tops — https://www.thereformation.com/tops/basic-tops
  > Basic & Knit Tops - Women's Sustainable Casual Tops / Reformation Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hi
- Reformation · 1316169PRP.html — https://www.thereformation.com/products/cove-cashmere-oversized-crew/1316169PRP.html
  > Cove Cashmere Oversized Crew Skip to main content Read our latest Sustainability Report. Right here. Sale’s now 50% off. Hide your wallet. Order by 12/23 to get
- The upside · “CCT_PLP_2026 — https://www.theupside.com/the-cambodian-childrens-trust/
  > The Cambodian Children's Trust Please note: This website includes an accessibility system. Press Control-F11 to adjust the website to people with visual disabil
- The white company · Plush Cord Boxy Henley Top — https://www.thewhitecompany.com/uk/Plush-Cord-Boxy-Henley-Top/p/A20911
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,
- The white company · Plush Cord Wide-Leg Trousers — https://www.thewhitecompany.com/uk/Plush-Cord-Wide-Leg-Trousers/p/A20912
  > The White Company - US We're sorry. The White Company is not currently able to ship orders to the United States of America If you have recently placed an order,

</details>

<details><summary>읽은 혼용률 204개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Zara | [FITTED LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/fitted-long-sleeve-t-shirt-p03641831.html?v1=596860016) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [DOUBLE-SIDED HENLEY SHIRT](https://www.zara.com/us/en/double-faced-henley-t-shirt-p01044636.html?v1=568654492) | Cotton 85% / Polyester 15% |  |
| Zara | [RAGLAN SLEEVE T-SHIRT](https://www.zara.com/us/en/raglan-t-shirt-p04174709.html?v1=605316161) | Modal 95% / Elastane 5% |  |
| Zara | [COTTON LONG SLEEVE T-SHIRT](https://www.zara.com/us/en/cotton-long-sleeve-t-shirt-p04424802.html?v1=622009989) | Cotton 48% / Modal 47% / Elastane 5% |  |
| Zara | [SHORT SLEEVE INTERLOCK T-SHIRT](https://www.zara.com/us/en/short-sleeve-interlock-t-shirt-p01044628.html?v1=548756676) | Cotton 75% / Polyester 17% / Elastane 8% |  |
| Zara | [ZA EMBROIDERED CONTRAST T-SHIRT](https://www.zara.com/us/en/za-embroidered-contrast-t-shirt-p05644149.html?v1=573514547) | Polyester 58% / Cotton 42% |  |
| Zara | [EMBROIDERED DETAIL T-SHIRT](https://www.zara.com/us/en/embroidered-za-detail-t-shirt-p05644147.html?v1=571885991) | Cotton 100% |  |
| Zara | [INTERLOCK MOCK NECK T-SHIRT](https://www.zara.com/us/en/interlock-high-neck-t-shirt-p06912630.html?v1=562504744) | Cotton 100% |  |
| Zara | [INTERLOCK BOMBER SWEATSHIRT](https://www.zara.com/us/en/interlock-bomber-sweatshirt-p02335653.html?v1=560284773) | Elastane 8% / Cotton 75% / Polyester 17% ‖ Cotton 75% / Polyester 17% / Elastane 8% | ⚠ 두 줄 |
| Zara | [SOFT SWEATSHIRT](https://www.zara.com/us/en/soft-sweatshirt-p05070625.html?v1=560150411) | Acrylic 42% / Polyester 31% / Nylon 27% |  |
| Zara | [INTERLOCK ZIP-UP SWEATSHIRT](https://www.zara.com/us/en/interlock-zip-up-sweatshirt-p02335652.html?v1=597431702) | Elastane 8% / Cotton 75% / Polyester 17% |  |
| Zara | [INTERLOCK HIGH-NECK SWEATSHIRT](https://www.zara.com/us/en/interlock-high-neck-sweatshirt-p02335651.html?v1=597431700) | Cotton 75% / Polyester 17% / Elastane 8% |  |
| Zara | [WASHED-EFFECT SWEATSHIRT](https://www.zara.com/us/en/washed-effect-sweatshirt-p03253820.html?v1=566231625) | Cotton 100% |  |
| Zara | [WASHED EFFECT TEXT SWEATSHIRT](https://www.zara.com/us/en/washed-effect-text-sweatshirt-p00085138.html?v1=582828067) | Cotton 81% / Polyester 19% |  |
| Zara | [HOODIE BOMBER JACKET](https://www.zara.com/us/en/hoodie-bomber-jacket-p08372241.html?v1=605294275) | Polyester 97% / Elastane 3% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SOFT CONTRAST-STRIPE SWEATSHIRT](https://www.zara.com/us/en/soft-contrast-stripe-sweatshirt-p05039843.html?v1=610629282) | Polyester 54% / Cotton 46% |  |
| Zara | [ZIP-UP SWEATSHIRT](https://www.zara.com/us/en/zip-up-sweatshirt-p06145111.html?v1=585051046) | Cotton 100% |  |
| Zara | [SATIN BELTED SHIRT](https://www.zara.com/us/en/satin-belted-shirt-p08030896.html?v1=622642303) | Polyester 100% |  |
| Zara | [SEQUIN FEATHER SHIRT](https://www.zara.com/us/en/sequin-feather-shirt-p02896995.html?v1=621369262) | Polyester 100% |  |
| Zara | [LIMITED EDITION STRIPED MOCK NECK SHIRT](https://www.zara.com/us/en/limited-edition-striped-high-neck-shirt-p08021037.html?v1=624403449) | Viscose 87% / Nylon 13% |  |
| Zara | [LIMITED EDITION LACE PLEATED SHIRT](https://www.zara.com/us/en/limited-edition-lace-pleated-shirt-p03085905.html?v1=624403445) | Viscose 100% |  |
| Zara | [LIMITED EDITION RUFFLE SHIRT WITH JEWEL BUTTONS](https://www.zara.com/us/en/limited-edition-jewel-button-ruffled-shirt-p04577900.html?v1=624403446) | Cotton 100% |  |
| Zara | [CHECKED BOW BLOUSE WITH LACE TRIM](https://www.zara.com/us/en/checked-blouse-with-bow-and-lace-trim-p03564173.html?v1=621489251) | Cotton 68% / Polyester 32% |  |
| Zara | [ZW COLLECTION HIGH NECK SHIRT](https://www.zara.com/us/en/zw-collection-high-collar-shirt-p04786271.html?v1=553606723) | Cotton 100% |  |
| Zara | [ZW COLLECTION FLOWY WRAP BLOUSE](https://www.zara.com/us/en/flowy-wrap-blouse-zw-collection-p04786184.html?v1=545446457) | Lyocell 88% / Polyester 12% |  |
| Zara | [SMOCKED EMBROIDERED BLOUSE](https://www.zara.com/us/en/embroidered-smocked-blouse-p04387226.html?v1=552331443) | Cotton 100% |  |
| Zara | [SCARF-EFFECT STRIPE SHIRT](https://www.zara.com/us/en/scarf-print-striped-shirt-p05029191.html?v1=553008959) | Lyocell 90% / Nylon 10% |  |
| Zara | [Z1975 DENIM CONTRAST HEM SHIRT](https://www.zara.com/us/en/z1975-denim-shirt-with-mixed-fabric-hem-p07950580.html?v1=573531529) | Cotton 100% |  |
| Zara | [STRIPED ROLLED SLEEVE SHIRT](https://www.zara.com/us/en/striped-rolled-sleeve-shirt-p05029205.html?v1=554903001) | Lyocell 90% / Nylon 10% |  |
| Zara | [ZIP DENIM SHIRT](https://www.zara.com/us/en/denim-zip-shirt-p06929265.html?v1=545561813) | Cotton 100% |  |
| Zara | [ZW COLLECTION CONTRAST STRIPE SHIRT](https://www.zara.com/us/en/zw-collection-striped-shirt-p09479247.html?v1=545436760) | Viscose 86% / Nylon 14% |  |
| Zara | [CHECK PRINT CUTOUT MINI DRESS](https://www.zara.com/us/en/checked-cutout-mini-dress-p07830777.html?v1=607628191) | Polyester 63% / Viscose 32% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [MAXI DRESS WITH OPEN BACK](https://www.zara.com/us/en/open-back-maxi-dress-p04772240.html?v1=560284704) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [LONG DRESS WITH TIE AND OPEN BACK](https://www.zara.com/us/en/long-dress-with-tie-and-open-back-p04772243.html?v1=560284717) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [ASYMMETRIC NECKLINE MIDI DRESS](https://www.zara.com/us/en/asymmetric-neckline-midi-dress-p05039482.html?v1=588003670) | Cotton 52% / Polyester 25% / Nylon 23% |  |
| Zara | [TEXTURED SLEEVELESS DRESS](https://www.zara.com/us/en/textured-sleeveless-dress-p01165795.html?v1=577296193) | Polyester 91% / Hemp 6% / Elastane 3% |  |
| Zara | [LIMITED EDITION SEQUIN HALTER DRESS](https://www.zara.com/us/en/limited-edition-sequin-halter-dress-p03085902.html?v1=624403455) | Polyester 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Zara | [SHORT FROG FASTENING DRESS](https://www.zara.com/us/en/short-frog-fastening-dress-p03666152.html?v1=545404882) | Cotton 97% / Elastane 3% |  |
| Zara | [LIMITED EDITION COMBINED BELTED DRESS](https://www.zara.com/us/en/limited-edition-combined-belted-dress-p08010018.html?v1=624403454) | Polyester 100% ‖ Nylon 100% | ⚠ 두 줄 |
| Zara | [DRAPED SEQUIN MIDI DRESS](https://www.zara.com/us/en/draped-sequin-midi-dress-p03085901.html?v1=624403453) | Polyester 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION Ruffled MIDI DRESS](https://www.zara.com/us/en/zw-collection-ruffled-midi-dress-p02252281.html?v1=550820974) | Polyester 100% |  |
| Zara | [TWISTED NECK FLARE JUMPSUIT](https://www.zara.com/us/en/twist-neck-flare-jumpsuit-p03897163.html?v1=550775796) | Polyester 100% |  |
| Zara | [TULLE WRAP MINI DRESS](https://www.zara.com/us/en/tulle-mini-wrap-dress-p03152240.html?v1=596651396) | Polyester 94% / Elastane 6% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [LINEN POLKA DOT MIDI DRESS](https://www.zara.com/us/en/linen-polka-dot-midi-dress-p07925716.html?v1=551420272) | Viscose 68% / Linen 30% / Elastane 2% |  |
| Zara | [ASYMMETRICAL FLOWY DRESS](https://www.zara.com/us/en/asymmetric-flowy-dress-p01165733.html?v1=558394755) | Polyester 96% / Elastane 4% |  |
| Zara | [CONTRAST BUTTON LACE MINI DRESS](https://www.zara.com/us/en/contrast-button-lace-mini-dress-p00387154.html?v1=578216840) | Cotton 70% / Nylon 30% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [ZW COLLECTION EMBROIDERED FRINGE DRESS](https://www.zara.com/us/en/zw-collection-embroidered-fringe-dress-p07521256.html?v1=545466081) | Viscose 100% |  |
| Zara | [LONG FUNNEL NECK DRESS](https://www.zara.com/us/en/high-neck-maxi-dress-p05039480.html?v1=600200316) | Polyester 74% / Nylon 12% / Viscose 8% / Elastane 6% |  |
| Zara | [100% LEATHER MIDI DRESS ZW COLLECTION](https://www.zara.com/us/en/100-leather-midi-dress-zw-collection-p04332244.html?v1=564200137) | Leather 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [LONG GEORGETTE SCARF STRAP DRESS](https://www.zara.com/us/en/long-georgette-scarf-strap-dress-p07768109.html?v1=555747180) | Viscose 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SASH DETAIL SLEEVELESS DRESS](https://www.zara.com/us/en/sash-detail-sleeveless-dress-p01165777.html?v1=571822428) | Viscose 55% / Polyester 44% / Elastane 1% |  |
| Zara | [DENIM-EFFECT CROSS-STRAP JUMPSUIT](https://www.zara.com/us/en/denim-effect-cross-back-jumpsuit-p06929281.html?v1=547014770) | Cotton 100% |  |
| Zara | [BOAT NECK MIDI DRESS](https://www.zara.com/us/en/boat-neck-midi-dress-p08611762.html?v1=585277859) | Polyester 76% / Viscose 20% / Elastane 4% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [DRAPED DRESS](https://www.zara.com/us/en/draped-dress-p02298711.html?v1=571554215) | Polyester 95% / Elastane 5% |  |
| Zara | [ZW COLLECTION LACE DETAIL MAXI DRESS](https://www.zara.com/us/en/zw-collection-lace-detail-maxi-dress-p05344204.html?v1=549507614) | Viscose 100% |  |
| Zara | [GATHERED MINI DRESS WITH SASH](https://www.zara.com/us/en/gathered-sash-mini-dress-p07850203.html?v1=585357965) | Polyester 95% / Elastane 5% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN MIDI DRESS WITH OPENING](https://www.zara.com/us/en/satin-midi-dress-with-opening-p07853332.html?v1=553965393) | Polyester 100% |  |
| Zara | [STRIPED BELTED MIDI SHIRT DRESS](https://www.zara.com/us/en/striped-belted-midi-shirt-dress-p05029215.html?v1=557371200) | Lyocell 90% / Nylon 10% |  |
| Zara | [STRUCTURED MIDI DRESS](https://www.zara.com/us/en/structured-midi-dress-p01528706.html?v1=598199916) | Polyester 49% / Cotton 48% / Elastane 3% |  |
| Zara | [SHORT JACQUARD DRESS](https://www.zara.com/us/en/short-jacquard-dress-p07002511.html?v1=557407433) | Cotton 57% / Polyester 41% / Elastane 2% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [STRIPED BELTED MIDI DRESS](https://www.zara.com/us/en/striped-belted-midi-dress-p07933537.html?v1=564615822) | Modal 73% / Viscose 14% / Nylon 13% |  |
| Zara | [ZW COLLECTION LONG DRESS](https://www.zara.com/us/en/zw-collection-maxi-dress-p01758242.html?v1=560292069) | Polyester 100% |  |
| Zara | [VOLUMEN-SLEEVE MINI DRESS](https://www.zara.com/us/en/voluminous-sleeve-short-dress-p04344622.html?v1=561627923) | Polyester 100% |  |
| Zara | [POLKA DOT MIDI DRESS WITH SHOULDER PADS](https://www.zara.com/us/en/polka-dot-midi-dress-with-shoulder-pads-p03897160.html?v1=547842979) | Polyester 92% / Elastane 8% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SATIN JUMPSUIT WITH SHOULDER FROG FASTENING](https://www.zara.com/us/en/satin-jumpsuit-with-shoulder-frog-fastening-p07630481.html?v1=560306378) | Polyester 100% |  |
| Zara | [FLOWY LONG JUMPSUIT](https://www.zara.com/us/en/flowy-long-jumpsuit-p06929286.html?v1=545470470) | Lyocell 65% / Cotton 35% |  |
| Zara | [POPLIN GODET MIDI DRESS](https://www.zara.com/us/en/poplin-godet-midi-dress-p03067235.html?v1=548237527) | Cotton 97% / Elastane 3% |  |
| Zara | [FROG FASTENING MINI DRESS](https://www.zara.com/us/en/frog-fastening-mini-dress-p07904115.html?v1=549529912) | Cotton 100% |  |
| Zara | [MINI FROG FASTENING DRESS](https://www.zara.com/us/en/frog-fastening-mini-dress-p07265541.html?v1=545446567) | Cotton 48% / Polyester 43% / Elastane 9% |  |
| Zara | [GATHERED MAXI DRESS](https://www.zara.com/us/en/gathered-maxi-dress-p03641867.html?v1=578264928) | Nylon 82% / Elastane 18% |  |
| Zara | [STRIPED BUTTON MINI DRESS](https://www.zara.com/us/en/striped-button-mini-dress-p03067223.html?v1=548237588) | Cotton 88% / Linen 12% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SHIMMER MINI DRESS](https://www.zara.com/us/en/shimmer-mini-dress-p01067453.html?v1=568283195) | Polyester 95% / Elastane 5% |  |
| Zara | [ASYMMETRICAL HEM JUMPSUIT](https://www.zara.com/us/en/asymmetrical-hem-jumpsuit-p08852741.html?v1=559736438) | Viscose 75% / Nylon 25% |  |
| Zara | [FLORAL PRINT HALTER MINI DRESS](https://www.zara.com/us/en/floral-print-halter-mini-dress-p07845289.html?v1=548172238) | Polyester 100% ‖ Viscose 100% | ⚠ 두 줄 |
| Zara | [HALTER FROG FASTENING DRESS](https://www.zara.com/us/en/halter-neck-frog-fastening-dress-p07921678.html?v1=552339486) | Viscose 80% / Nylon 20% |  |
| Zara | [LINEN MIDI HALTER DRESS](https://www.zara.com/us/en/linen-halter-midi-dress-p07004709.html?v1=555525994) | Linen 52% / Viscose 48% |  |
| Zara | [SHOULDER PAD SEAM DETAIL MINI DRESS](https://www.zara.com/us/en/shoulder-pad-seamed-mini-dress-p07825444.html?v1=589395262) | Polyester 90% / Elastane 10% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [CONTRAST TRIM KNIT DRESS](https://www.zara.com/us/en/contrast-trim-knit-dress-p02142352.html?v1=594657683) | Viscose 44% / Nylon 38% / Polyester 18% |  |
| Zara | [ZW COLLECTION SEQUIN LONG DRESS](https://www.zara.com/us/en/zw-collection-long-sequin-dress-p02488203.html?v1=585339465) | Polyester 100% |  |
| Zara | [RUFFLE MINI DRESS](https://www.zara.com/us/en/ruffle-mini-dress-p07890777.html?v1=589248306) | Polyester 92% / Elastane 8% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [SHORT FLORAL JACQUARD BOW DRESS](https://www.zara.com/us/en/floral-jacquard-bow-short-dress-p02157235.html?v1=575940121) | Polyester 83% / Nylon 17% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [LACE BOW MINI DRESS](https://www.zara.com/us/en/lace-bow-mini-dress-p03897191.html?v1=580816800) | Polyester 100% |  |
| Zara | [POLKA DOT MIDI DRESS](https://www.zara.com/us/en/polka-dot-midi-dress-p07198297.html?v1=578179761) | Viscose 90% / Linen 10% |  |
| Zara | [MIDI SLEEVELESS DRESS](https://www.zara.com/us/en/midi-sleeveless-dress-p08372290.html?v1=558526195) | Polyester 93% / Elastane 7% ‖ Polyester 100% | ⚠ 두 줄 |
| Zara | [CROSSOVER MIDI STRAP DRESS](https://www.zara.com/us/en/faux-wrap-midi-dress-p04661258.html?v1=617126205) | Polyester 98% / Elastane 2% |  |
| Zara | [ZW COLLECTION WIDE-LEG PANTS](https://www.zara.com/us/en/zw-collection-wide-leg-pants-p04344242.html?v1=623449606) | Polyester 68% / Viscose 24% / Wool 4% / Elastane 4% |  |
| Zara | [ZW COLLECTION PINSTRIPE PLEATED WAISTBAND PANTS](https://www.zara.com/us/en/zw-collection-waistband-pleated-pants-p02015312.html?v1=621589225) | Polyester 62% / Viscose 33% / Elastane 5% |  |
| Zara | [LIMITED EDITION SEQUIN PLEATED PANTS](https://www.zara.com/us/en/limited-edition-sequined-pleated-pants-p08016896.html?v1=624403457) | Wool 82% / Nylon 18% |  |
| Zara | [VELVET LIMITED EDITION PANTS](https://www.zara.com/us/en/velvet-limited-edition-pants-p05854905.html?v1=624403458) | Cotton 100% |  |
| Zara | [LIMITED EDITION STRAIGHT-LEG SEAM DETAIL PANTS](https://www.zara.com/us/en/limited-edition-straight-leg-pants-with-seam-detail-p08039034.html?v1=624403462) | Polyester 69% / Viscose 30% / Elastane 1% |  |
| Zara | [LIMITED EDITION STRIPED WIDE-LEG PLEATED PANTS](https://www.zara.com/us/en/limited-edition-pleated-striped-wide-leg-pants-p08015007.html?v1=624403456) | Linen 60% / Wool 40% |  |
| Zara | [STRIPED STRAIGHT-LEG PANTS](https://www.zara.com/us/en/striped-straight-leg-pants-p07952138.html?v1=566912041) | Cotton 74% / Polyester 25% |  |
| Zara | [LIMITED EDITION CONTRAST JACQUARD PANTS](https://www.zara.com/us/en/limited-edition-combined-jacquard-pants-p08013026.html?v1=624403460) | Polyester 70% / Viscose 30% |  |
| Zara | [BLOOMER PANTS](https://www.zara.com/us/en/bloomer-pants-p05039468.html?v1=565316580) | Polyester 76% / Nylon 11% / Viscose 8% / Elastane 5% |  |
| Zara | [STRAIGHT-LEG TRIM PANTS](https://www.zara.com/us/en/straight-leg-trimmed-pants-p07992141.html?v1=577798976) | Cotton 70% / Polyester 30% |  |
| Zara | [STRUCTURED STRAIGHT PANTS](https://www.zara.com/us/en/straight-structured-pants-p07986647.html?v1=576273317) | Polyester 41% / Cotton 39% / Acrylic 18% |  |
| Zara | [CROPPED WIDE-LEG PANTS](https://www.zara.com/us/en/cropped-wide-leg-pants-p05644134.html?v1=555526103) | Cotton 92% / Elastane 8% |  |
| Zara | [WIDE LEG PANTS](https://www.zara.com/us/en/wide-leg-pants-p05039642.html?v1=553260085) | Cotton 55% / Polyester 43% / Elastane 2% |  |
| Zara | [LINEN BARREL PANTS](https://www.zara.com/us/en/linen-barrel-pants-p04387086.html?v1=545446545) | Linen 51% / Viscose 49% |  |
| Zara | [SOFT SEAM PANTS](https://www.zara.com/us/en/soft-stitch-crease-pants-p05039668.html?v1=564609960) | Viscose 47% / Polyester 31% / Nylon 22% |  |
| Zara | [CAPRI PANTS](https://www.zara.com/us/en/capri-pants-p01528801.html?v1=557436708) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [SOFT POCKET PANTS](https://www.zara.com/us/en/soft-pocket-pants-p05584697.html?v1=589443572) | Viscose 75% / Polyester 18% / Elastane 7% |  |
| Zara | [STRAIGHT LEG PANTS](https://www.zara.com/us/en/straight-leg-pants-p05584453.html?v1=555020303) | Viscose 63% / Nylon 37% |  |
| Zara | [INTERLOCK TAPERED PANTS](https://www.zara.com/us/en/interlock-tapered-pants-p00264702.html?v1=551788978) | Cotton 94% / Elastane 6% |  |
| Zara | [SOFT PANTS](https://www.zara.com/us/en/soft-pants-p05067678.html?v1=586110236) | Polyester 79% / Viscose 21% |  |
| Zara | [FROG FASTENING CAPRI PANTS](https://www.zara.com/us/en/frog-fastening-capri-pants-p05584636.html?v1=590145109) | Polyester 77% / Nylon 20% / Elastane 3% |  |
| Zara | [STUDDED PANTS](https://www.zara.com/us/en/studded-pants-p04770816.html?v1=576273359) | Polyester 65% / Viscose 31% / Elastane 4% |  |
| Zara | [LOW-RISE ANKLE-LENGTH PANTS](https://www.zara.com/us/en/low-rise-ankle-length-pants-p08073242.html?v1=594137400) | Polyester 69% / Viscose 29% / Elastane 2% |  |
| Zara | [TECHNICAL VOLUME SIDE-STRIPE PANTS](https://www.zara.com/us/en/technical-volume-side-stripe-pants-p05070465.html?v1=593310437) | Nylon 100% |  |
| Zara | [TECHNICAL SIDE STRIPE PANTS](https://www.zara.com/us/en/technical-side-stripe-pants-p05070464.html?v1=573527376) | Nylon 100% |  |
| Zara | [ZW COLLECTION LINEN BLEND PLEATED PANTS](https://www.zara.com/us/en/zw-collection-linen-blend-pleated-pants-p03736244.html?v1=545461624) | Nylon 52% / Cotton 48% | ⚠ 이름에 linen, 혼용률에 없음 |
| Zara | [CAPRI LEGGINGS WITH SIDE BANDS](https://www.zara.com/us/en/capri-leggings-with-side-stripes-p01131815.html?v1=550434332) | Cotton 92% / Elastane 8% |  |
| Zara | [ZW COLLECTION STRAIGHT-LEG PANTS](https://www.zara.com/us/en/zw-collection-straight-leg-pants-p04043261.html?v1=551527388) | Cotton 100% |  |
| Zara | [ZW COLLECTION PLEATED BALLOON PANTS](https://www.zara.com/us/en/zw-collection-pleated-balloon-pants-p02007202.html?v1=562486208) | Polyester 100% |  |
| Zara | [STRAIGHT-LEG COTTON PANTS](https://www.zara.com/us/en/straight-leg-cotton-pants-p04174630.html?v1=547392327) | Cotton 100% |  |
| Zara | [BALLOON PANTS](https://www.zara.com/us/en/balloon-pants-p08417806.html?v1=562710414) | Cotton 100% |  |
| Zara | [WIDE-LEG WAFFLE PANTS](https://www.zara.com/us/en/waffle-wide-leg-pants-p04174834.html?v1=568029279) | Cotton 100% |  |
| Zara | [STRAIGHT FIT BUTTON PANTS](https://www.zara.com/us/en/straight-fit-button-pants-p07841344.html?v1=580456307) | Polyester 94% / Elastane 6% |  |
| Zara | [WASHED FLEECE PANTS](https://www.zara.com/us/en/washed-effect-fleece-pants-p03253822.html?v1=566231626) | Cotton 100% |  |
| Zara | [WIDE LEG PANTS](https://www.zara.com/us/en/wide-leg-pants-p00858765.html?v1=550824460) | Lyocell 67% / Cotton 33% |  |
| J crew | [MQ384](https://www.jcrew.com/m/womens/categories/clothing/dresses-and-jumpsuits/petite-column-slip-dress-in-pearl-embellished-double-faced-satin/MQ384) | Viscose 100% |  |
| Reformation | [Acacia Top - Black](https://www.thereformation.com/products/acacia-top/1320743BLK.html) | Nylon 100% |  |
| Reformation | [Santino Knit Top - Black](https://www.thereformation.com/products/santino-knit-top/1319488BLK.html) | Cotton 88% / Elastane 12% |  |
| Reformation | [Veya Silk Top - Almond](https://www.thereformation.com/products/veya-silk-top/1319462ALO.html) | Silk 100% |  |
| Reformation | [Eli Oversized Shirt - Sheer Grey](https://www.thereformation.com/products/eli-oversized-shirt/1316192SGQ.html) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Asher Oversized Long Sleeve Tee - Sayulita Stripe](https://www.thereformation.com/products/asher-oversized-long-sleeve-tee/1316459SVY.html) | Cotton 100% |  |
| Reformation | [Wren Oversized Long Sleeve Tee - Heather Grey](https://www.thereformation.com/products/wren-oversized-long-sleeve-tee/1321048HTR.html) | Cotton 60% / Lyocell 40% |  |
| Reformation | [Eli Oversized Shirt - Sheer Purple](https://www.thereformation.com/products/eli-oversized-shirt/1316192SHQ.html) | Lyocell 84% / Polyester 16% |  |
| Reformation | [Lux Ribbed Merino T-Shirt - Jade Green Ether Double Stripe](https://www.thereformation.com/products/lux-ribbed-merino-t-shirt/1321294JGE.html) | Wool 100% |  |
| Reformation | [Hug Sweater](https://www.thereformation.com/products/hug-sweater/1320844ULT.html) | Cashmere 100% |  |
| Reformation | [Ailany Dress - Crushed Violet](https://www.thereformation.com/products/ailany-dress/1319572CUV.html) | Viscose 100% |  |
| Reformation | [Dalani Dress - Danube](https://www.thereformation.com/products/dalani-dress/1321147DAN.html) | Viscose 100% |  |
| Reformation | [Maelani Dress - Fior Di Latte](https://www.thereformation.com/products/maelani-dress/1320580FDL.html) | Viscose 100% |  |
| Reformation | [Alice Velvet Dress - Black](https://www.thereformation.com/products/alice-velvet-dress/1320929BLK.html) | Viscose 78% / Nylon 22% |  |
| Reformation | [Allissa Dress - Boysenberry](https://www.thereformation.com/products/allissa-dress/1320475BSN.html) | Viscose 100% |  |
| Reformation | [Gale Linen Mid Rise Short Pant - Chili Mango](https://www.thereformation.com/products/gale-linen-mid-rise-short-pant/1320000CMG.html) | Linen 100% |  |
| The upside | [MARLIN SHORT - AMAZON [USW127166]](https://www.theupside.com/marlin-short-amazon-usw127166/) | Lyocell 59% / Linen 23% / Cotton 18% |  |
| Gap | [Eyelet Seamed Drop-Waist Maxi Dress](https://www.gap.com/browse/product.do?pid=878164002) | Cotton 100% |  |
| Gap | [Adult Heavyweight Oversized Hoodie](https://www.gap.com/browse/product.do?pid=821270342) | Cotton 86% / Polyester 14% |  |
| Gap | [Adult Heavyweight Oversized Hoodie](https://www.gap.com/browse/product.do?pid=821270352) | Cotton 86% / Polyester 14% |  |
| Gap | [Mixed Media Maxi Dress](https://www.gap.com/browse/product.do?pid=877395002) | Viscose 100% |  |
| Athleta | [Forever Fleece Colorblock Wide Leg](https://athleta.gap.com/browse/product.do?pid=1184252022) | Cotton 75% / Polyester 19% / Elastane 6% |  |
| Athleta | [Favorite Cotton Classic Top](https://athleta.gap.com/browse/product.do?pid=1175605112) | Cotton 100% |  |
| Banana Republic | [Luxe Wool-Blend Tie-Scarf Turtleneck](https://bananarepublic.gap.com/browse/product.do?pid=1186882002) | Viscose 66% / Wool 29% / Elastane 5% |  |
| Banana Republic | [Cotton Pleated-Waist Top](https://bananarepublic.gap.com/browse/product.do?pid=1180193002) | Cotton 100% |  |
| Banana Republic | [Vintage Cotton Ruched-Side Tank](https://bananarepublic.gap.com/browse/product.do?pid=873014022) | Cotton 100% |  |
| Banana Republic | [Lightweight Cotton Ruched-Shoulder Shirt](https://bananarepublic.gap.com/browse/product.do?pid=899577002) | Cotton 100% |  |
| Banana Republic | [Jersey + Taffeta Halter Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1189463022) | Nylon 94% / Elastane 6% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Jersey + Taffeta Turtleneck Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180132012) | Viscose 51% / Nylon 42% / Elastane 7% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Jersey + Taffeta Halter Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1189463012) | Nylon 94% / Elastane 6% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Mesh Long-Sleeve Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180120052) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [Layered Georgette Ruffle Midi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180138012) | Viscose 100% ‖ Viscose 96% / Elastane 4% | ⚠ 두 줄 |
| Banana Republic | [Stretch-Satin Flutter-Sleeve Midi Dress](https://bananarepublic.gap.com/browse/product.do?pid=909592012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Jacquard Ruffle-Neck Peasant Dress](https://bananarepublic.gap.com/browse/product.do?pid=1182105042) | Viscose 85% / Nylon 15% |  |
| Banana Republic | [Mesh Tie-Neck Maxi Dress](https://bananarepublic.gap.com/browse/product.do?pid=1180126022) | Nylon 100% ‖ Polyester 100% | ⚠ 두 줄 |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Italian Wool](https://bananarepublic.gap.com/browse/product.do?pid=1188384012) | Wool 98% / Elastane 2% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Italian Flannel](https://bananarepublic.gap.com/browse/product.do?pid=1183114002) | Wool 41% / Polyester 29% / Viscose 29% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Italian Flannel](https://bananarepublic.gap.com/browse/product.do?pid=1183114012) | Wool 41% / Polyester 29% / Viscose 29% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Italian Flannel](https://bananarepublic.gap.com/browse/product.do?pid=1183114022) | Wool 41% / Polyester 29% / Viscose 29% / Elastane 1% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Italian Wool](https://bananarepublic.gap.com/browse/product.do?pid=1188384002) | Wool 98% / Elastane 2% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311002) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Italian Wool](https://bananarepublic.gap.com/browse/product.do?pid=1188384022) | Wool 98% / Elastane 2% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [The Studio Wide-Leg Drawstring Pant in Stretch-Satin](https://bananarepublic.gap.com/browse/product.do?pid=1180311022) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Corduroy](https://bananarepublic.gap.com/browse/product.do?pid=1180265012) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Corduroy](https://bananarepublic.gap.com/browse/product.do?pid=1180265002) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Corduroy](https://bananarepublic.gap.com/browse/product.do?pid=1180265022) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [High-Rise Italian Lightweight Wool Culotte](https://bananarepublic.gap.com/browse/product.do?pid=915759022) | Wool 98% / Elastane 2% |  |
| Banana Republic | [High-Rise Wool-Blend Culotte](https://bananarepublic.gap.com/browse/product.do?pid=1182783002) | Wool 53% / Polyester 43% / Elastane 4% |  |
| Banana Republic | [High-Rise Ponte Culotte](https://bananarepublic.gap.com/browse/product.do?pid=1180310022) | Viscose 66% / Nylon 29% / Elastane 5% |  |
| Banana Republic | [Mid-Rise Wide-Leg Italian Lightweight Wool Pant](https://bananarepublic.gap.com/browse/product.do?pid=1189257002) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Wide-Leg Italian Lightweight Wool Pant](https://bananarepublic.gap.com/browse/product.do?pid=1189257012) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Wide-Leg Italian Lightweight Wool Pant](https://bananarepublic.gap.com/browse/product.do?pid=1189257022) | Wool 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Wide-Leg Wool-Blend Pant](https://bananarepublic.gap.com/browse/product.do?pid=1189258002) | Wool 53% / Polyester 43% / Elastane 4% |  |
| Banana Republic | [High-Rise Suede Culotte](https://bananarepublic.gap.com/browse/product.do?pid=911469002) | Viscose 58% / Cotton 42% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473152) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473162) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473182) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [High-Rise Ponte Culotte](https://bananarepublic.gap.com/browse/product.do?pid=1180310012) | Viscose 66% / Nylon 29% / Elastane 5% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473122) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473082) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [High-Rise Wide-Leg Drapey Ponte Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=875490022) | Viscose 68% / Nylon 28% / Elastane 4% |  |
| Banana Republic | [Mid-Rise Pull-On Italian Flannel Pant](https://bananarepublic.gap.com/browse/product.do?pid=603857012) | Wool 41% / Polyester 29% / Viscose 29% / Elastane 1% |  |
| Banana Republic | [The Everyday Wide-Leg Pant in Tencel™-Cotton](https://bananarepublic.gap.com/browse/product.do?pid=713473002) | Lyocell 60% / Cotton 40% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180271072) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Merino Wool-Cotton Barrel Sweater Pant](https://bananarepublic.gap.com/browse/product.do?pid=1183113012) | Wool 55% / Cotton 45% |  |
| Banana Republic | [Flannel Balloon Pant](https://bananarepublic.gap.com/browse/product.do?pid=1193766002) | Wool 53% / Polyester 43% / Elastane 4% |  |
| Banana Republic | [Merino Wool-Cotton Barrel Sweater Pant](https://bananarepublic.gap.com/browse/product.do?pid=1183113002) | Wool 55% / Cotton 45% |  |
| Banana Republic | [Stretch-Satin Balloon Cargo Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180268002) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Stretch-Satin Balloon Cargo Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180268012) | Viscose 99% / Elastane 1% |  |
| Banana Republic | [Mid-Rise Relaxed Corduroy Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180270002) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Mid-Rise Relaxed Corduroy Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180270022) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [High-Rise Corduroy Barrel Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180273002) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Mid-Rise Relaxed Corduroy Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180270032) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [High-Rise Corduroy Barrel Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180273012) | Cotton 99% / Elastane 1% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180271022) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180271002) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=1180271032) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=893911002) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=893911012) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=893911032) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Mid-Rise Relaxed Painter Pull-On Pant](https://bananarepublic.gap.com/browse/product.do?pid=893911022) | Cotton 98% / Elastane 2% |  |
| Banana Republic | [Ultra High-Rise Modern Straight City Stretch Pant](https://bananarepublic.gap.com/browse/product.do?pid=713498052) | Viscose 92% / Elastane 8% |  |
| Banana Republic | [Boyfriend Italian Tweed Pant](https://bananarepublic.gap.com/browse/product.do?pid=1183065002) | Wool 87% / Nylon 11% ‖ Cotton 100% | ⚠ 두 줄 |

</details>

## KV 쓰기 (이번 실행)

- — 보낸 저장 요청 17 · KV put 17 (오버레이 9 · 상세 8) · 같아서 안 보냄 0 · 미룸 0 · 실패 0 · 이 실행에 허용된 몫 465
