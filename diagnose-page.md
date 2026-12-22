# 목록 페이지 진단 (2026-12-22 23:41Z)

상품이 0개로 나오는 페이지를 진짜 크롬으로 열어 구조를 뜯어본 결과입니다.

## https://leset.com/collections/sweat-sets

- HTTP **200** · 최종주소 `https://leset.com/collections/sweat-sets`
- 제목: "Sweat Sets – LESET"
- 링크 1013개 · `<img>` 29개 · iframe 8개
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
- `/pages/le-gift-guide-2026`
  - 카드 class: `mobile-sub-navigation__link`
  - img 속성: (img 없음)
  - ```<a href="/pages/le-gift-guide-2026" class="mobile-sub-navigation__link">Gifts</a>```
- `/pages/le-gift-guide-2026`
  - 카드 class: `mobile-accordion-item`
  - img 속성: (img 없음)
  - ```<li class="mobile-accordion-item"> <div class="mobile-accordion-header"> <a href="/pages/le-gift-guide-2026" class="mobile-accordion-title">Gift Guide</a> <button type="button" class="mobile-accordion-toggle" aria-expanded="false"> <span class="toggle-icon">+</span> </button> </div> <div class="mobile-accordion-content"> <ul class="mobile-accordion-list"> <!-- CUSTOM SIDEBAR DRAWER LOGIC START -->```

## https://www.luckybrand.com/women/clothing/shirts/blouses

- HTTP **200** · 최종주소 `https://www.luckybrand.com/women/clothing/shirts/blouses`
- 제목: "Search | Lucky Brand"
- 링크 522개 · `<img>` 444개 · iframe 10개
- 링크 중 이미지가 딸린 것 160개 → 그중 주소를 뽑아낸 것 **159개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 1 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 2 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 142 · `data-src` 17

**성공한 카드의 class**: `product-tile__swatch swatch--color swatch--color-small  ` 60 · `product-tile__media-container component-overlay component-ov` 36 · `product-tile__swatch swatch--color swatch--color-small  sele` 32 · `product-tile__body-section product-tile__swatches flex flex-` 16 · `product-tile__swatch swatch--color swatch--color-small displ` 8 · `header-flyout__item level-1` 4 · `header-flyout__tile level-2 content-tile content-tile--size-` 2 · `header__main` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace`
  - 카드 class: `footer-links__item`
  - img 속성: (img 없음)
  - ```<li class="footer-links__item"> <a href="https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace" class="component-actions__cta link link--secondary " aria-label="Do Not Contact Me" style=""> Do Not Contact Me </a> </li>```

## https://www.seasaltcornwall.com/clothing/jumpers-cardigans

- HTTP **200** · 최종주소 `https://www.seasaltcornwall.com/clothing/jumpers-cardigans`
- 제목: "Women's Cardigans and Jumpers - Knitwear - Seasalt Cornwall"
- 링크 688개 · `<img>` 294개 · iframe 6개
- 링크 중 이미지가 딸린 것 137개 → 그중 주소를 뽑아낸 것 **107개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 30 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| <source srcset> 로만 있음 | 5 | picture 태그 — 수집기가 이미 보지만 카드 범위가 안 맞을 수 있습니다 |
| CSS 배경으로 깔림 | 1 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 107

**성공한 카드의 class**: `product photo product-item-photo` 36 · `pagebuilder-column mma-column` 16 · `am-swatch-wrapper item swatch-option-link-layered
          ` 12 · `pagebuilder-column` 11 · `pagebuilder-column seasalt-menu-carousel-item` 10 · `seasalt-menu-mobile__item  seasalt-menu-mobile__item--parent` 8 · `seasalt-menu-desktop__item  seasalt-menu-desktop__item--pare` 8 · `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-i` 4

**이미지가 안 붙은 상품 링크 표본**

- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2" style="display: block;"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-7551" class="seasalt-menu-mobile__inner-link" aria-label="Go to Seasalt's Impact Report page." id="mobile-seasalt-life-sustainability-seasalt-s-impact-report" style="display: flex;"> Seasalt's Impact Report </a> </l```
- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-8151" class="seasalt-menu-desktop__inner-link" aria-label="Go to Seasalt's Impact Report page." id="desktop-seasalt-life-column-3---sustainability-column-2-sub-column-1---sustainability-seasalt-s-impact-report"> Seasalt's Impact Report <```
- `/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf`
  - 카드 class: `store-link`
  - img 속성: (img 없음)
  - ```<li class="store-link"> <a tabindex="0" href="/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf">Modern Slavery Statement</a> </li>```

## https://www.seasaltcornwall.com/clothing/shirts-blouses

- HTTP **200** · 최종주소 `https://www.seasaltcornwall.com/clothing/shirts-blouses`
- 제목: "Women's Shirts and Blouses - Seasalt Cornwall"
- 링크 669개 · `<img>` 264개 · iframe 6개
- 링크 중 이미지가 딸린 것 136개 → 그중 주소를 뽑아낸 것 **106개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 30 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| <source srcset> 로만 있음 | 5 | picture 태그 — 수집기가 이미 보지만 카드 범위가 안 맞을 수 있습니다 |
| CSS 배경으로 깔림 | 1 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 106

**성공한 카드의 class**: `product photo product-item-photo` 36 · `pagebuilder-column mma-column` 16 · `pagebuilder-column` 11 · `am-swatch-wrapper item swatch-option-link-layered
          ` 11 · `pagebuilder-column seasalt-menu-carousel-item` 10 · `seasalt-menu-mobile__item  seasalt-menu-mobile__item--parent` 8 · `seasalt-menu-desktop__item  seasalt-menu-desktop__item--pare` 8 · `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-i` 4

