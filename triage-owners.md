# 담당 재분류 (2026-11-30T03:37Z)

상품 페이지를 서버 IP 로 읽을 수 있는지로 나눴다. 목록 페이지가 긁히는 것과는 다른 문제다 —
목록은 되는데 상품 페이지가 막히면 카탈로그는 쌓이지만 혼용률은 영원히 0% 다.

| 판정 | 브랜드 | 뜻 |
|---|---:|---|
| 확장 필요 | 29 | 서버 IP 로 상품 페이지가 막힌다 |
| 서버 가능 | 3 | 서버로 읽힌다 |
| 규칙 보완 | 52 | 읽히는데 우리가 못 뽑는다 |
| 정보 없음 | 42 | 사이트가 혼용률을 안 적는다 |
| 그대로 | 8 | 이미 다 찼다 |

## ⛔ 서버 → 확장 (3)

서버가 아무리 돌아도 이 브랜드의 혼용률은 안 채워진다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Reformation | 서버 | 56% | 355 | 차단 4 |
| rouje | 서버 | 89% | 27 | 차단 3 · 정보없음 1 |
| Whitestuff | 서버 | 98% | 15 | 차단 4 |

## — 사이트가 혼용률을 안 적는 브랜드 (42)

표본을 열어 봤는데 페이지 어디에도 소재 표기가 없었다. 아무리 다시 읽어도 안 나온다.
엑셀에서는 '확인 필요' 가 아니라 '정보 없음' 으로 나가야 하는 대상이다.

