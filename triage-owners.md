# 담당 재분류 (2026-12-07T03:41Z)

상품 페이지를 서버 IP 로 읽을 수 있는지로 나눴다. 목록 페이지가 긁히는 것과는 다른 문제다 —
목록은 되는데 상품 페이지가 막히면 카탈로그는 쌓이지만 혼용률은 영원히 0% 다.

| 판정 | 브랜드 | 뜻 |
|---|---:|---|
| 확장 필요 | 30 | 서버 IP 로 상품 페이지가 막힌다 |
| 서버 가능 | 3 | 서버로 읽힌다 |
| 규칙 보완 | 46 | 읽히는데 우리가 못 뽑는다 |
| 정보 없음 | 44 | 사이트가 혼용률을 안 적는다 |
| 그대로 | 11 | 이미 다 찼다 |

## ⛔ 서버 → 확장 (3)

서버가 아무리 돌아도 이 브랜드의 혼용률은 안 채워진다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Reformation | 서버 | 75% | 200 | 차단 4 |
| rouje | 서버 | 88% | 27 | 차단 3 · 정보없음 1 |
| Whitestuff | 서버 | 98% | 14 | 차단 4 |

## ↩ 확장 → 서버 (1)

서버 IP 로 잘 읽힌다. 확장이 붙들고 있으면 밤 시간만 쓴다 — 확장 목록에서 빼면
그 시간이 정말 확장이 필요한 브랜드로 간다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Old Navy | 확장 | 91% | 59 | 성공 4 |

## — 사이트가 혼용률을 안 적는 브랜드 (44)

표본을 열어 봤는데 페이지 어디에도 소재 표기가 없었다. 아무리 다시 읽어도 안 나온다.
엑셀에서는 '확인 필요' 가 아니라 '정보 없음' 으로 나가야 하는 대상이다.

