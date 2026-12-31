# 목록 페이지 진단 (2026-12-31 00:21Z)

상품이 0개로 나오는 페이지를 진짜 크롬으로 열어 구조를 뜯어본 결과입니다.

## https://leset.com/collections/sweat-sets

- HTTP **200** · 최종주소 `https://leset.com/collections/sweat-sets`
- 제목: "Sweat Sets – LESET"
- 링크 998개 · `<img>` 29개 · iframe 10개
- 링크 중 이미지가 딸린 것 36개 → 그중 주소를 뽑아낸 것 **30개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 6 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |

**주소를 찾은 속성**: `src` 30

**성공한 카드의 class**: `megamenu-updated__image-item` 12 · `menu__item menu__item-megamenu p-relative fw-level_1` 6 · `megamenu__column megamenu__column-image_landscape` 5 · `megamenu-updated__default-image-item` 2 · `h1 site-header__logo` 2 · `image` 1 · `rivo-slideout__container rivo-aw-logged-out` 1 · `rivo-aw-home-featured-content-wrapper` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://leset.com/pages/le-gift-guide-2026`
  - 카드 class: `announcement-link`
  - img 속성: (img 없음)
  - ```<a class="announcement-link" href="https://leset.com/pages/le-gift-guide-2026" tabindex="-1"> <span class="announcement-link-text ">DISCOVER LE GIFT GUIDE</span> </a>```
- `/products/egift-card`
  - 카드 class: `nav__item`
  - img 속성: (img 없음)
  - ```<li class="nav__item"> <a href="/products/egift-card" class="footer__nav__link d-inline-block pt-8 pb-8 pr-0 pl-0">Gift Cards</a> </li>```
- `#rivo-vip-tier--385144`
  - 카드 class: `rivo-aw-list-with-icon-item rivo-plain-link`
  - img 속성: (img 없음)
  - ```<a class="rivo-aw-list-with-icon-item rivo-plain-link" rivo-ax-bind:href="'#rivo-vip-tier--' + tier.id" rivo-ax-on:click="changePage('rivo-vip-tier', tier.id)" href="#rivo-vip-tier--385144"> <div class="rivo-aw-list-with-icon-item-icon" aria-hidden="true" rivo-ax-html="vipTierIconHtml(tier)"><div class="rivo-aw-vip-tier-icon" aria-hidden="true"><svg aria-hidden="true" focusable="false" xmlns="http```

## https://www.luckybrand.com/women/clothing/shirts/blouses

- HTTP **200** · 최종주소 `https://www.luckybrand.com/women/clothing/shirts/blouses`
- 제목: "Search | Lucky Brand"
- 링크 504개 · `<img>` 437개 · iframe 11개
- 링크 중 이미지가 딸린 것 151개 → 그중 주소를 뽑아낸 것 **150개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 1 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 2 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 133 · `data-src` 17

**성공한 카드의 class**: `product-tile__swatch swatch--color swatch--color-small  ` 53 · `product-tile__media-container component-overlay component-ov` 36 · `product-tile__swatch swatch--color swatch--color-small  sele` 33 · `product-tile__body-section product-tile__swatches flex flex-` 14 · `product-tile__swatch swatch--color swatch--color-small displ` 7 · `header-flyout__item level-1` 4 · `header-flyout__tile level-2 content-tile content-tile--size-` 2 · `header__main` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace`
  - 카드 class: `footer-links__item`
  - img 속성: (img 없음)
  - ```<li class="footer-links__item"> <a href="https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace" class="component-actions__cta link link--secondary " aria-label="Do Not Contact Me" style=""> Do Not Contact Me </a> </li>```

