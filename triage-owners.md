# 담당 재분류 (2026-12-14T10:05Z)

상품 페이지를 서버 IP 로 읽을 수 있는지로 나눴다. 목록 페이지가 긁히는 것과는 다른 문제다 —
목록은 되는데 상품 페이지가 막히면 카탈로그는 쌓이지만 혼용률은 영원히 0% 다.

| 판정 | 브랜드 | 뜻 |
|---|---:|---|
| 확장 필요 | 30 | 서버 IP 로 상품 페이지가 막힌다 |
| 서버 가능 | 4 | 서버로 읽힌다 |
| 규칙 보완 | 45 | 읽히는데 우리가 못 뽑는다 |
| 정보 없음 | 45 | 사이트가 혼용률을 안 적는다 |
| 그대로 | 10 | 이미 다 찼다 |

## ⛔ 서버 → 확장 (3)

서버가 아무리 돌아도 이 브랜드의 혼용률은 안 채워진다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Reformation | 서버 | 62% | 304 | 차단 4 |
| Whitestuff | 서버 | 95% | 43 | 차단 4 |
| rouje | 서버 | 88% | 28 | 차단 3 · 정보없음 1 |

## ↩ 확장 → 서버 (1)

서버 IP 로 잘 읽힌다. 확장이 붙들고 있으면 밤 시간만 쓴다 — 확장 목록에서 빼면
그 시간이 정말 확장이 필요한 브랜드로 간다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Old Navy | 확장 | 94% | 42 | 규칙누락 1 · 성공 3 |

## — 사이트가 혼용률을 안 적는 브랜드 (45)

표본을 열어 봤는데 페이지 어디에도 소재 표기가 없었다. 아무리 다시 읽어도 안 나온다.
엑셀에서는 '확인 필요' 가 아니라 '정보 없음' 으로 나가야 하는 대상이다.