| 브랜드 | 담당 | 채움 | 빈 상품 | 확인한 상품 URL |
|---|---|---:|---:|---|
| Splendid | 서버 | 71% | 139 | https://splendid.com/products/supersoft-lace-trim-crewneck<br>https://splendid.com/products/louisa-lurex-stripe-long-sleeve |
| Coldwatercreek | 헤드리스 | 34% | 136 | https://www.coldwatercreek.com/snowflake-tapestry-burnout-tee/26140/<br>https://www.coldwatercreek.com/sale/best-sellers-on-sale |
| Everlane | 서버 | 76% | 115 | https://www.everlane.com/products/womens-retrack-barrel-sweatpant-heathered-grey<br>https://www.everlane.com/products/womens-retrack-jogger-heathered-grey |
| Stateside | 서버 | 86% | 48 | https://shopstateside.us/products/shell-tank-sweater-in-new-navy<br>https://shopstateside.us/products/linen-shirt-in-poppy |
| Abercrombie & Fitch | 확장 | 78% | 47 | https://www.abercrombie.com/shop/wd/p/bra-free-one-shoulder-draped-top-63892960<br>https://www.abercrombie.com/shop/wd/p/bra-free-draped-open-back-top-63899402 |
| Scoth & soda | 서버 | 91% | 36 | https://scotchandsoda.com/products/mount-w-sneaker-78-4106-01-s279-s279-taupe-multi<br>https://scotchandsoda.com/products/nixie-sneaker-78-4107-01-d07-d07-brown-blue |
| CCC | 헤드리스 | 96% | 35 | https://www.crewclothing.co.uk/products/perfect-crew-cotton-slub-tee-in-cherry-red<br>https://www.crewclothing.co.uk/products/perfect-crew-cotton-slub-tee-in-blue |
| Leset | 헤드리스 | 86% | 32 | https://leset.com/products/the-margo-2-pack-white<br>https://leset.com/products/margo2packwhiteblack |
| Patagonia | 확장 | 86% | 28 | https://www.patagonia.com/product/womens-alpine-guide-pants-regular/83190.html<br>https://www.patagonia.com/product/womens-powder-town-ski-snowboard-pants/31646.html |
| Splits59 | 서버 | 85% | 26 | https://www.splits59.com/products/nikki-jersey-tank-3<br>https://www.splits59.com/products/ashby-rib-tank-with-piping-3 |
| Oasis | 서버 | 83% | 25 | https://www.oasisfashion.com/product/dsgn-studio-dsgn-studio-colour-block-zip-through-sweatshirt_xtt02481?colour=ash+grey<br>https://www.oasisfashion.com/product/dsgn-studio-dsgn-studio-embroidered-oversized-hoodie_xtt02474?colour=merlot |
| Project Social T | 서버 | 93% | 22 | https://www.projectsocialt.com/products/osper-ivory-textured-stripe-tee-ivory-navy<br>https://www.projectsocialt.com/products/zadie-ivory-striped-tee-ivory-navy |
| Vanessa bruno | 서버 | 93% | 20 | https://www.vanessabruno.fr/sacs/jess.html<br>https://www.vanessabruno.fr/the-gift-edit/le-soir.html |
| Jager | 서버 | 95% | 19 | https://www.marksandspencer.com/relaxed-fit-crew-neck-side-split-top/p/clp61266967?color=NAVY#intid=pid_pg1pip39g2r2c2%7Cprodflag_Just%20Arrived<br>https://www.marksandspencer.com/pure-cotton-gingham-shirred-funnel-neck-top/p/clp61288066#intid=pid_pg1pip48g2r2c1%7Cprodflag_Just%20Arrived |
| Phase eight | 서버 | 95% | 19 | https://www.phase-eight.com/row/product/novie-satin-shirt-10015590408.html<br>https://www.phase-eight.com/row/product/novie-burgundy-satin-shirt-10013970250.html |
| Tuckernuck | 서버 | 96% | 17 | https://tnuck.com/products/black-sleeveless-bessette-button-down<br>https://tnuck.com/products/white-sleeveless-bessette-button-down |
| Eddie bauer | 서버 | 93% | 16 | https://www.eddiebauer.com/products/eddie-bauer-sage-hoodie-with-accent-trim-sage-green<br>https://www.eddiebauer.com/products/wr-departure-crew-neck-tank-eb001073w |
| Ann Taylor | 확장 | 96% | 14 | https://www.anntaylor.com/clothing/tops-and-blouses/cata000010/animal-print-mock-neck-top/844571.html<br>https://www.anntaylor.com/stylerewards |
| Bash | 서버 | 98% | 14 | https://ba-sh.com/us/skirts-shorts/<br>https://ba-sh.com/us/dresses/maxi-dresses/ |
| Frame | 서버 | 94% | 14 | https://frame-store.com/products/le-mid-rise-v-tee<br>https://frame-store.com/products/the-cashmere-weekender-polo |
| Monrow | 서버 | 94% | 14 | https://www.monrow.com/products/supersoft-zip-up-hoody-dark-heather<br>https://www.monrow.com/products/super-soft-crew-neck-sweatshirt-dark-heather |
| Sundry | 서버 | 95% | 14 | https://sundryclothing.com/products/butter-soft-boxy-crop-in-signature-green<br>https://sundryclothing.com/products/short-sleeve-boxy-tee-in-white |
| English factory | 서버 | 95% | 13 | https://shopenglishfactory.com/products/button-down-denim-shirt-ss1821t<br>https://shopenglishfactory.com/products/oversized-collared-shirt-1 |
| Addison bay | 서버 | 92% | 11 | https://addisonbay.com/products/courtside-polo<br>https://addisonbay.com/products/active-mesh-scoop-neck-everyday-tank?variant=42357127118930 |
| Wrap | 헤드리스 | 97% | 10 | https://www.wraplondon.com/swajt/jersey-tops<br>https://www.wraplondon.com/swakw/knitwear |
| Buck Mason | 서버 | 93% | 9 | https://www.buckmason.com/products/dw24-shrunken-chambray-prep-shirt<br>https://www.buckmason.com/products/natural-sea-breeze-linen-coastline-cami |
| Michael Stars | 서버 | 94% | 8 | https://www.michaelstars.com/products/sawyer-top-lcs001s<br>https://www.michaelstars.com/products/maddy-boatneck-top-lcs002s |
| Poetry | 헤드리스 | 97% | 8 | https://www.poetryfashion.co.uk/poeds/dresses-and-skirts<br>https://www.poetryfashion.co.uk/poetj/trousers |
| Me+Em | 헤드리스 | 98% | 7 | https://www.meandem.com/us/sign-up<br>https://www.meandem.com/us/luxe-boxy-t-shirt-cigaro-brown |
| Dickies | 서버 | 98% | 5 | https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-pwt<br>https://www.dickies.com/products/dk-dynamix-mid-rise-straight-leg-drawstring-pant-dk130-blk |
| On | 헤드리스 | 98% | 5 | https://www.on.com/en-us/terms-and-conditions<br>https://www.on.com/en-us/products/cyclon-t-891/womens/undyed-white-apparel-891.01244 |
| Citizens of Humanity | 서버 | 98% | 4 | https://citizensofhumanity.com/products/savannah-cigarette-leather-pant-black<br>https://citizensofhumanity.com/products/miro-relaxed-pant-chocolate |
| L.L bean | 확장 | 98% | 4 | https://www.llbean.com/llb/shop/505<br>https://www.llbean.com/llb/shop/21 |
| La Ligne | 서버 | 99% | 4 | https://lalignenyc.com/products/suede-colby-pant-chocolate<br>https://lalignenyc.com/products/suede-colby-pant-navy |
| The white company | 확장 | 95% | 4 | https://www.thewhitecompany.com/uk/Plush-Cord-Boxy-Henley-Top/p/A20911<br>https://www.thewhitecompany.com/uk/Ultimate-Leggings/p/LLCNG |
| Barbour | 헤드리스 | 99% | 2 | https://www.barbour.com/row/alix-overshirt-LOS0100MI11.html<br>https://www.barbour.com/row/zadie-overshirt-LOS0099RE99.html |
| Beyond yoga | 서버 | 99% | 2 | https://beyondyoga.com/products/beyond-yoga-digital-gift-card |
| James Perse | 서버 | 100% | 2 | https://www.jamesperse.com/products/gift-card |
| Sanctuary | 서버 | 100% | 2 | https://www.sanctuaryclothing.com/products/ekara-slim-wide-jean-30-inseam-emb-light<br>https://www.sanctuaryclothing.com/products/gift-card |
| Sweaty betty | 헤드리스 | 100% | 2 | https://www.sweatybetty.com/us/content/gift-guide |
| The Great | 서버 | 99% | 2 | https://thisisthegreat.com/products/great-gift-card |
| Sessun | 서버 | 100% | 1 | https://en.sessun.com/catalogue/trousers/carlea-black.html |
| Rag & bone | 서버 | 99% | 1 | https://www.rag-bone.com/p/sigrid-faux-suede-half-zip-sweater-RG8L26F6MWL_001.html |
| Vince | 서버 | 100% | 1 | https://www.vince.com/product/mid-rise-ponte-jersey-slim-flare-pull-on-pant-V260622558.html |

