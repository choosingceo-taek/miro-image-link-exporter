# 목록 페이지 진단 (2026-12-13 07:53Z)

상품이 0개로 나오는 페이지를 진짜 크롬으로 열어 구조를 뜯어본 결과입니다.

## https://www.luckybrand.com/women/clothing/shirts/blouses

- HTTP **200** · 최종주소 `https://www.luckybrand.com/women/clothing/shirts/blouses`
- 제목: "Search | Lucky Brand"
- 링크 520개 · `<img>` 444개 · iframe 10개
- 링크 중 이미지가 딸린 것 160개 → 그중 주소를 뽑아낸 것 **159개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 1 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 2 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 145 · `data-src` 14

**성공한 카드의 class**: `product-tile__swatch swatch--color swatch--color-small  ` 60 · `product-tile__media-container component-overlay component-ov` 36 · `product-tile__swatch swatch--color swatch--color-small  sele` 32 · `product-tile__body-section product-tile__swatches flex flex-` 16 · `product-tile__swatch swatch--color swatch--color-small displ` 8 · `header-flyout__item level-1` 4 · `header-flyout__tile level-2 content-tile content-tile--size-` 2 · `header__main` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace`
  - 카드 class: `footer-links__item`
  - img 속성: (img 없음)
  - ```<li class="footer-links__item"> <a href="https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace" class="component-actions__cta link link--secondary " aria-label="Do Not Contact Me" style=""> Do Not Contact Me </a> </li>```

## https://www.carhartt.com/c/women-tops-tshirt

- HTTP **200** · 최종주소 `https://www.carhartt.com/c/women-tops-tshirt`
- 제목: "Women's T-Shirts | Carhartt"
- 링크 884개 · `<img>` 238개 · iframe 7개
- 링크 중 이미지가 딸린 것 108개 → 그중 주소를 뽑아낸 것 **93개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 15 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 21 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 93

**성공한 카드의 class**: `list-item ng-star-inserted` 65 · `cx-product-image-container` 19 · `wnESpotNav` 4 · `footer-nav-link ng-star-inserted` 4 · `(no class)` 1

**이미지가 안 붙은 상품 링크 표본**

- `/product/107391/womens-irvine-relaxed-t-shirt`
  - 카드 class: `cx-product-image-container`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<a _ngcontent-ng-c507543076="" tabindex="-1" class="cx-product-image-container" id="107391" data-sku="107391-RF2XSREG" data-position="1" href="/product/107391/womens-irvine-relaxed-t-shirt"><div _ngcontent-ng-c507543076="" class="product-image-wrapper"><!----><!----><a _ngcontent-ng-c507543076="" tabindex="0" role="button" mattooltiphidedelay="750" mattooltipposition="right" aria-haspopup="dialog"```
- `/product/107391/womens-irvine-relaxed-t-shirt?colorCode=RF2`
  - 카드 class: `product-grid-item`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<div _ngcontent-ng-c507543076="" class="product-grid-item"><span _ngcontent-ng-c507543076="" class="hover-border hover-border-right"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-left"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-bottom"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-top"></span><div _ngcontent-ng-```
- `/product/107391/womens-irvine-relaxed-t-shirt`
  - 카드 class: `product-grid-item`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<div _ngcontent-ng-c507543076="" class="product-grid-item"><span _ngcontent-ng-c507543076="" class="hover-border hover-border-right"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-left"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-bottom"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-top"></span><div _ngcontent-ng-```

## https://www.carhartt.com/c/women-hoodies-sweatshirts

- HTTP **200** · 최종주소 `https://www.carhartt.com/c/women-hoodies-sweatshirts`
- 제목: "Women's Hoodies & Sweatshirts: Free Shipping | Carhartt"
- 링크 882개 · `<img>` 228개 · iframe 5개
- 링크 중 이미지가 딸린 것 107개 → 그중 주소를 뽑아낸 것 **89개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 18 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 22 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 89

**성공한 카드의 class**: `list-item ng-star-inserted` 65 · `cx-product-image-container` 16 · `wnESpotNav` 4 · `footer-nav-link ng-star-inserted` 4

**이미지가 안 붙은 상품 링크 표본**

- `/product/107881/womens-marquette-varsity-sweatshirt`
  - 카드 class: `cx-product-image-container`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<a _ngcontent-ng-c507543076="" tabindex="-1" class="cx-product-image-container" id="107881" data-sku="107881-P86XSREG" data-position="1" href="/product/107881/womens-marquette-varsity-sweatshirt"><div _ngcontent-ng-c507543076="" class="product-image-wrapper"><!----><!----><a _ngcontent-ng-c507543076="" tabindex="0" role="button" mattooltiphidedelay="750" mattooltipposition="right" aria-haspopup="d```