| 브랜드 | 담당 | 채움 | 빈 상품 | 확인한 상품 URL |
|---|---|---:|---:|---|
| Everlane | 서버 | 75% | 118 | https://www.everlane.com/products/womens-retrack-barrel-sweatpant-heathered-grey<br>https://www.everlane.com/products/womens-retrack-jogger-heathered-grey |
| Splendid | 서버 | 81% | 89 | https://splendid.com/products/louisa-lurex-stripe-long-sleeve<br>https://splendid.com/products/short-sleeve-paige-indigo-shirt |
| Oysho | 확장 | 85% | 70 | https://www.oysho.com/gb/thermal-base-layer-seamless-rib-jacquard-tshirt-l37564842<br>https://www.oysho.com/gb/technical-semisheer-longsleeved-tshirt-l37596098 |
| Stateside | 서버 | 86% | 48 | https://shopstateside.us/products/linen-shirt-in-poppy<br>https://shopstateside.us/products/supima-slub-jersey-long-sleeve-twist-boatneck-in-white |
| Scoth & soda | 서버 | 88% | 47 | https://scotchandsoda.com/products/regular-fit-t-shirt-with-chest-artwork-u9a00812t-u634-barely-there<br>https://scotchandsoda.com/products/keyhole-sleeve-cotton-t-shirt-u9a01757t-u090-aluminum |
| Abercrombie & Fitch | 확장 | 79% | 46 | https://www.abercrombie.com/shop/wd/p/bra-free-long-sleeve-scoop-neck-tee-63801824<br>https://www.abercrombie.com/shop/wd/p/bra-free-draped-open-back-top-63899402 |
| Leset | 헤드리스 | 86% | 32 | https://leset.com/products/the-margo-2-pack-white<br>https://leset.com/products/margo2packwhiteblack |
| Oasis | 서버 | 79% | 30 | https://www.oasisfashion.com/product/oasis-drape-jersey-cowl-back-bodysuit_baa13685?colour=black<br>https://www.oasisfashion.com/product/apricot-sparkle-mesh-maxi-dress_p-72752dff-2701-4833-9ffd-68ec19b0bf85?colour=Black |
| CCC | 헤드리스 | 96% | 29 | https://www.crewclothing.co.uk/products/perfect-crew-cotton-slub-tee-in-blue<br>https://www.crewclothing.co.uk/products/perfect-crew-cotton-slub-tee-in-cherry-red |
| Patagonia | 확장 | 86% | 27 | https://www.patagonia.com/product/womens-alpine-guide-pants-regular/83190.html<br>https://www.patagonia.com/do-not-sell-my-info.html |
| Michael Stars | 서버 | 90% | 26 | https://www.michaelstars.com/products/amari-tank-ws001<br>https://www.michaelstars.com/products/illana-crochet-tank-top-cro008s |
| Splits59 | 서버 | 85% | 26 | https://www.splits59.com/products/diana-french-terry-mock-neck-sweatshirt<br>https://www.splits59.com/products/ashby-rib-tank-with-piping-3 |
| Boden | 서버 | 93% | 25 | https://us.boden.com/products/women-cotton-long-sleeve-t-shirt-ivory-navy-mid-stripe-t2381nav<br>https://us.boden.com/products/women-supersoft-slash-neck-t-shirt-green-tambourine-t2155bgr |
| Jager | 서버 | 95% | 22 | https://www.marksandspencer.com/pure-cotton-striped-crew-neck-oversized-t-shirt/p/clp61270983?color=BROWNMIX#intid=pid_pg1pip48g2r10c2%7Cprodflag_Just%20Arrived<br>https://www.marksandspencer.com/relaxed-fit-crew-neck-side-split-top/p/clp61266967?color=NAVY#intid=pid_pg1pip39g2r1c1%7Cprodflag_Just%20Arrived |
| Project Social T | 서버 | 93% | 22 | https://www.projectsocialt.com/products/osper-ivory-textured-stripe-tee-ivory-navy<br>https://www.projectsocialt.com/products/zadie-ivory-striped-tee-ivory-navy |
| Phase eight | 서버 | 95% | 20 | https://www.phase-eight.com/row/product/novie-satin-shirt-10015590408.html<br>https://www.phase-eight.com/row/product/daphne-floral-frill-blouse-502149050.html |
| Vanessa bruno | 서버 | 93% | 19 | https://www.vanessabruno.fr/the-gift-edit/the-gift-edit.html<br>https://www.vanessabruno.fr/sacs/jess.html |
| Eddie bauer | 서버 | 93% | 16 | https://www.eddiebauer.com/products/eddie-bauer-sage-hoodie-with-accent-trim-sage-green<br>https://www.eddiebauer.com/products/wr-departure-crew-neck-tank-eb001073w |
| Frame | 서버 | 94% | 15 | https://frame-store.com/products/the-rib-splay-top<br>https://frame-store.com/products/the-classic-tee |
| Ann Taylor | 확장 | 96% | 14 | https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/ruffle-smocked-top/844159.html<br>https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/mock-neck-top/844110.html |
| Monrow | 서버 | 94% | 14 | https://www.monrow.com/products/supersoft-zip-up-hoody-dark-heather<br>https://www.monrow.com/products/super-soft-crew-neck-sweatshirt-dark-heather |
| Poetry | 헤드리스 | 95% | 14 | https://www.poetryfashion.co.uk/poekc/cardigans<br>https://www.poetryfashion.co.uk/poeke/sweaters |
| Tuckernuck | 서버 | 96% | 14 | https://tnuck.com/products/french-blue-sleeveless-bessette-button-down<br>https://tnuck.com/products/black-sleeveless-bessette-button-down |
| English factory | 서버 | 95% | 13 | https://shopenglishfactory.com/products/button-down-denim-shirt-ss1821t<br>https://shopenglishfactory.com/products/oversized-collared-shirt-1 |
| Addison bay | 서버 | 92% | 11 | https://addisonbay.com/products/courtside-polo<br>https://addisonbay.com/products/active-mesh-scoop-neck-everyday-tank?variant=42357127118930 |
| Bash | 서버 | 98% | 11 | https://ba-sh.com/us/skirts-shorts/<br>https://ba-sh.com/us/dresses/midi-dresses/ |
| Wrap | 헤드리스 | 97% | 10 | https://www.wraplondon.com/swajt/jersey-tops<br>https://www.wraplondon.com/swakw/knitwear |
| J.jill | 서버 | 91% | 8 | https://www.jjill.com/product/tapestry-printed-smocked-bodice-dress-331121s-1?color=DN2<br>https://www.jjill.com/product/pj-space-dyed-waffle-top?color=4YA |
| Me+Em | 헤드리스 | 98% | 8 | https://www.meandem.com/us/luxe-boxy-t-shirt-cigaro-brown<br>https://www.meandem.com/us/luxe-boxy-t-shirt-navy |
| Buck Mason | 서버 | 94% | 7 | https://www.buckmason.com/products/gift<br>https://www.buckmason.com/products/natural-sea-breeze-linen-coastline-cami |
| Dickies | 서버 | 98% | 6 | https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-nav<br>https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-blk |
| Massimo Dutti | 확장 | 99% | 6 | https://www.massimodutti.com/us/wool-blend-bomber-jacket-l06431733<br>https://www.massimodutti.com/us/fluid-drop-dangle-earrings-l04605863 |
| Citizens of Humanity | 서버 | 97% | 5 | https://citizensofhumanity.com/products/savannah-cigarette-leather-pant-black<br>https://citizensofhumanity.com/products/jen-straight-leather-pant-black |
| L.L bean | 확장 | 98% | 4 | https://www.llbean.com/llb/shop/21<br>https://www.llbean.com/llb/shop/505 |
| La Ligne | 서버 | 99% | 4 | https://lalignenyc.com/products/suede-colby-pant-chocolate<br>https://lalignenyc.com/products/suede-colby-pant-navy |
| The white company | 확장 | 95% | 4 | https://www.thewhitecompany.com/uk/Plush-Cord-Boxy-Henley-Top/p/A20911<br>https://www.thewhitecompany.com/uk/Ultimate-Leggings/p/LLCNG |
| Beyond yoga | 서버 | 99% | 2 | https://beyondyoga.com/products/beyond-yoga-digital-gift-card |
| Barbour | 헤드리스 | 99% | 2 | https://www.barbour.com/row/zadie-overshirt-LOS0099RE99.html<br>https://www.barbour.com/row/alix-overshirt-LOS0100MI11.html |
| James Perse | 서버 | 100% | 2 | https://www.jamesperse.com/products/gift-card |
| Sanctuary | 서버 | 100% | 2 | https://www.sanctuaryclothing.com/products/ekara-slim-wide-jean-30-inseam-emb-light<br>https://www.sanctuaryclothing.com/products/gift-card |
| Sweaty betty | 헤드리스 | 100% | 2 | https://www.sweatybetty.com/us/content/gift-guide |
| The Great | 서버 | 99% | 2 | https://thisisthegreat.com/products/great-gift-card |
| Sessun | 서버 | 100% | 1 | https://en.sessun.com/catalogue/trousers/carlea-black.html |
| Rag & bone | 서버 | 100% | 1 | https://www.rag-bone.com/p/sigrid-faux-suede-half-zip-sweater-RG8L26F6MWL_001.html |
| Vince | 서버 | 100% | 1 | https://www.vince.com/product/mid-rise-ponte-jersey-slim-flare-pull-on-pant-V260622558.html |

