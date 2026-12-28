# 담당 재분류 (2026-12-28T02:16Z)

상품 페이지를 서버 IP 로 읽을 수 있는지로 나눴다. 목록 페이지가 긁히는 것과는 다른 문제다 —
목록은 되는데 상품 페이지가 막히면 카탈로그는 쌓이지만 혼용률은 영원히 0% 다.

| 판정 | 브랜드 | 뜻 |
|---|---:|---|
| 확장 필요 | 29 | 서버 IP 로 상품 페이지가 막힌다 |
| 서버 가능 | 3 | 서버로 읽힌다 |
| 규칙 보완 | 51 | 읽히는데 우리가 못 뽑는다 |
| 정보 없음 | 42 | 사이트가 혼용률을 안 적는다 |
| 그대로 | 9 | 이미 다 찼다 |

## ⛔ 서버 → 확장 (3)

서버가 아무리 돌아도 이 브랜드의 혼용률은 안 채워진다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Reformation | 서버 | 74% | 206 | 차단 4 |
| Whitestuff | 서버 | 96% | 29 | 차단 4 |
| rouje | 서버 | 88% | 27 | 차단 3 · 정보없음 1 |

## ↩ 확장 → 서버 (1)

서버 IP 로 잘 읽힌다. 확장이 붙들고 있으면 밤 시간만 쓴다 — 확장 목록에서 빼면
그 시간이 정말 확장이 필요한 브랜드로 간다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Old Navy | 확장 | 99% | 7 | 성공 3 · 규칙누락 1 |

## — 사이트가 혼용률을 안 적는 브랜드 (42)

표본을 열어 봤는데 페이지 어디에도 소재 표기가 없었다. 아무리 다시 읽어도 안 나온다.
엑셀에서는 '확인 필요' 가 아니라 '정보 없음' 으로 나가야 하는 대상이다.

