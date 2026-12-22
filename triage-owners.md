# 담당 재분류 (2026-12-21T01:26Z)

상품 페이지를 서버 IP 로 읽을 수 있는지로 나눴다. 목록 페이지가 긁히는 것과는 다른 문제다 —
목록은 되는데 상품 페이지가 막히면 카탈로그는 쌓이지만 혼용률은 영원히 0% 다.

| 판정 | 브랜드 | 뜻 |
|---|---:|---|
| 확장 필요 | 28 | 서버 IP 로 상품 페이지가 막힌다 |
| 서버 가능 | 5 | 서버로 읽힌다 |
| 규칙 보완 | 50 | 읽히는데 우리가 못 뽑는다 |
| 정보 없음 | 42 | 사이트가 혼용률을 안 적는다 |
| 그대로 | 9 | 이미 다 찼다 |

## ⛔ 서버 → 확장 (3)

서버가 아무리 돌아도 이 브랜드의 혼용률은 안 채워진다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Reformation | 서버 | 69% | 247 | 차단 4 |
| rouje | 서버 | 88% | 27 | 차단 3 · 정보없음 1 |
| Whitestuff | 서버 | 98% | 17 | 차단 4 |

## ↩ 확장 → 서버 (1)

서버 IP 로 잘 읽힌다. 확장이 붙들고 있으면 밤 시간만 쓴다 — 확장 목록에서 빼면
그 시간이 정말 확장이 필요한 브랜드로 간다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Old Navy | 확장 | 96% | 24 | 규칙누락 1 · 성공 3 |

## — 사이트가 혼용률을 안 적는 브랜드 (42)

표본을 열어 봤는데 페이지 어디에도 소재 표기가 없었다. 아무리 다시 읽어도 안 나온다.
엑셀에서는 '확인 필요' 가 아니라 '정보 없음' 으로 나가야 하는 대상이다.