**이미지가 안 붙은 상품 링크 표본**

- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2" style="display: block;"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-7551" class="seasalt-menu-mobile__inner-link" aria-label="Go to Seasalt's Impact Report page." id="mobile-seasalt-life-sustainability-seasalt-s-impact-report" style="display: flex;"> Seasalt's Impact Report </a> </l```
- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-8151" class="seasalt-menu-desktop__inner-link" aria-label="Go to Seasalt's Impact Report page." id="desktop-seasalt-life-column-3---sustainability-column-2-sub-column-1---sustainability-seasalt-s-impact-report"> Seasalt's Impact Report <```
- `/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf`
  - 카드 class: `store-link`
  - img 속성: (img 없음)
  - ```<li class="store-link"> <a tabindex="0" href="/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf">Modern Slavery Statement</a> </li>```

## https://www.seasaltcornwall.com/clothing/dresses

- HTTP **200** · 최종주소 `https://www.seasaltcornwall.com/clothing/dresses`
- 제목: "Women's Dresses - Seasalt Cornwall"
- 링크 692개 · `<img>` 268개 · iframe 6개
- 링크 중 이미지가 딸린 것 135개 → 그중 주소를 뽑아낸 것 **105개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 30 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| <source srcset> 로만 있음 | 5 | picture 태그 — 수집기가 이미 보지만 카드 범위가 안 맞을 수 있습니다 |
| CSS 배경으로 깔림 | 1 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 105

**성공한 카드의 class**: `product photo product-item-photo` 36 · `pagebuilder-column mma-column` 16 · `pagebuilder-column` 11 · `pagebuilder-column seasalt-menu-carousel-item` 10 · `am-swatch-wrapper item swatch-option-link-layered
          ` 10 · `seasalt-menu-mobile__item  seasalt-menu-mobile__item--parent` 8 · `seasalt-menu-desktop__item  seasalt-menu-desktop__item--pare` 8 · `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-i` 4

**이미지가 안 붙은 상품 링크 표본**

- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2" style="display: block;"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-7551" class="seasalt-menu-mobile__inner-link" aria-label="Go to Seasalt's Impact Report page." id="mobile-seasalt-life-sustainability-seasalt-s-impact-report" style="display: flex;"> Seasalt's Impact Report </a> </l```
- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-8151" class="seasalt-menu-desktop__inner-link" aria-label="Go to Seasalt's Impact Report page." id="desktop-seasalt-life-column-3---sustainability-column-2-sub-column-1---sustainability-seasalt-s-impact-report"> Seasalt's Impact Report <```
- `/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf`
  - 카드 class: `store-link`
  - img 속성: (img 없음)
  - ```<li class="store-link"> <a tabindex="0" href="/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf">Modern Slavery Statement</a> </li>```

## https://www.seasaltcornwall.com/clothing/trousers-leggings-cropped

- HTTP **200** · 최종주소 `https://www.seasaltcornwall.com/clothing/trousers-leggings-cropped`
- 제목: "Women's Trousers and Leggings - Seasalt Cornwall"
- 링크 686개 · `<img>` 262개 · iframe 6개
- 링크 중 이미지가 딸린 것 136개 → 그중 주소를 뽑아낸 것 **106개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 30 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| <source srcset> 로만 있음 | 5 | picture 태그 — 수집기가 이미 보지만 카드 범위가 안 맞을 수 있습니다 |
| CSS 배경으로 깔림 | 1 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 106

**성공한 카드의 class**: `product photo product-item-photo` 36 · `pagebuilder-column mma-column` 16 · `pagebuilder-column` 11 · `am-swatch-wrapper item swatch-option-link-layered
          ` 11 · `pagebuilder-column seasalt-menu-carousel-item` 10 · `seasalt-menu-mobile__item  seasalt-menu-mobile__item--parent` 8 · `seasalt-menu-desktop__item  seasalt-menu-desktop__item--pare` 8 · `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-i` 4

**이미지가 안 붙은 상품 링크 표본**

- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-mobile__inner-item seasalt-menu-mobile__inner-item--level2" style="display: block;"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-7551" class="seasalt-menu-mobile__inner-link" aria-label="Go to Seasalt's Impact Report page." id="mobile-seasalt-life-sustainability-seasalt-s-impact-report" style="display: flex;"> Seasalt's Impact Report </a> </l```
- `/media/pdf/Impact_Report_2025-2026_Compressed.pdf`
  - 카드 class: `seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3`
  - img 속성: (img 없음)
  - ```<li class="seasalt-menu-desktop__inner-item seasalt-menu-desktop__inner-item--level3"> <a href="/media/pdf/Impact_Report_2025-2026_Compressed.pdf" data-menu="menu-8151" class="seasalt-menu-desktop__inner-link" aria-label="Go to Seasalt's Impact Report page." id="desktop-seasalt-life-column-3---sustainability-column-2-sub-column-1---sustainability-seasalt-s-impact-report"> Seasalt's Impact Report <```
- `/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf`
  - 카드 class: `store-link`
  - img 속성: (img 없음)
  - ```<li class="store-link"> <a tabindex="0" href="/media/pdf/Supply_Chain_Transparency-Modern_Slavery-and-Responsible_Sourcing_Report-2025.pdf">Modern Slavery Statement</a> </li>```