| 브랜드 | 담당 | 채움 | 빈 상품 | 확인한 상품 URL |
|---|---|---:|---:|---|
| Massimo Dutti | 확장 | 45% | 345 | https://www.massimodutti.com/us/velvet-barrel-fit-pants-total-look-l05067515<br>https://www.massimodutti.com/us/sarouel-trousers-with-dart-detail-l05704300 |
| Oysho | 확장 | 28% | 325 | https://www.oysho.com/gb/base-layers-longsleeved-lyocell-blend-tshirt-l37571632<br>https://www.oysho.com/gb/brushed-relaxed-longsleeved-tshirt-l37573352 |
| Patagonia | 확장 | 6% | 162 | https://www.patagonia.com/product/womens-capilene-cool-merino-blend-shirt/44580.html<br>https://www.patagonia.com/product/womens-long-sleeved-capilene-cool-daily-shirt-boardshort-logo/45465.html |
| Splendid | 서버 | 67% | 159 | https://splendid.com/products/louisa-lurex-stripe-long-sleeve<br>https://splendid.com/products/josie-layered-long-sleeve-tee |
| Coldwatercreek | 헤드리스 | 35% | 130 | https://www.coldwatercreek.com/wintertide-waffle-tee/22279/<br>https://www.coldwatercreek.com/cap-sleeve-sweater-tee/12486/ |
| Abercrombie & Fitch | 확장 | 63% | 89 | https://www.abercrombie.com/shop/wd/p/flutter-sleeve-slash-top-63080819<br>https://www.abercrombie.com/shop/wd/p/essential-baby-tee-56537321 |
| The white company | 확장 | 0% | 57 | https://www.thewhitecompany.com/uk/Fleeceback-Turn-Up-Cuff-Joggers/p/A04306<br>https://www.thewhitecompany.com/uk/Zip-Through-Hoodie-with-Cotton/p/A17245 |
| Stateside | 서버 | 87% | 47 | https://shopstateside.us/products/linen-shirt-in-poppy<br>https://shopstateside.us/products/supima-slub-jersey-long-sleeve-twist-boatneck-in-white |
| Scoth & soda | 서버 | 91% | 34 | https://scotchandsoda.com/products/mount-w-sneaker-78-4106-01-s279-s279-taupe-multi<br>https://scotchandsoda.com/products/nixie-sneakers-78-4027-01-s129_s129-white-multi |
| Leset | 헤드리스 | 86% | 33 | https://leset.com/products/the-margo-2-pack-white<br>https://leset.com/products/margo2packwhiteblack |
| Zara | 서버 | 94% | 32 | https://www.zara.com/us/en/basic-straight-leg-plush-pants-with-adjustable-hem-p08417803.html?v1=562577350<br>https://www.zara.com/us/en/flare-pants-p04745222.html?v1=600495838 |
| CCC | 헤드리스 | 96% | 30 | https://www.crewclothing.co.uk/products/henley-crest-tee-in-navy-1<br>https://www.crewclothing.co.uk/products/perfect-crew-cotton-slub-tee-in-cherry-red |
| Ann Taylor | 확장 | 92% | 29 | https://www.anntaylor.com/new-arrivals/all-new-arrivals/cata00008/<br>https://www.anntaylor.com/new-arrivals/the-gift-shop/cat4730013/ |
| Michael Stars | 서버 | 90% | 26 | https://www.michaelstars.com/products/marlow-striped-tee-sj002<br>https://www.michaelstars.com/products/illana-crochet-tank-top-cro008s |
| Oasis | 서버 | 85% | 26 | https://www.oasisfashion.com/product/dsgn-studio-dsgn-studio-stripe-applique-oversized-hoodie_xtt02400?colour=deep+berry<br>https://www.oasisfashion.com/product/dsgn-studio-dsgn-studio-applique-oversized-half-zip-sweatshirt_xtt02494?colour=ash+grey |
| Project Social T | 서버 | 93% | 22 | https://www.projectsocialt.com/products/osper-ivory-textured-stripe-tee-ivory-navy<br>https://www.projectsocialt.com/products/zadie-ivory-striped-tee-ivory-navy |
| Splits59 | 서버 | 88% | 20 | https://www.splits59.com/products/nikki-jersey-tank-3<br>https://www.splits59.com/products/andie-oversized-fleece-varsity-stripe-sweatshirt-1 |
| Boden | 서버 | 95% | 17 | https://us.boden.com/products/women-camilla-cotton-v-neck-t-shirt-kingfisher-blue-k1282blm<br>https://us.boden.com/products/women-knitted-jacquard-dress-french-navy-chain-geometric-d1955nav |
| Vanessa bruno | 서버 | 93% | 17 | https://www.vanessabruno.fr/nouveautes/nouveautes-sacs-cabas.html<br>https://www.vanessabruno.fr/pret-a-porter/pulls-gilets.html |
| Eddie bauer | 서버 | 93% | 16 | https://www.eddiebauer.com/products/eddie-bauer-sage-hoodie-with-accent-trim-sage-green<br>https://www.eddiebauer.com/products/wr-departure-crew-neck-tank-eb001073w |
| Phase eight | 서버 | 96% | 16 | https://www.phase-eight.com/row/product/novie-burgundy-satin-shirt-10013970250.html<br>https://www.phase-eight.com/row/product/daphne-floral-frill-blouse-502149050.html |
| Tuckernuck | 서버 | 96% | 15 | https://tnuck.com/products/black-sleeveless-bessette-button-down<br>https://tnuck.com/products/french-blue-sleeveless-bessette-button-down |
| Sundry | 서버 | 95% | 14 | https://sundryclothing.com/products/butter-soft-boxy-crop-in-signature-green<br>https://sundryclothing.com/products/short-sleeve-boxy-tee-in-white |
| Frame | 서버 | 95% | 13 | https://frame-store.com/products/le-mid-rise-v-tee<br>https://frame-store.com/products/the-classic-tee |
| English factory | 서버 | 95% | 13 | https://shopenglishfactory.com/products/button-down-denim-shirt-ss1821t<br>https://shopenglishfactory.com/products/cable-mock-neck-knit-top-ss616t |
| Addison bay | 서버 | 92% | 11 | https://addisonbay.com/products/courtside-polo<br>https://addisonbay.com/products/active-mesh-scoop-neck-everyday-tank?variant=42357127118930 |
| Bash | 서버 | 98% | 10 | https://ba-sh.com/us/p/jacket-kassia-marron-3667436106965.html<br>https://ba-sh.com/us/skirts-shorts/ |
| Xirena | 서버 | 98% | 10 | https://www.xirena.com/products/mustang-rio-pant<br>https://www.xirena.com/products/mahogany-rio-pant |
| Wrap | 헤드리스 | 97% | 10 | https://www.wraplondon.com/swajt/jersey-tops<br>https://www.wraplondon.com/swakw/knitwear |
| Buck Mason | 서버 | 93% | 8 | https://www.buckmason.com/products/gift<br>https://www.buckmason.com/products/black-felted-field-shirt |
| Poetry | 헤드리스 | 97% | 8 | https://www.poetryfashion.co.uk/poeds/dresses-and-skirts<br>https://www.poetryfashion.co.uk/poest/shirts-and-tunics |
| Me+Em | 헤드리스 | 99% | 6 | https://www.meandem.com/us/sign-up<br>https://www.meandem.com/us/luxe-boxy-t-shirt-navy |
| Citizens of Humanity | 서버 | 98% | 4 | https://citizensofhumanity.com/products/savannah-cigarette-leather-pant-black<br>https://citizensofhumanity.com/products/jen-straight-leather-pant-black |
| L.L bean | 확장 | 98% | 4 | https://www.llbean.com/llb/shop/129779<br>https://www.llbean.com/llb/shop/21 |
| La Ligne | 서버 | 99% | 3 | https://lalignenyc.com/products/suede-colby-pant-navy<br>https://lalignenyc.com/products/suede-colby-pant-chocolate |
| Barbour | 헤드리스 | 99% | 2 | https://www.barbour.com/row/alix-overshirt-LOS0100MI11.html<br>https://www.barbour.com/row/zadie-overshirt-LOS0099RE99.html |
| James Perse | 서버 | 100% | 2 | https://www.jamesperse.com/products/gift-card |
| Sanctuary | 서버 | 100% | 2 | https://www.sanctuaryclothing.com/products/ekara-slim-wide-jean-30-inseam-emb-light<br>https://www.sanctuaryclothing.com/products/gift-card |
| Sweaty betty | 헤드리스 | 100% | 2 | https://www.sweatybetty.com/us/content/gift-guide |
| The Great | 서버 | 99% | 2 | https://thisisthegreat.com/products/great-gift-card |
| Sessun | 서버 | 100% | 1 | https://en.sessun.com/catalogue/trousers/carlea-black.html |
| Rag & bone | 서버 | 100% | 1 | https://www.rag-bone.com/p/sigrid-faux-suede-half-zip-sweater-RG8L26F6MWL_001.html |