- `/product/107881/womens-marquette-varsity-sweatshirt`
  - 카드 class: `product-grid-item`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<div _ngcontent-ng-c507543076="" class="product-grid-item"><span _ngcontent-ng-c507543076="" class="hover-border hover-border-right"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-left"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-bottom"></span><span _ngcontent-ng-c507543076="" class="hover-border hover-border-top"></span><div _ngcontent-ng-```
- `/product/107881/womens-marquette-varsity-sweatshirt`
  - 카드 class: `product-name product-name-link`
  - img 속성: (img 없음)
  - ```<a _ngcontent-ng-c507543076="" class="product-name product-name-link" data-sku="107881-P86XSREG" data-position="1" href="/product/107881/womens-marquette-varsity-sweatshirt"><h2 _ngcontent-ng-c507543076="" class="product-name-label">Women's Marquette Varsity Sweatshirt</h2></a>```

## https://www.carhartt.com/c/women-bibs-overalls

- HTTP **200** · 최종주소 `https://www.carhartt.com/c/women-bibs-overalls`
- 제목: "Womens Overalls & Coveralls - Outdoor & Work Bib Overalls & Coveralls for Women | Carhartt"
- 링크 835개 · `<img>` 178개 · iframe 5개
- 링크 중 이미지가 딸린 것 93개 → 그중 주소를 뽑아낸 것 **80개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 13 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 2 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 80

**성공한 카드의 class**: `list-item ng-star-inserted` 65 · `cx-product-image-container` 7 · `wnESpotNav` 4 · `footer-nav-link ng-star-inserted` 4

**이미지가 안 붙은 상품 링크 표본**

- `/product/106001/womens-ashland-bib-overall`
  - 카드 class: `product-name product-name-link`
  - img 속성: (img 없음)
  - ```<a _ngcontent-ng-c507543076="" class="product-name product-name-link" data-sku="106001-BRNXSTLL" data-position="1" href="/product/106001/womens-ashland-bib-overall"><h2 _ngcontent-ng-c507543076="" class="product-name-label">Women's Ashland Bib Overall</h2></a>```
- `/product/107097/womens-rainier-bib-overall`
  - 카드 class: `cx-product-image-container`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<a _ngcontent-ng-c507543076="" tabindex="-1" class="cx-product-image-container" id="107097" data-sku="107097-N04XSREG" data-position="2" href="/product/107097/womens-rainier-bib-overall"><div _ngcontent-ng-c507543076="" class="product-image-wrapper"><!----><!----><a _ngcontent-ng-c507543076="" tabindex="0" role="button" mattooltiphidedelay="750" mattooltipposition="right" aria-haspopup="dialog" cl```
- `/product/107097/womens-rainier-bib-overall`
  - 카드 class: `product-name product-name-link`
  - img 속성: (img 없음)
  - ```<a _ngcontent-ng-c507543076="" class="product-name product-name-link" data-sku="107097-N04XSREG" data-position="2" href="/product/107097/womens-rainier-bib-overall"><h2 _ngcontent-ng-c507543076="" class="product-name-label">Women's Rainier Bib Overall</h2></a>```

## https://www.carhartt.com/c/women-pants

- HTTP **200** · 최종주소 `https://www.carhartt.com/c/women-pants`
- 제목: "Womens Pants - Work & Casual Pants & Cargo Pants for Women | Carhartt"
- 링크 870개 · `<img>` 230개 · iframe 5개
- 링크 중 이미지가 딸린 것 109개 → 그중 주소를 뽑아낸 것 **84개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 25 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 7 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 84

**성공한 카드의 class**: `list-item ng-star-inserted` 65 · `cx-product-image-container` 11 · `wnESpotNav` 4 · `footer-nav-link ng-star-inserted` 4

**이미지가 안 붙은 상품 링크 표본**

- `/product/105113/womens-essential-ashland-pant`
  - 카드 class: `product-name product-name-link`
  - img 속성: (img 없음)
  - ```<a _ngcontent-ng-c507543076="" class="product-name product-name-link" data-sku="105113-N048TLL" data-position="1" href="/product/105113/womens-essential-ashland-pant"><h2 _ngcontent-ng-c507543076="" class="product-name-label">Women's Essential Ashland Pant</h2></a>```
- `/product/107065/womens-carpenter-canvas-pant`
  - 카드 class: `cx-product-image-container`
  - img 속성: `_ngcontent-ng-c507543076=` `src=/images/common/eye-black.svg` `alt=` `aria-hidden=true`
  - ```<a _ngcontent-ng-c507543076="" tabindex="-1" class="cx-product-image-container" id="107065" data-sku="107065-BRN8REG" data-position="2" href="/product/107065/womens-carpenter-canvas-pant"><div _ngcontent-ng-c507543076="" class="product-image-wrapper"><!----><!----><a _ngcontent-ng-c507543076="" tabindex="0" role="button" mattooltiphidedelay="750" mattooltipposition="right" aria-haspopup="dialog" c```
- `/product/107065/womens-carpenter-canvas-pant`
  - 카드 class: `product-name product-name-link`
  - img 속성: (img 없음)
  - ```<a _ngcontent-ng-c507543076="" class="product-name product-name-link" data-sku="107065-BRN8REG" data-position="2" href="/product/107065/womens-carpenter-canvas-pant"><h2 _ngcontent-ng-c507543076="" class="product-name-label">Women's Carpenter Canvas Pant</h2></a>```