### 그중 확장이 시간을 쓰고 있는 브랜드 (5)

수집은 계속해야 하지만(빼면 상품이 낡는다) 혼용률 찾기에는 시간을 덜 써야 한다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Abercrombie & Fitch | 확장 | 78% | 47 | 정보없음 4 |
| Patagonia | 확장 | 86% | 28 | 정보없음 4 |
| Ann Taylor | 확장 | 96% | 14 | 정보없음 4 |
| L.L bean | 확장 | 98% | 4 | 정보없음 4 |
| The white company | 확장 | 95% | 4 | 정보없음 4 |

## 🔧 규칙 보완 (46)

페이지에 값이 있는데 못 뽑는다. 담당을 옮길 문제가 아니라 추출 규칙 문제다.

| 브랜드 | 지금 담당 | 채움 | 빈 상품 | 표본 |
|---|---|---:|---:|---|
| Loft | 확장 | 22% | 553 | 규칙누락 4 |
| Good American | 서버 | 89% | 73 | 규칙누락 4 |
| Wilson | 확장 | 58% | 46 | 규칙누락 3 · 정보없음 1 |
| J.mclaughlin | 헤드리스 | 91% | 45 | 규칙누락 4 |
| Nike | 헤드리스 | 92% | 42 | 규칙누락 2 · 성공 2 |
| Rails | 서버 | 87% | 41 | 규칙누락 4 |
| Cotton citizen | 서버 | 87% | 35 | 규칙누락 4 |
| Club monaco | 서버 | 82% | 32 | 규칙누락 4 |
| Gestuz | 헤드리스 | 96% | 25 | 규칙누락 4 |
| Alo | 서버 | 92% | 18 | 규칙누락 4 |
| Bassike | 서버 | 95% | 17 | 규칙누락 3 · 정보없음 1 |
| Frank & Eileen | 서버 | 97% | 16 | 규칙누락 4 |
| Spanx | 서버 | 83% | 14 | 정보없음 1 · 규칙누락 3 |
| Varley | 서버 | 95% | 14 | 규칙누락 4 |
| Mint velvet | 서버 | 97% | 13 | 정보없음 1 · 규칙누락 3 |
| Xirena | 서버 | 97% | 11 | 규칙누락 4 |
| Evereve | 서버 | 98% | 10 | 규칙누락 3 · 정보없음 1 |
| Outdoorvoices | 서버 | 93% | 10 | 규칙누락 4 |
| Draper James | 서버 | 95% | 9 | 규칙누락 3 · 정보없음 1 |
| Marine Layer | 서버 | 95% | 9 | 규칙누락 4 |
| Cotton on | 헤드리스 | 98% | 8 | 규칙누락 4 |
| Ulla Johnson | 서버 | 97% | 8 | 규칙누락 4 |
| vineyardvines | 서버 | 99% | 8 | 규칙누락 4 |
| ALC | 서버 | 99% | 5 | 규칙누락 4 |
| Damson Madder | 서버 | 98% | 5 | 규칙누락 4 |
| Faherty | 서버 | 98% | 5 | 정보없음 1 · 규칙누락 3 |
| Seasalt cornwall | 확장 | 98% | 5 | 규칙누락 4 |
| Whistles | 서버 | 98% | 5 | 규칙누락 4 |
| Bellerose | 서버 | 98% | 4 | 규칙누락 4 |
| Gap | 확장 | 99% | 4 | 규칙누락 4 |
| J.jill | 서버 | 96% | 4 | 규칙누락 4 |
| Z Supply | 서버 | 98% | 4 | 규칙누락 4 |
| Apiece Apart | 헤드리스 | 97% | 3 | 규칙누락 3 |
| Greyson | 서버 | 98% | 3 | 규칙누락 3 |
| Boden | 서버 | 99% | 3 | 규칙누락 3 |
| Veronica Beard | 서버 | 99% | 3 | 규칙누락 3 |
| Gerard darel | 헤드리스 | 99% | 2 | 규칙누락 2 |
| LNA | 서버 | 99% | 2 | 규칙누락 2 |
| Monsoon | 서버 | 99% | 2 | 규칙누락 2 |
| Ninety Percent | 서버 | 99% | 2 | 규칙누락 2 |
| Thread & supply | 서버 | 99% | 2 | 규칙누락 2 |
| Athleta | 확장 | 100% | 1 | 규칙누락 1 |
| Hobbs | 서버 | 100% | 1 | 규칙누락 1 |
| Lilla P | 서버 | 99% | 1 | 규칙누락 1 |
| Gymshark | 서버 | 100% | 1 | 규칙누락 1 |
| Velvet | 서버 | 100% | 1 | 규칙누락 1 |