### 그중 확장이 시간을 쓰고 있는 브랜드 (7)

수집은 계속해야 하지만(빼면 상품이 낡는다) 혼용률 찾기에는 시간을 덜 써야 한다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Oysho | 확장 | 85% | 70 | 정보없음 4 |
| Abercrombie & Fitch | 확장 | 79% | 46 | 정보없음 4 |
| Patagonia | 확장 | 86% | 27 | 정보없음 4 |
| Ann Taylor | 확장 | 96% | 14 | 정보없음 4 |
| Massimo Dutti | 확장 | 99% | 6 | 정보없음 4 |
| L.L bean | 확장 | 98% | 4 | 정보없음 4 |
| The white company | 확장 | 95% | 4 | 정보없음 4 |

## 🔧 규칙 보완 (45)

페이지에 값이 있는데 못 뽑는다. 담당을 옮길 문제가 아니라 추출 규칙 문제다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Loft | 확장 | 41% | 413 | 규칙누락 4 |
| Coldwatercreek | 헤드리스 | 35% | 128 | 정보없음 1 · 규칙누락 3 |
| Good American | 서버 | 89% | 74 | 규칙누락 4 |
| Wilson | 확장 | 58% | 46 | 규칙누락 3 · 정보없음 1 |
| J.mclaughlin | 헤드리스 | 92% | 45 | 규칙누락 4 |
| Damson Madder | 서버 | 91% | 44 | 규칙누락 4 |
| Rails | 서버 | 87% | 41 | 규칙누락 4 |
| Cotton citizen | 서버 | 87% | 35 | 규칙누락 4 |
| Nike | 헤드리스 | 94% | 33 | 규칙누락 3 · 성공 1 |
| Club monaco | 서버 | 81% | 32 | 규칙누락 4 |
| Gestuz | 헤드리스 | 97% | 23 | 규칙누락 4 |
| Alo | 서버 | 93% | 17 | 규칙누락 4 |
| Frank & Eileen | 서버 | 97% | 16 | 규칙누락 4 |
| Varley | 서버 | 95% | 16 | 규칙누락 4 |
| Sundry | 서버 | 95% | 15 | 규칙누락 3 · 정보없음 1 |
| Spanx | 서버 | 83% | 14 | 규칙누락 3 · 정보없음 1 |
| Mint velvet | 서버 | 97% | 13 | 규칙누락 4 |
| Evereve | 서버 | 98% | 12 | 정보없음 1 · 규칙누락 3 |
| Bassike | 서버 | 97% | 11 | 정보없음 1 · 규칙누락 3 |
| Cotton on | 헤드리스 | 98% | 11 | 규칙누락 4 |
| Xirena | 서버 | 97% | 11 | 규칙누락 4 |
| Outdoorvoices | 서버 | 93% | 10 | 규칙누락 4 |
| Draper James | 서버 | 95% | 9 | 규칙누락 3 · 정보없음 1 |
| vineyardvines | 서버 | 99% | 9 | 규칙누락 4 |
| Ulla Johnson | 서버 | 97% | 8 | 규칙누락 4 |
| Carlhartt | 헤드리스 | 93% | 6 | 규칙누락 4 |
| Gap | 확장 | 99% | 6 | 규칙누락 4 |
| Ninety Percent | 서버 | 97% | 6 | 규칙누락 4 |
| Whistles | 서버 | 98% | 6 | 정보없음 1 · 규칙누락 3 |
| Bellerose | 서버 | 97% | 5 | 규칙누락 4 |
| Faherty | 서버 | 98% | 5 | 정보없음 1 · 규칙누락 3 |
| Z Supply | 서버 | 97% | 5 | 규칙누락 4 |
| ALC | 서버 | 99% | 4 | 규칙누락 4 |
| Apiece Apart | 헤드리스 | 97% | 3 | 규칙누락 3 |
| Greyson | 서버 | 98% | 3 | 규칙누락 3 |
| On | 헤드리스 | 99% | 3 | 규칙누락 2 · 정보없음 1 |
| Veronica Beard | 서버 | 99% | 3 | 규칙누락 3 |
| Gerard darel | 헤드리스 | 99% | 2 | 규칙누락 2 |
| Hobbs | 서버 | 99% | 2 | 규칙누락 2 |
| LNA | 서버 | 99% | 2 | 규칙누락 2 |
| Monsoon | 서버 | 99% | 2 | 규칙누락 2 |
| Thread & supply | 서버 | 99% | 2 | 규칙누락 2 |
| Athleta | 확장 | 100% | 1 | 규칙누락 1 |
| Lilla P | 서버 | 99% | 1 | 규칙누락 1 |
| Velvet | 서버 | 100% | 1 | 규칙누락 1 |

