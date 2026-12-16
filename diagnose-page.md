# 목록 페이지 진단 (2026-12-16 08:53Z)

상품이 0개로 나오는 페이지를 진짜 크롬으로 열어 구조를 뜯어본 결과입니다.

## https://www.luckybrand.com/women/clothing/shirts/blouses

- HTTP **200** · 최종주소 `https://www.luckybrand.com/women/clothing/shirts/blouses`
- 제목: "Search | Lucky Brand"
- 링크 518개 · `<img>` 440개 · iframe 10개
- 링크 중 이미지가 딸린 것 154개 → 그중 주소를 뽑아낸 것 **153개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 1 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 2 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 132 · `data-src` 21

**성공한 카드의 class**: `product-tile__swatch swatch--color swatch--color-small  ` 56 · `product-tile__media-container component-overlay component-ov` 36 · `product-tile__swatch swatch--color swatch--color-small  sele` 33 · `product-tile__body-section product-tile__swatches flex flex-` 14 · `product-tile__swatch swatch--color swatch--color-small displ` 7 · `header-flyout__item level-1` 4 · `header-flyout__tile level-2 content-tile content-tile--size-` 2 · `header__main` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace`
  - 카드 class: `footer-links__item`
  - img 속성: (img 없음)
  - ```<li class="footer-links__item"> <a href="https://privacyportal.onetrust.com/webform/4e8b8273-2a8b-473f-a58c-2ea803edfdaf/4e59f2cb-1974-4262-a573-9f73c1e0bace" class="component-actions__cta link link--secondary " aria-label="Do Not Contact Me" style=""> Do Not Contact Me </a> </li>```

## https://www.gap.com/browse/women/t-shirts-and-tanks?cid=17076&nav=meganav%3AWomen%3ACategories%3AT-Shirts+%26+Tanks#pageId=0&department=136

- HTTP **200** · 최종주소 `https://www.gap.com/browse/women/t-shirts-and-tanks?cid=17076&nav=meganav%3AWomen%3ACategories%3AT-Shirts+%26+Tanks#pageId=0&department=136`
- 제목: "Women's T-Shirts & Tank Tops | Gap"
- 링크 1465개 · `<img>` 1025개 · iframe 17개
- 링크 중 이미지가 딸린 것 225개 → 그중 주소를 뽑아낸 것 **222개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 3 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 1 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 222

**성공한 카드의 class**: `plp_product-image` 199 · `(no class)` 9 · `catnav--item` 8 · `z-1 relative gap` 5 · `catnav--item--link` 1

**이미지가 안 붙은 상품 링크 표본**

- `https://gap.attn.tv/p/M6l/landing-page?tid=gpem123719&mweb=true`
  - img 속성: (img 없음)
  - ```<li data-testid="footer-customer-links-desktop-item-2"><a href="https://gap.attn.tv/p/M6l/landing-page?tid=gpem123719&amp;mweb=true" class="fds_link fds__core-web-link-regular sw_footer__customer-links-desktop__link fds__core-web-subhead fds_link--subtle fds_link--regular fds_link--disable-visited-style">Sign up for texts</a></li>```
- `https://www.gapinc.com/en-us/consumer-privacy-policy#otnotice-section-cbe55da1-ad03-45b8-8017-fb73d4a1fb5e`
  - 카드 class: `sw_footer__legal__link-item fds__global-navigation-caption`
  - img 속성: (img 없음)
  - ```<li data-testid="footer-legal-link-3" class="sw_footer__legal__link-item fds__global-navigation-caption"><a target="_blank" href="https://www.gapinc.com/en-us/consumer-privacy-policy#otnotice-section-cbe55da1-ad03-45b8-8017-fb73d4a1fb5e" class="fds_link fds__core-web-link-regular sw_footer__legal__link fds__global-navigation-caption fds_link--subtle fds_link--regular fds_link--disable-visited-styl```
- `https://privacyportal.onetrust.com/webform/e1cf9ab6-fc39-4557-b4ef-4393861dad52/5069878c-b35b-463f-a1ee-b8d846c30070`
  - img 속성: (img 없음)
  - ```<a href="https://privacyportal.onetrust.com/webform/e1cf9ab6-fc39-4557-b4ef-4393861dad52/5069878c-b35b-463f-a1ee-b8d846c30070" target="_blank" style="color:#007bff;font-weight:bold" rel="nofollow noopener noreferrer">this Webform</a>```

## https://bananarepublic.gap.com/browse/women/t-shirts?cid=1055063&nav=meganav%3AWOMEN%3AWOMEN%27S+CLOTHING%3AT-Shirts+%26+Tanks#department=136

- HTTP **200** · 최종주소 `https://bananarepublic.gap.com/browse/women/t-shirts?cid=1055063&nav=meganav%3AWOMEN%3AWOMEN%27S+CLOTHING%3AT-Shirts+%26+Tanks#department=136`
- 제목: "Women's T-Shirts & Tees | Banana Republic"
- 링크 691개 · `<img>` 240개 · iframe 16개
- 링크 중 이미지가 딸린 것 120개 → 그중 주소를 뽑아낸 것 **117개**

| 증상 | 개수 | 뜻 |
|---|---:|---|
| img 는 있는데 주소가 비어 있음 | 3 | 지연 로딩. 아래 '못 보던 속성'을 수집기에 추가하면 됩니다 |
| CSS 배경으로 깔림 | 108 | 스타일시트 배경은 인라인 style 검사로 안 잡힙니다 |

**주소를 찾은 속성**: `src` 117

**성공한 카드의 class**: `plp_product-image` 108 · `z-1 relative br` 5 · `sds_relative` 4

**이미지가 안 붙은 상품 링크 표본**

- `https://privacyportal.onetrust.com/webform/e1cf9ab6-fc39-4557-b4ef-4393861dad52/5069878c-b35b-463f-a1ee-b8d846c30070`
  - img 속성: (img 없음)
  - ```<a href="https://privacyportal.onetrust.com/webform/e1cf9ab6-fc39-4557-b4ef-4393861dad52/5069878c-b35b-463f-a1ee-b8d846c30070" target="_blank" style="color:#007bff;font-weight:bold" rel="nofollow noopener noreferrer">this Webform</a>```