| 브랜드 | 담당 | 채움 | 빈 상품 | 확인한 상품 URL |
|---|---|---:|---:|---|
| Loft | 확장 | 55% | 312 | https://www.loft.com/clothing/tops/catl000011/heathered-twist-neck-long-sleeve-tee/711546.html<br>https://www.loft.com/clothing/tops/catl000011/twist-neck-long-sleeve-tee/711400.html |
| Everlane | 서버 | 73% | 117 | https://www.everlane.com/products/womens-retrack-barrel-sweatpant-heathered-grey<br>https://www.everlane.com/products/womens-retrack-jogger-heathered-grey |
| Zara | 서버 | 83% | 108 | https://www.zara.com/us/en/draped-knit-top-p03921120.html?v1=618935450<br>https://www.zara.com/us/en/double-draped-top-p05644839.html?v1=620977816 |
| Oysho | 확장 | 84% | 79 | https://www.oysho.com/gb/technical-semisheer-longsleeved-tshirt-l37596098<br>https://www.oysho.com/gb/thermal-base-layer-seamless-rib-jacquard-tshirt-l37564842 |
| Splendid | 서버 | 84% | 77 | https://splendid.com/products/short-sleeve-paige-indigo-shirt<br>https://splendid.com/products/louisa-lurex-stripe-long-sleeve |
| Abercrombie & Fitch | 확장 | 75% | 51 | https://www.abercrombie.com/shop/wd/p/bra-free-off-the-shoulder-lace-top-63899405<br>https://www.abercrombie.com/shop/wd/p/bra-free-draped-open-back-top-63899402 |
| Stateside | 서버 | 87% | 46 | https://shopstateside.us/products/shell-tank-sweater-in-new-navy<br>https://shopstateside.us/products/supima-slub-jersey-long-sleeve-twist-boatneck-in-white |
| Scoth & soda | 서버 | 90% | 42 | https://scotchandsoda.com/products/keyhole-sleeve-cotton-t-shirt-u9a01757t-u090-aluminum<br>https://scotchandsoda.com/products/regular-fit-t-shirt-with-chest-artwork-u9a00812t-u634-barely-there |
| Oasis | 서버 | 86% | 37 | https://www.oasisfashion.com/product/oasis-drape-jersey-cowl-back-bodysuit_baa13685?colour=black<br>https://www.oasisfashion.com/product/oasis-sequin-lace-tie-shoulder-hen-cami-top_baa13908?colour=ivory |
| Patagonia | 확장 | 86% | 27 | https://www.patagonia.com/do-not-sell-my-info.html<br>https://www.patagonia.com/product/womens-dirt-craft-mountain-bike-pants/23885.html |
| Michael Stars | 서버 | 90% | 26 | https://www.michaelstars.com/products/amari-tank-ws001<br>https://www.michaelstars.com/products/illana-crochet-tank-top-cro008s |
| Leset | 헤드리스 | 88% | 24 | https://leset.com/products/margo2packwhiteblack<br>https://leset.com/products/the-margo-2-pack-white |
| Splits59 | 서버 | 85% | 24 | https://www.splits59.com/products/ashby-rib-tank-with-piping-3<br>https://www.splits59.com/products/djuna-oversized-crop-jersey-tee-7 |
| Phase eight | 서버 | 95% | 21 | https://www.phase-eight.com/row/product/novie-satin-shirt-10015590408.html<br>https://www.phase-eight.com/row/product/novie-burgundy-satin-shirt-10013970250.html |
| Vanessa bruno | 서버 | 93% | 21 | https://www.vanessabruno.fr/the-gift-edit/le-soir.html<br>https://www.vanessabruno.fr/sacs/moon.html |
| Addison bay | 서버 | 90% | 18 | https://addisonbay.com/products/active-mesh-scoop-neck-everyday-tank-bright-pink<br>https://addisonbay.com/products/cotton-cable-knit-oxford-cardigan-sweater-papaya-jelly-mint |
| Eddie bauer | 서버 | 93% | 17 | https://www.eddiebauer.com/products/eb-virtual-gift-card?variant=43740554788931?minicart=giftcard<br>https://www.eddiebauer.com/products/wr-departure-crew-neck-tank-eb001073w |
| Project Social T | 서버 | 94% | 17 | https://www.projectsocialt.com/products/the-flirt-polo-heather-grey<br>https://www.projectsocialt.com/products/zadie-ivory-striped-tee-ivory-navy |
| English factory | 서버 | 94% | 15 | https://shopenglishfactory.com/products/cable-mock-neck-knit-top-ss616t<br>https://shopenglishfactory.com/products/button-down-denim-shirt-ss1821t |
| CCC | 헤드리스 | 98% | 14 | https://www.crewclothing.co.uk/products/henley-crest-tee-in-white<br>https://www.crewclothing.co.uk/products/henley-crest-tee-in-navy-1 |
| Jager | 서버 | 97% | 14 | https://www.marksandspencer.com/fitted-button-detail-funnel-neck-top/p/clp61282385#intid=pid_pg2pip48g2r23c2%7Cprodflag_Just%20Arrived<br>https://www.marksandspencer.com/pure-cotton-ribbed-layered-trim-roll-neck-top/p/clp23106910#intid=pid_pg3pip48g2r8c1%7Cprodflag_Online%20Only |
| Monrow | 서버 | 94% | 14 | https://www.monrow.com/products/supersoft-zip-up-hoody-dark-heather<br>https://www.monrow.com/products/super-soft-crew-neck-sweatshirt-dark-heather |
| Boden | 서버 | 97% | 13 | https://us.boden.com/products/women-sydney-cotton-scallop-t-shirt-denim-blue-k1397blu<br>https://us.boden.com/products/women-collared-sweatshirt-ivory-terracotta-red-stripe-t2294str |
| Frame | 서버 | 95% | 12 | https://frame-store.com/products/the-stripe-tee<br>https://frame-store.com/products/the-patch-pocket-dress |
| Ann Taylor | 확장 | 97% | 11 | https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/gingham-shirred-blouse/844437.html<br>https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/houndstooth-mixed-media-pleat-front-top/856443.html |
| Tuckernuck | 서버 | 97% | 10 | https://tnuck.com/products/black-sleeveless-bessette-button-down<br>https://tnuck.com/products/french-blue-sleeveless-bessette-button-down |
| Wrap | 헤드리스 | 97% | 10 | https://www.wraplondon.com/swakw/knitwear<br>https://www.wraplondon.com/swajt/jersey-tops |
| Me+Em | 헤드리스 | 98% | 9 | https://www.meandem.com/us/sign-up<br>https://www.meandem.com/us/luxe-boxy-t-shirt-cigaro-brown |
| Buck Mason | 서버 | 93% | 8 | https://www.buckmason.com/products/dw24-shrunken-chambray-prep-shirt<br>https://www.buckmason.com/products/gift |
| Citizens of Humanity | 서버 | 97% | 5 | https://citizensofhumanity.com/products/savannah-cigarette-leather-pant-black<br>https://citizensofhumanity.com/products/jen-straight-leather-pant-black |
| L.L bean | 확장 | 98% | 4 | https://www.llbean.com/llb/shop/32<br>https://www.llbean.com/llb/shop/21 |
| La Ligne | 서버 | 99% | 4 | https://lalignenyc.com/products/suede-colby-pant-chocolate<br>https://lalignenyc.com/products/suede-colby-pant-navy |
| Massimo Dutti | 확장 | 99% | 4 | https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863<br>https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733 |
| Rag & bone | 서버 | 98% | 4 | https://www.rag-bone.com/p/connie-suede-shirt-RAKF26HSMLT_209.html<br>https://www.rag-bone.com/p/e-gift-card-190297550835.html |
| The white company | 확장 | 95% | 4 | https://www.thewhitecompany.com/uk/Plush-Cord-Boxy-Henley-Top/p/A20911<br>https://www.thewhitecompany.com/uk/Plush-Cord-Wide-Leg-Trousers/p/A20912 |
| Barbour | 헤드리스 | 98% | 3 | https://www.barbour.com/row/alix-overshirt-LOS0100MI11.html<br>https://www.barbour.com/row/all-sale/womenswear-sale/womens-clothing-sale/womens-top-sale/womens-t-shirts-sale |
| James Perse | 서버 | 100% | 2 | https://www.jamesperse.com/products/gift-card |
| Sanctuary | 서버 | 100% | 2 | https://www.sanctuaryclothing.com/products/gift-card<br>https://www.sanctuaryclothing.com/products/ekara-slim-wide-jean-30-inseam-emb-light |
| The Great | 서버 | 99% | 2 | https://thisisthegreat.com/products/great-gift-card |
| Sessun | 서버 | 100% | 1 | https://en.sessun.com/catalogue/trousers/carlea-black.html |
| Nylora | 서버 | 100% | 1 | https://nylora.com/products/sara-top-black-1 |
| Vince | 서버 | 100% | 1 | https://www.vince.com/product/mid-rise-ponte-jersey-slim-flare-pull-on-pant-V260622558.html |

