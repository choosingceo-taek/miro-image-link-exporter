# 혼용률 보강 — 진짜 크롬 (2026-11-29 23:58Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 300개 · **채움 46개** (15%)
- (저장하지 않음 — DRY 실행)

- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Anthropologie | firefox | 269 | 30 | **0** | 0 | 0 | 30 | 0 |
| Garnet hill | firefox | 108 | 30 | **0** | 0 | 4 | 26 | 0 |
| Joules | firefox | 443 | 30 | **0** | 0 | 0 | 30 | 0 |
| Massimo Dutti | playwright | 622 | 30 | **0** | 0 | 0 | 30 | 0 |
| Oysho | firefox | 456 | 30 | **30** | 0 | 0 | 0 | 0 |
| Patagonia | firefox | 168 | 30 | **16** | 0 | 14 | 0 | 0 |
| Lululemon | firefox | 479 | 30 | **0** | 0 | 0 | 30 | 0 |
| WHBM | playwright | 459 | 30 | **0** | 0 | 0 | 30 | 0 |
| H&M | firefox | 744 | 30 | **0** | 0 | 0 | 30 | 0 |
| Zara | playwright | 499 | 30 | **0** | 0 | 0 | 30 | 0 |

껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.

차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는
사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면
더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.

<details><summary>껍데기로 센 페이지 예 12개(제목 + 화면 글 앞부분)</summary>

- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/cashmere-gifts/
  > Cashmere Gifts Skip to content Skip to footer Garnet hill logo submit Search
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-for-him/
  > Holiday & Christmas Gifts for Men Skip to content Skip to footer Garnet hill logo submit Search
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-under-100/
  > Gifts Under $100 Skip to content Skip to footer Garnet hill logo submit Search
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-for-her/
  > Holiday & Christmas Gifts for Her Skip to content Skip to footer Garnet hill logo submit Search
- Patagonia · W's Capilene® Cool Daily Shirt - Fitz Roy Nimbus in Berry Fi — https://www.patagonia.com/product/womens-capilene-cool-daily-shirt-fitz-roy-nimbus/45486.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Long-Sleeved Capilene® Cool Daily Shirt - Boardshort Log — https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-boardshort-logo/45465.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Capilene® Cool Daily Shirt in Berry Fig - Light Berry Fi — https://www.patagonia.com/product/womens-capilene-cool-daily-shirt/45226.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Capilene® Cool Merino-Blend Shirt in Moonrise Taupe — https://www.patagonia.com/product/womens-capilene-cool-merino-blend-shirt/44580.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Long-Sleeved Capilene® Cool Daily Shirt - Fitz Roy Trout — https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-fitz-roy-trout/45459.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Work Pocket Tee in Canyon Brown — https://www.patagonia.com/product/womens-work-pocket-tee/53415.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Capilene® Cool Daily Shirt - Boardshort Logo in Cinnamon — https://www.patagonia.com/product/womens-capilene-cool-daily-shirt-boardshort-logo/45489.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 
- Patagonia · W's Capilene® Cool Trail Shirt - Stratapeaks in Cover Green — https://www.patagonia.com/product/womens-capilene-cool-trail-shirt-stratapeaks/23726.html
  > Patagonia Outdoor Clothing & Gear Patagonia We’re working on it. System maintenance is in progress. We’ve got our hands full at the moment, but we should be up 

</details>

