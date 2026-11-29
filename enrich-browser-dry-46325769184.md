# 혼용률 보강 — 진짜 크롬 (2026-11-29 23:56Z)

평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.

- 시도 300개 · **채움 20개** (7%)
- (저장하지 않음 — DRY 실행)

- 엔진: auto (크롬 차단 이력이 있는 브랜드는 firefox)

| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Anthropologie | firefox | 269 | 30 | **0** | 0 | 0 | 30 | 0 |
| Garnet hill | firefox | 108 | 30 | **0** | 0 | 4 | 26 | 0 |
| Joules | firefox | 443 | 30 | **0** | 0 | 0 | 30 | 0 |
| Massimo Dutti | playwright | 622 | 30 | **0** | 0 | 0 | 30 | 0 |
| Oysho | firefox | 456 | 30 | **1** | 13 | 16 | 0 | 0 |
| Patagonia | firefox | 168 | 30 | **19** | 0 | 11 | 0 | 0 |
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
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-for-her/
  > Holiday & Christmas Gifts for Her Skip to content Skip to footer Garnet hill logo submit Search
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-for-him/
  > Holiday & Christmas Gifts for Men Skip to content Skip to footer Garnet hill logo submit Search
- Garnet hill · A holiday decor and gifts personalized for your person. SHOP — https://www.garnethill.com/holiday-gifts/shops/gifts-under-100/
  > Gifts Under $100 Skip to content Skip to footer Garnet hill logo submit Search
- Oysho · Close-up of a gray knit beanie and a dark gray ribbed turtle — https://www.oysho.com/gb/thermal-base-layer-tshirt-with-high-neck-and-striped-print-l30249846
  > Thermal base layer t-shirt with high neck and striped print / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski colle
- Oysho · Long-sleeve crew neck t-shirt set with a geometric print in  — https://www.oysho.com/gb/base-layer-highneck-herringbone-tshirt-l37565892
  > Base layer high-neck herringbone t-shirt / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift guid
- Oysho · Long-sleeve T-shirt set in ecru with a high neck and a front — https://www.oysho.com/gb/tshirt-thermal-base-layer-half-zip-l30231895
  > T-shirt thermal base layer half zip / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift guide NEW
- Oysho · Dark brown sleeveless shirt set with a stand collar, front z — https://www.oysho.com/gb/technical-sleeveless-tshirt-with-half-zip-l35416290
  > Technical sleeveless T-shirt with half zip / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift gu
- Oysho · Long-sleeve T-shirt set in burgundy with a crisscross back a — https://www.oysho.com/gb/longsleeved-crossoverback-modalblend-tshirt-l37598374
  > Long-sleeved crossover-back modal-blend t-shirt / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gi
- Oysho · Front view of a black ski jacket with a high collar, a centr — https://www.oysho.com/gb/c0p246217181.html
  > Thermal t-shirt base layer knit colour-block / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift 
- Oysho · Long-sleeve shirt set with a high neck in ecru with black ho — https://www.oysho.com/gb/tshirt-seamless-base-layer-jacquard-rib-l37576842
  > T-shirt seamless base layer jacquard rib / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift guid
- Oysho · Set consisting of a white long-sleeve crew-neck T-shirt, an  — https://www.oysho.com/gb/fitted-longsleeve-cotton-blend-rib-tshirt-l36047359
  > Fitted long-sleeve cotton blend rib t-shirt / OYSHO United Kingdom Skip to main content ​ ​ ​ ​ Oysho Sign in Help Basket New arrivals Ski collection NEW Gift g

</details>

<details><summary>읽은 혼용률 20개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>