### 그중 확장이 시간을 쓰고 있는 브랜드 (8)

수집은 계속해야 하지만(빼면 상품이 낡는다) 혼용률 찾기에는 시간을 덜 써야 한다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Loft | 확장 | 55% | 312 | 정보없음 4 |
| Oysho | 확장 | 84% | 79 | 정보없음 4 |
| Abercrombie & Fitch | 확장 | 75% | 51 | 정보없음 4 |
| Patagonia | 확장 | 86% | 27 | 정보없음 4 |
| Ann Taylor | 확장 | 97% | 11 | 정보없음 4 |
| L.L bean | 확장 | 98% | 4 | 정보없음 4 |
| Massimo Dutti | 확장 | 99% | 4 | 정보없음 4 |
| The white company | 확장 | 95% | 4 | 정보없음 4 |

## 🔧 규칙 보완 (51)

페이지에 값이 있는데 못 뽑는다. 담당을 옮길 문제가 아니라 추출 규칙 문제다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Coldwatercreek | 헤드리스 | 39% | 123 | 규칙누락 3 · 정보없음 1 |
| Good American | 서버 | 90% | 77 | 규칙누락 4 |
| Spanx | 서버 | 77% | 47 | 규칙누락 4 |
| Wilson | 확장 | 58% | 47 | 규칙누락 3 · 정보없음 1 |
| J.mclaughlin | 헤드리스 | 92% | 45 | 정보없음 1 · 규칙누락 3 |
| Rails | 서버 | 87% | 39 | 규칙누락 4 |
| Cotton citizen | 서버 | 87% | 35 | 규칙누락 4 |
| Club monaco | 서버 | 81% | 32 | 규칙누락 4 |
| Varley | 서버 | 93% | 22 | 규칙누락 4 |
| Gestuz | 헤드리스 | 97% | 21 | 규칙누락 4 |
| Damson Madder | 서버 | 96% | 18 | 규칙누락 4 |
| Frank & Eileen | 서버 | 96% | 18 | 규칙누락 4 |
| Cotton on | 헤드리스 | 97% | 15 | 규칙누락 4 |
| Sundry | 서버 | 95% | 15 | 규칙누락 3 · 정보없음 1 |
| Bash | 서버 | 98% | 13 | 규칙누락 3 · 정보없음 1 |
| Poetry | 헤드리스 | 96% | 13 | 규칙누락 4 |
| Bassike | 서버 | 97% | 11 | 규칙누락 4 |
| Evereve | 서버 | 98% | 11 | 규칙누락 3 · 정보없음 1 |
| Marine Layer | 서버 | 94% | 11 | 규칙누락 4 |
| Xirena | 서버 | 97% | 11 | 규칙누락 4 |
| Alo | 서버 | 96% | 10 | 규칙누락 4 |
| Outdoorvoices | 서버 | 93% | 10 | 규칙누락 4 |
| Draper James | 서버 | 95% | 9 | 규칙누락 3 · 정보없음 1 |
| J.jill | 서버 | 90% | 9 | 규칙누락 3 · 정보없음 1 |
| Ulla Johnson | 서버 | 97% | 9 | 규칙누락 4 |
| vineyardvines | 서버 | 99% | 9 | 규칙누락 4 |
| Z Supply | 서버 | 96% | 9 | 규칙누락 4 |
| Beyond yoga | 서버 | 97% | 7 | 규칙누락 3 · 정보없음 1 |
| Seasalt cornwall | 확장 | 97% | 7 | 차단 1 · 규칙누락 3 |
| Carlhartt | 헤드리스 | 93% | 6 | 규칙누락 4 |
| Ninety Percent | 서버 | 97% | 6 | 규칙누락 4 |
| Bellerose | 서버 | 97% | 5 | 정보없음 1 · 규칙누락 3 |
| Faherty | 서버 | 98% | 5 | 정보없음 1 · 규칙누락 3 |
| ALC | 서버 | 99% | 4 | 규칙누락 4 |
| Gap | 확장 | 99% | 4 | 규칙누락 4 |
| Mint velvet | 서버 | 98% | 4 | 정보없음 1 · 규칙누락 3 |
| On | 헤드리스 | 98% | 4 | 규칙누락 3 · 정보없음 1 |
| Whistles | 서버 | 98% | 4 | 규칙누락 4 |
| Apiece Apart | 헤드리스 | 96% | 3 | 규칙누락 3 |
| Greyson | 서버 | 98% | 3 | 규칙누락 3 |
| Nation LTD | 서버 | 100% | 3 | 규칙누락 3 |
| Sweaty betty | 헤드리스 | 99% | 3 | 규칙누락 2 · 정보없음 1 |
| Veronica Beard | 서버 | 99% | 3 | 규칙누락 3 |
| Hobbs | 서버 | 99% | 2 | 규칙누락 2 |
| LNA | 서버 | 99% | 2 | 규칙누락 2 |
| Thread & supply | 서버 | 99% | 2 | 규칙누락 2 |
| Athleta | 확장 | 100% | 1 | 규칙누락 1 |
| Gerard darel | 헤드리스 | 99% | 1 | 규칙누락 1 |
| Lilla P | 서버 | 99% | 1 | 규칙누락 1 |
| Gymshark | 서버 | 100% | 1 | 규칙누락 1 |
| Velvet | 서버 | 100% | 1 | 규칙누락 1 |