<details><summary>읽은 혼용률 46개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Oysho | [Extra-fine regular-fit lyocell-blend t-shirt](https://www.oysho.com/gb/extrafine-regularfit-lyocellblend-tshirt-l37581348) | Lyocell 69% / Cotton 31% |  |
| Oysho | [Brushed relaxed long-sleeved T-shirt](https://www.oysho.com/gb/brushed-relaxed-longsleeved-tshirt-l37573352) | Cotton 54% / Polyester 39% / Elastane 7% |  |
| Oysho | [Base layers long-sleeved lyocell blend t-shirt](https://www.oysho.com/gb/base-layers-longsleeved-lyocell-blend-tshirt-l37571632) | Lyocell 67% / Nylon 26% / Wool 7% |  |
| Oysho | [Thermal t-shirt base layer knit colour-block](https://www.oysho.com/gb/thermal-tshirt-base-layer-knit-colourblock-l36005795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [T-shirt thermal base layer knit braids](https://www.oysho.com/gb/tshirt-thermal-base-layer-knit-braids-l36027795) | Acrylic 50% / Polyester 30% / Nylon 20% |  |
| Oysho | [Thermal base layer knit striped t-shirt](https://www.oysho.com/gb/thermal-base-layer-knit-striped-tshirt-l36009795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Thermal t-shirt base layer knit rib jacquard](https://www.oysho.com/gb/thermal-tshirt-base-layer-knit-rib-jacquard-l36013795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Thermal base layer structured knit t-shirt](https://www.oysho.com/gb/thermal-base-layer-structured-knit-tshirt-l36007795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Thermal t-shirt base layer knit rib](https://www.oysho.com/gb/thermal-tshirt-base-layer-knit-rib-l36016795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Long-sleeve crew neck t-shirt set with a geometric print in shades of ](https://www.oysho.com/gb/base-layer-highneck-herringbone-tshirt-l37565892) | Polyester 94% / Elastane 6% ‖ Elastane 6% / Polyester 94% | ⚠ 두 줄 |
| Oysho | [Thermal base layer knit jacquard t-shirt](https://www.oysho.com/gb/thermal-base-layer-knit-jacquard-tshirt-l36029795) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Close-up of a gray knit beanie and a dark gray ribbed turtleneck sweat](https://www.oysho.com/gb/thermal-base-layer-tshirt-with-high-neck-and-striped-print-l30249846) | Polyester 90% / Elastane 10% |  |
| Oysho | [Looney Tunes™ 100% cotton t-shirt](https://www.oysho.com/gb/looney-tunesTM-100-cotton-tshirt-l37143350) | Cotton 100% |  |
| Oysho | [Long-sleeve T-shirt set in ecru with a high neck and a front zipper, p](https://www.oysho.com/gb/tshirt-thermal-base-layer-half-zip-l30231895) | Polyester 90% / Elastane 10% |  |
| Oysho | [Dark brown sleeveless shirt set with a stand collar, front zipper clos](https://www.oysho.com/gb/technical-sleeveless-tshirt-with-half-zip-l35416290) | Polyester 88% / Elastane 12% ‖ Elastane 12% / Polyester 88% | ⚠ 두 줄 |
| Oysho | [Long-sleeve T-shirt set in burgundy with a crisscross back and a teard](https://www.oysho.com/gb/longsleeved-crossoverback-modalblend-tshirt-l37598374) | Modal 65% / Polyester 35% |  |
| Oysho | [White long-sleeve T-shirt set with a crew neck and matching fitted whi](https://www.oysho.com/gb/seamless-base-layers-tshirt-l30216842) | Nylon 91% / Elastane 9% |  |
| Oysho | [Front view of a black ski jacket with a high collar, a central zipper,](https://www.oysho.com/gb/c0p246217181.html) | Polyester 63% / Acrylic 27% / Nylon 10% ‖ Acrylic 27% / Polyester 63% / Nylon 10% | ⚠ 두 줄 |
| Oysho | [Long-sleeve shirt set with a high neck in ecru with black horizontal s](https://www.oysho.com/gb/tshirt-seamless-base-layer-jacquard-rib-l37576842) | Nylon 48% / Viscose 30% / Acrylic 12% / Polyester 8% / Elastane 2% |  |
| Oysho | [Set consisting of a white long-sleeve crew-neck T-shirt, an open dark ](https://www.oysho.com/gb/fitted-longsleeve-cotton-blend-rib-tshirt-l36047359) | Cotton 96% / Elastane 4% |  |
| Oysho | [Set consisting of a black short-sleeve crew-neck T-shirt, a plaid shir](https://www.oysho.com/gb/boxy-shortsleeved-cotton-blend-tshirt-l35409169) | Cotton 95% / Elastane 5% |  |
| Oysho | [Brown cap, white vest, plum striped long-sleeve t-shirt, black shorts,](https://www.oysho.com/gb/boxy-striped-cotton-blend-longsleeved-tshirt-l36039605) | Cotton 95% / Elastane 5% |  |
| Oysho | [Navy blue short-sleeved striped t-shirt set, gray drawstring pants, st](https://www.oysho.com/gb/striped-boxy-cotton-blend-shortsleeved-tshirt-l37130169) | Cotton 95% / Elastane 5% |  |
| Oysho | [Black short-sleeved crew-neck T-shirt with a rounded hem, black leggin](https://www.oysho.com/gb/modal-blend-shortsleeved-tshirt-with-rounded-back-hem-l30638555) | Modal 65% / Polyester 35% |  |
| Oysho | [White long-sleeve T-shirt with thumbholes, green vest with front pocke](https://www.oysho.com/gb/regular-fit-longsleeve-cottonblend-tshirt-l35456946) | Cotton 95% / Elastane 5% |  |
| Oysho | [Set of red and white striped long-sleeve shirts, high-neck base layer,](https://www.oysho.com/gb/relaxed-long-sleeve-cotton-blend-striped-tshirt-l37570330) | Cotton 99% / Elastane 1% |  |
| Oysho | [Relaxed long-sleeved cotton-blend striped t-shirt](https://www.oysho.com/gb/relaxed-longsleeved-cottonblend-striped-tshirt-l37553620) | Cotton 80% / Polyester 17% / Elastane 3% |  |
| Oysho | [Relaxed long-sleeved cotton-blend striped t-shirt](https://www.oysho.com/gb/relaxed-longsleeved-cottonblend-striped-tshirt-l37556620) | Cotton 62% / Polyester 37% / Elastane 1% |  |
| Oysho | [Long sleeve relaxed cotton blend striped t-shirt](https://www.oysho.com/gb/long-sleeve-relaxed-cotton-blend-striped-tshirt-l37555620) | Cotton 95% / Elastane 5% ‖ Elastane 5% / Cotton 95% | ⚠ 두 줄 |
| Oysho | [Light gray long-sleeve T-shirt set with black stripes, brown elastic-w](https://www.oysho.com/gb/relaxed-longsleeved-cottonblend-striped-tshirt-l36048102) | Cotton 95% / Elastane 5% ‖ Elastane 5% / Cotton 95% | ⚠ 두 줄 |
| Patagonia | [W's Long-Sleeved Capilene® Cool Daily Shirt in Smolder Blue - Light Sm](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt/45186.html) | Polyester 100% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Sun Shirt in Vellum Green - Light Vell](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-sun-shirt/44795.html) | Polyester 100% |  |
| Patagonia | [W's '95 Oval Logo Oversized T-Shirt in Diver Blue](https://www.patagonia.com/product/womens-95-oval-logo-oversized-t-shirt/37870.html) | Cotton 100% |  |
| Patagonia | [W's Hut Tripper Skyline Oversized T-Shirt in Amaranth Pink](https://www.patagonia.com/product/womens-hut-tripper-skyline-oversized-t-shirt/37902.html) | Cotton 100% |  |
| Patagonia | [W's Capilene® Cool Ultra Shirt in Pumice - Dyno White X-Dye](https://www.patagonia.com/product/womens-capilene-cool-ultra-shirt/44720.html) | Polyester 100% |  |
| Patagonia | [W's Great Waves Ringer Tee in Lynx Tan](https://www.patagonia.com/product/womens-great-waves-ringer-tee/37864.html) | Cotton 100% |  |
| Patagonia | [W's Nature's Pace Oversized T-Shirt in Cover Green](https://www.patagonia.com/product/womens-natures-pace-oversized-t-shirt/37903.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved Hut Tripper Easy-Cut T-Shirt in Weathered Stone](https://www.patagonia.com/product/womens-long-sleeved-hut-tripper-easy-cut-t-shirt/37906.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Sun Shirt - Peak Visions in Fuzzy Mauv](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-sun-shirt-peak-visions/44935.html) | Polyester 100% |  |
| Patagonia | [W's Trail Harbor Tee in Birch White](https://www.patagonia.com/product/womens-trail-harbor-tee/42060.html) | Hemp 55% / Cotton 45% |  |
| Patagonia | [W's Long-Sleeved Water People Banner Easy-Cut T-Shirt in Summit Blue](https://www.patagonia.com/product/womens-long-sleeved-water-people-banner-easy-cut-t-shirt/37861.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved P-6 Logo Responsibili-Tee® in Dried Mango](https://www.patagonia.com/product/womens-long-sleeved-p-6-logo-responsibili-tee/37603.html) | Cotton 50% / Polyester 50% |  |
| Patagonia | [W's Capilene® Cool Trail Shirt in Berry Fig](https://www.patagonia.com/product/womens-capilene-cool-trail-shirt/24503.html) | Polyester 85% / Lyocell 15% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Daily Shirt - Fitz Roy Nimbus in Canop](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-fitz-roy-nimbus/45462.html) | Polyester 100% |  |
| Patagonia | [W's Fitz Roy Foothills Ringer Tee in Undyed Natural](https://www.patagonia.com/product/womens-fitz-roy-foothills-ringer-tee/37899.html) | Cotton 100% |  |
| Patagonia | [W's Capilene® Cool Daily Shirt - Cloud Crag in Vellum Green](https://www.patagonia.com/product/womens-capilene-cool-daily-shirt-cloud-crag/45485.html) | Polyester 100% |  |

</details>

## KV 쓰기 (이번 실행)

- [STORE=0] — 실제로 보낸 저장 요청 0 · KV put 0 · 저장했다면 요청 4(put 4)