| 브랜드 | 상품명 | 혼용률 | 확인 |
|---|---|---|---|
| Oysho | [Looney Tunes™ 100% cotton t-shirt](https://www.oysho.com/gb/looney-tunesTM-100-cotton-tshirt-l37143350) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Daily Shirt in Smolder Blue - Light Sm](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt/45186.html) | Polyester 100% |  |
| Patagonia | [W's '95 Oval Logo Oversized T-Shirt in Diver Blue](https://www.patagonia.com/product/womens-95-oval-logo-oversized-t-shirt/37870.html) | Cotton 100% |  |
| Patagonia | [W's Hut Tripper Skyline Oversized T-Shirt in Amaranth Pink](https://www.patagonia.com/product/womens-hut-tripper-skyline-oversized-t-shirt/37902.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Sun Shirt in Vellum Green - Light Vell](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-sun-shirt/44795.html) | Polyester 100% |  |
| Patagonia | [W's Capilene® Cool Ultra Shirt in Pumice - Dyno White X-Dye](https://www.patagonia.com/product/womens-capilene-cool-ultra-shirt/44720.html) | Polyester 100% |  |
| Patagonia | [W's Nature's Pace Oversized T-Shirt in Cover Green](https://www.patagonia.com/product/womens-natures-pace-oversized-t-shirt/37903.html) | Cotton 100% |  |
| Patagonia | [W's Great Waves Ringer Tee in Lynx Tan](https://www.patagonia.com/product/womens-great-waves-ringer-tee/37864.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved Hut Tripper Easy-Cut T-Shirt in Weathered Stone](https://www.patagonia.com/product/womens-long-sleeved-hut-tripper-easy-cut-t-shirt/37906.html) | Cotton 100% |  |
| Patagonia | [W's Long-Sleeved P-6 Logo Responsibili-Tee® in Dried Mango](https://www.patagonia.com/product/womens-long-sleeved-p-6-logo-responsibili-tee/37603.html) | Cotton 50% / Polyester 50% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Sun Shirt - Peak Visions in Fuzzy Mauv](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-sun-shirt-peak-visions/44935.html) | Polyester 100% |  |
| Patagonia | [W's Long-Sleeved Water People Banner Easy-Cut T-Shirt in Summit Blue](https://www.patagonia.com/product/womens-long-sleeved-water-people-banner-easy-cut-t-shirt/37861.html) | Cotton 100% |  |
| Patagonia | [W's Trail Harbor Tee in Birch White](https://www.patagonia.com/product/womens-trail-harbor-tee/42060.html) | Hemp 55% / Cotton 45% |  |
| Patagonia | [W's Capilene® Cool Trail Shirt in Berry Fig](https://www.patagonia.com/product/womens-capilene-cool-trail-shirt/24503.html) | Polyester 85% / Lyocell 15% |  |
| Patagonia | [W's Capilene® Cool Daily Shirt - Cloud Crag in Vellum Green](https://www.patagonia.com/product/womens-capilene-cool-daily-shirt-cloud-crag/45485.html) | Polyester 100% |  |
| Patagonia | [W's Fitz Roy Foothills Ringer Tee in Undyed Natural](https://www.patagonia.com/product/womens-fitz-roy-foothills-ringer-tee/37899.html) | Cotton 100% |  |
| Patagonia | [W's Work Pocket Tee in Canyon Brown](https://www.patagonia.com/product/womens-work-pocket-tee/53415.html) | Hemp 55% / Cotton 45% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Daily Shirt - Fitz Roy Trout in Canopy](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-fitz-roy-trout/45459.html) | Polyester 100% |  |
| Patagonia | [W's Long-Sleeved Capilene® Cool Daily Shirt - Fitz Roy Nimbus in Canop](https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-fitz-roy-nimbus/45462.html) | Polyester 100% |  |
| Patagonia | [W's Capilene® Cool Daily Shirt - Boardshort Logo in Cinnamon Brown - D](https://www.patagonia.com/product/womens-capilene-cool-daily-shirt-boardshort-logo/45489.html) | Polyester 100% |  |

</details>

## KV 쓰기 (이번 실행)

- [STORE=0] — 실제로 보낸 저장 요청 0 · KV put 0 · 저장했다면 요청 4(put 4)