| 브랜드 | 담당 | 채움 | 빈 상품 | 확인한 상품 URL |
|---|---|---:|---:|---|
| Everlane | 서버 | 75% | 117 | https://www.everlane.com/products/womens-retrack-barrel-sweatpant-heathered-grey<br>https://www.everlane.com/products/womens-retrack-jogger-heathered-grey |
| Splendid | 서버 | 84% | 77 | https://splendid.com/products/short-sleeve-paige-indigo-shirt<br>https://splendid.com/products/louisa-lurex-stripe-long-sleeve |
| Oysho | 확장 | 84% | 76 | https://www.oysho.com/gb/thermal-base-layer-seamless-rib-jacquard-tshirt-l37564842<br>https://www.oysho.com/gb/technical-semisheer-longsleeved-tshirt-l37596098 |
| Stateside | 서버 | 87% | 46 | https://shopstateside.us/products/linen-shirt-in-poppy<br>https://shopstateside.us/products/shell-tank-sweater-in-new-navy |
| Abercrombie & Fitch | 확장 | 81% | 42 | https://www.abercrombie.com/shop/wd/p/bra-free-off-the-shoulder-lace-top-63899405<br>https://www.abercrombie.com/shop/wd/p/bra-free-draped-open-back-top-63899402 |
| Scoth & soda | 서버 | 89% | 42 | https://scotchandsoda.com/products/mock-neck-rib-t-shirt-u9a00810t-u290-chocolate-plum<br>https://scotchandsoda.com/products/keyhole-sleeve-cotton-t-shirt-u9a01757t-u090-aluminum |
| Oasis | 서버 | 80% | 36 | https://www.oasisfashion.com/product/oasis-sequin-lace-tie-shoulder-hen-cami-top_baa13908?colour=ivory<br>https://www.oasisfashion.com/product/dsgn-studio-dsgn-studio-oversized-over-the-head-hoodie_xtt01958?colour=midnight |
| Patagonia | 확장 | 86% | 27 | https://www.patagonia.com/do-not-sell-my-info.html<br>https://www.patagonia.com/product/womens-powder-town-ski-snowboard-pants/31646.html |
| Michael Stars | 서버 | 90% | 26 | https://www.michaelstars.com/products/illana-crochet-tank-top-cro008s<br>https://www.michaelstars.com/products/amari-tank-ws001 |
| Project Social T | 서버 | 91% | 26 | https://www.projectsocialt.com/products/the-flirt-polo-heather-grey<br>https://www.projectsocialt.com/products/zadie-ivory-striped-tee-ivory-navy |
| Leset | 헤드리스 | 88% | 23 | https://leset.com/products/the-margo-2-pack-white<br>https://leset.com/products/margo2packwhiteblack |
| Splits59 | 서버 | 87% | 22 | https://www.splits59.com/products/serena-french-terry-oversized-sweatpant-9<br>https://www.splits59.com/products/ashby-rib-tank-with-piping-3 |
| Phase eight | 서버 | 95% | 21 | https://www.phase-eight.com/row/product/novie-satin-shirt-10015590408.html<br>https://www.phase-eight.com/row/product/novie-burgundy-satin-shirt-10013970250.html |
| Vanessa bruno | 서버 | 93% | 21 | https://www.vanessabruno.fr/the-gift-edit/the-gift-edit.html<br>https://www.vanessabruno.fr/selections/vanessa-s-edit.html |
| Frame | 서버 | 93% | 17 | https://frame-store.com/products/the-stripe-tee<br>https://frame-store.com/products/the-rib-splay-top |
| Ann Taylor | 확장 | 96% | 16 | https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/gingham-shirred-blouse/844437.html<br>https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/houndstooth-mixed-media-pleat-front-top/856443.html |
| Monrow | 서버 | 94% | 14 | https://www.monrow.com/products/supersoft-zip-up-hoody-dark-heather<br>https://www.monrow.com/products/super-soft-crew-neck-sweatshirt-dark-heather |
| CCC | 헤드리스 | 98% | 13 | https://www.crewclothing.co.uk/products/henley-crest-tee-in-white<br>https://www.crewclothing.co.uk/products/henley-crest-tee-in-navy-1 |
| English factory | 서버 | 95% | 13 | https://shopenglishfactory.com/products/cable-mock-neck-knit-top-ss616t<br>https://shopenglishfactory.com/products/oversized-collared-shirt-1 |
| Seasalt cornwall | 확장 | 96% | 13 | https://www.seasaltcornwall.com/clothing/jackets-coats<br>https://www.seasaltcornwall.com/mens-clothing/2-for-45-mens-mix-match |
| Addison bay | 서버 | 92% | 11 | https://addisonbay.com/products/courtside-polo<br>https://addisonbay.com/products/active-mesh-scoop-neck-everyday-tank?variant=42357127118930 |
| J.jill | 서버 | 89% | 10 | https://www.jjill.com/product/pj-space-dyed-waffle-top?color=4YA<br>https://www.jjill.com/product/tapestry-printed-smocked-bodice-dress-331121s-1?color=DN2 |
| Tuckernuck | 서버 | 97% | 10 | https://tnuck.com/products/white-sleeveless-bessette-button-down<br>https://tnuck.com/products/black-sleeveless-bessette-button-down |
| Wrap | 헤드리스 | 97% | 10 | https://www.wraplondon.com/swajt/jersey-tops<br>https://www.wraplondon.com/swakw/knitwear |
| Buck Mason | 서버 | 92% | 9 | https://www.buckmason.com/products/gift<br>https://www.buckmason.com/products/natural-sea-breeze-linen-coastline-cami |
| Eddie bauer | 서버 | 96% | 9 | https://www.eddiebauer.com/products/wr-departure-crew-neck-tank-eb001073w<br>https://www.eddiebauer.com/fr-ca/products/womens-departure-3-ls-shirt-21624297 |
| Me+Em | 헤드리스 | 98% | 8 | https://www.meandem.com/us/luxe-boxy-t-shirt-cigaro-brown<br>https://www.meandem.com/us/luxe-boxy-t-shirt-navy |
| Poetry | 헤드리스 | 97% | 8 | https://www.poetryfashion.co.uk/poeds/dresses-and-skirts<br>https://www.poetryfashion.co.uk/poest/shirts-and-tunics |
| Citizens of Humanity | 서버 | 97% | 5 | https://citizensofhumanity.com/products/savannah-cigarette-leather-pant-black<br>https://citizensofhumanity.com/products/miro-relaxed-pant-chocolate |
| Dickies | 서버 | 98% | 5 | https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-nav<br>https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-blk |
| La Ligne | 서버 | 99% | 4 | https://lalignenyc.com/products/suede-colby-pant-chocolate<br>https://lalignenyc.com/products/suede-colby-pant-navy |
| Massimo Dutti | 확장 | 99% | 4 | https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733<br>https://www.massimodutti.com/us/leather-highheel-shoe-l11430850 |
| The white company | 확장 | 95% | 4 | https://www.thewhitecompany.com/uk/Ultimate-Leggings/p/LLCNG<br>https://www.thewhitecompany.com/uk/Plush-Cord-Wide-Leg-Trousers/p/A20912 |
| L.L bean | 확장 | 99% | 3 | https://www.llbean.com/llb/shop/505<br>https://www.llbean.com/llb/shop/21 |
| Rag & bone | 서버 | 99% | 3 | https://www.rag-bone.com/p/connie-suede-shirt-RAKF26HSMLT_268.html<br>https://www.rag-bone.com/p/connie-suede-shirt-RAKF26HSMLT_209.html |
| Barbour | 헤드리스 | 99% | 2 | https://www.barbour.com/row/zadie-overshirt-LOS0099RE99.html<br>https://www.barbour.com/row/alix-overshirt-LOS0100MI11.html |
| Beyond yoga | 서버 | 99% | 2 | https://beyondyoga.com/products/beyond-yoga-digital-gift-card |
| James Perse | 서버 | 100% | 2 | https://www.jamesperse.com/products/gift-card |
| Sanctuary | 서버 | 100% | 2 | https://www.sanctuaryclothing.com/products/gift-card<br>https://www.sanctuaryclothing.com/products/ekara-slim-wide-jean-30-inseam-emb-light |
| The Great | 서버 | 99% | 2 | https://thisisthegreat.com/products/great-gift-card |
| Sessun | 서버 | 100% | 1 | https://en.sessun.com/catalogue/trousers/carlea-black.html |
| Vince | 서버 | 100% | 1 | https://www.vince.com/product/mid-rise-ponte-jersey-slim-flare-pull-on-pant-V260622558.html |