### 그중 확장이 시간을 쓰고 있는 브랜드 (7)

수집은 계속해야 하지만(빼면 상품이 낡는다) 혼용률 찾기에는 시간을 덜 써야 한다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Massimo Dutti | 확장 | 45% | 345 | 정보없음 4 |
| Oysho | 확장 | 28% | 325 | 정보없음 4 |
| Patagonia | 확장 | 6% | 162 | 정보없음 4 |
| Abercrombie & Fitch | 확장 | 63% | 89 | 정보없음 4 |
| The white company | 확장 | 0% | 57 | 정보없음 4 |
| Ann Taylor | 확장 | 92% | 29 | 정보없음 4 |
| L.L bean | 확장 | 98% | 4 | 정보없음 4 |

## 🔧 규칙 보완 (52)

페이지에 값이 있는데 못 뽑는다. 담당을 옮길 문제가 아니라 추출 규칙 문제다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Loft | 확장 | 44% | 378 | 규칙누락 4 |
| Everlane | 서버 | 75% | 119 | 규칙누락 3 · 정보없음 1 |
| Good American | 서버 | 89% | 72 | 정보없음 1 · 규칙누락 3 |
| J.mclaughlin | 헤드리스 | 91% | 45 | 규칙누락 4 |
| Wilson | 확장 | 58% | 45 | 규칙누락 3 · 정보없음 1 |
| Rails | 서버 | 86% | 43 | 규칙누락 4 |
| Club monaco | 서버 | 82% | 31 | 규칙누락 4 |
| Cotton citizen | 서버 | 87% | 27 | 규칙누락 4 |
| Gestuz | 헤드리스 | 96% | 24 | 규칙누락 4 |
| Jager | 서버 | 94% | 23 | 규칙누락 2 · 정보없음 1 · 성공 1 |
| Frank & Eileen | 서버 | 96% | 18 | 규칙누락 4 |
| Spanx | 서버 | 85% | 18 | 규칙누락 4 |
| Alo | 서버 | 93% | 17 | 규칙누락 4 |
| Monrow | 서버 | 93% | 15 | 규칙누락 3 · 정보없음 1 |
| Mint velvet | 서버 | 96% | 15 | 정보없음 1 · 규칙누락 3 |
| Bassike | 서버 | 96% | 14 | 규칙누락 3 · 성공 1 |
| Evereve | 서버 | 97% | 13 | 규칙누락 3 · 정보없음 1 |
| Varley | 서버 | 96% | 12 | 규칙누락 4 |
| Bellerose | 서버 | 96% | 11 | 규칙누락 4 |
| Cotton on | 헤드리스 | 98% | 9 | 규칙누락 4 |
| Draper James | 서버 | 95% | 9 | 규칙누락 3 · 정보없음 1 |
| Marine Layer | 서버 | 95% | 9 | 규칙누락 4 |
| Outdoorvoices | 서버 | 93% | 9 | 규칙누락 4 |
| Ulla Johnson | 서버 | 97% | 9 | 규칙누락 4 |
| Carlhartt | 헤드리스 | 92% | 7 | 규칙누락 4 |
| Seasalt cornwall | 확장 | 98% | 6 | 차단 1 · 규칙누락 3 |
| Old Navy | 확장 | 99% | 6 | 규칙누락 4 |
| Whistles | 서버 | 97% | 6 | 규칙누락 4 |
| ALC | 서버 | 99% | 5 | 규칙누락 4 |
| Faherty | 서버 | 98% | 5 | 정보없음 1 · 규칙누락 3 |
| Gap | 확장 | 99% | 5 | 규칙누락 4 |
| Jigsaw | 서버 | 99% | 5 | 성공 2 · 규칙누락 2 |
| vineyardvines | 서버 | 99% | 5 | 규칙누락 4 |
| Veronica Beard | 서버 | 99% | 4 | 규칙누락 4 |
| Z Supply | 서버 | 98% | 4 | 규칙누락 4 |
| Apiece Apart | 헤드리스 | 97% | 3 | 규칙누락 3 |
| Beyond yoga | 서버 | 99% | 3 | 규칙누락 2 · 정보없음 1 |
| Damson Madder | 서버 | 99% | 3 | 규칙누락 3 |
| Greyson | 서버 | 98% | 3 | 규칙누락 3 |
| J.jill | 서버 | 97% | 3 | 규칙누락 2 · 정보없음 1 |
| On | 헤드리스 | 99% | 3 | 정보없음 1 · 규칙누락 2 |
| Athleta | 확장 | 99% | 2 | 규칙누락 2 |
| Gerard darel | 헤드리스 | 99% | 2 | 규칙누락 2 |
| LNA | 서버 | 99% | 2 | 규칙누락 2 |
| Ninety Percent | 서버 | 99% | 2 | 규칙누락 2 |
| Gymshark | 서버 | 99% | 2 | 규칙누락 2 |
| Thread & supply | 서버 | 99% | 2 | 규칙누락 2 |
| Hobbs | 서버 | 100% | 1 | 규칙누락 1 |
| Lilla P | 서버 | 99% | 1 | 규칙누락 1 |
| Monsoon | 서버 | 99% | 1 | 규칙누락 1 |
| Velvet | 서버 | 100% | 1 | 규칙누락 1 |
| Vince | 서버 | 100% | 1 | 규칙누락 1 |