### 그중 확장이 시간을 쓰고 있는 브랜드 (8)

수집은 계속해야 하지만(빼면 상품이 낡는다) 혼용률 찾기에는 시간을 덜 써야 한다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Oysho | 확장 | 84% | 76 | 정보없음 4 |
| Abercrombie & Fitch | 확장 | 81% | 42 | 정보없음 4 |
| Patagonia | 확장 | 86% | 27 | 정보없음 4 |
| Ann Taylor | 확장 | 96% | 16 | 정보없음 4 |
| Seasalt cornwall | 확장 | 96% | 13 | 차단 1 · 규칙누락 1 · 정보없음 2 |
| Massimo Dutti | 확장 | 99% | 4 | 정보없음 4 |
| The white company | 확장 | 95% | 4 | 정보없음 4 |
| L.L bean | 확장 | 99% | 3 | 정보없음 3 |

## 🔧 규칙 보완 (50)

페이지에 값이 있는데 못 뽑는다. 담당을 옮길 문제가 아니라 추출 규칙 문제다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Loft | 확장 | 55% | 312 | 규칙누락 4 |
| Coldwatercreek | 헤드리스 | 37% | 128 | 규칙누락 3 · 정보없음 1 |
| Good American | 서버 | 89% | 77 | 규칙누락 4 |
| Wilson | 확장 | 58% | 46 | 규칙누락 3 · 정보없음 1 |
| J.mclaughlin | 헤드리스 | 92% | 45 | 규칙누락 4 |
| Spanx | 서버 | 77% | 44 | 규칙누락 4 |
| Rails | 서버 | 87% | 40 | 규칙누락 4 |
| Cotton citizen | 서버 | 87% | 35 | 규칙누락 4 |
| Club monaco | 서버 | 82% | 32 | 규칙누락 4 |
| Nike | 헤드리스 | 95% | 28 | 성공 1 · 규칙누락 3 |
| Gestuz | 헤드리스 | 96% | 23 | 규칙누락 4 |
| Banana Republic | 확장 | 97% | 20 | 규칙누락 4 |
| Varley | 서버 | 93% | 20 | 규칙누락 4 |
| Damson Madder | 서버 | 96% | 19 | 규칙누락 4 |
| Frank & Eileen | 서버 | 96% | 18 | 규칙누락 4 |
| Sundry | 서버 | 95% | 15 | 규칙누락 3 · 정보없음 1 |
| Cotton on | 헤드리스 | 98% | 13 | 규칙누락 4 |
| vineyardvines | 서버 | 98% | 13 | 규칙누락 4 |
| Marine Layer | 서버 | 94% | 11 | 규칙누락 4 |
| Xirena | 서버 | 97% | 11 | 규칙누락 4 |
| Bassike | 서버 | 97% | 10 | 규칙누락 4 |
| Evereve | 서버 | 98% | 10 | 정보없음 1 · 규칙누락 3 |
| Outdoorvoices | 서버 | 93% | 10 | 규칙누락 4 |
| Ulla Johnson | 서버 | 97% | 10 | 규칙누락 4 |
| Bash | 서버 | 99% | 9 | 규칙누락 3 · 정보없음 1 |
| Draper James | 서버 | 95% | 9 | 규칙누락 3 · 정보없음 1 |
| Gap | 확장 | 98% | 8 | 규칙누락 4 |
| Alo | 서버 | 96% | 7 | 규칙누락 4 |
| Carlhartt | 헤드리스 | 92% | 7 | 규칙누락 4 |
| Bellerose | 서버 | 97% | 6 | 정보없음 1 · 규칙누락 3 |
| Ninety Percent | 서버 | 97% | 6 | 규칙누락 4 |
| Z Supply | 서버 | 97% | 6 | 규칙누락 4 |
| Faherty | 서버 | 98% | 5 | 정보없음 1 · 규칙누락 3 |
| On | 헤드리스 | 98% | 5 | 규칙누락 2 · 성공 1 · 정보없음 1 |
| ALC | 서버 | 99% | 4 | 규칙누락 4 |
| Mint velvet | 서버 | 98% | 4 | 규칙누락 4 |
| Veronica Beard | 서버 | 99% | 4 | 규칙누락 4 |
| Whistles | 서버 | 98% | 4 | 규칙누락 4 |
| Apiece Apart | 헤드리스 | 97% | 3 | 규칙누락 3 |
| Greyson | 서버 | 98% | 3 | 규칙누락 3 |
| Sweaty betty | 헤드리스 | 99% | 3 | 규칙누락 2 · 정보없음 1 |
| Athleta | 확장 | 99% | 2 | 규칙누락 2 |
| Gerard darel | 헤드리스 | 99% | 2 | 규칙누락 2 |
| Hobbs | 서버 | 99% | 2 | 규칙누락 2 |
| LNA | 서버 | 99% | 2 | 규칙누락 2 |
| Monsoon | 서버 | 99% | 2 | 규칙누락 2 |
| Thread & supply | 서버 | 99% | 2 | 규칙누락 2 |
| Lilla P | 서버 | 99% | 1 | 규칙누락 1 |
| Gymshark | 서버 | 100% | 1 | 규칙누락 1 |
| Velvet | 서버 | 100% | 1 | 규칙누락 1 |

