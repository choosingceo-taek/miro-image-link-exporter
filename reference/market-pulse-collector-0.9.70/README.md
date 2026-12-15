# Market Pulse Collector — v0.4.0

## v0.4.0: 등록한 6개 브랜드 수집 연결

- Urban Outfitters, Garage, Pull&Bear, Bershka, Edikted, Cotton On의 상품 링크와 상세 읽기를 연결했습니다. 기존 chrome.storage.local의 카테고리 설정/리서치 행을 초기화하지 않습니다.
- Chrome에서 위 사이트의 접근 권한 확인이 나올 수 있습니다. 확장을 새로고침한 뒤 권한을 허용하고 수집 창을 다시 여세요.
- 왼쪽 동그라미로 행 선택 → 해당 행의 **↗**로 설정한 카테고리 열기 → 페이지에서 상품을 로드 → 수집 창에서 **Read page → Collect items**. 이미 연결된 카테고리 탭이 있으면 재사용합니다. 여러 행에서 Read page로 링크를 모은 뒤 Collect items는 준비된 연결 행들을 순서대로 처리합니다.
- 상품 상세의 JSON-LD Product / ProductGroup을 먼저 읽고, 없을 때는 렌더링된 상품명·상품 설명·상품 이미지 등의 필드로 보완합니다. 소재를 찾지 못하면 미확인으로 남기며, soft-only 조건에서는 확인되지 않은 상품이 제외될 수 있습니다.
- Garage는 같은 행에서 동일 상품명도 중복 제거합니다. 브랜드 이름을 입점 브랜드명으로 잘못 저장하지 않고 리서치 대상 브랜드로 기록합니다.
- 현재 페이지에 로드된 상품 범위에서 읽습니다. 카테고리 전체 자동 페이지 순회 기능은 아닙니다. 사이트 접속 확인 화면에서는 중지합니다.
- 나머지 브랜드와 Top/Dress 전용 규칙은 여전히 준비 중입니다. 위 6개 브랜드의 Bottoms / New Arrivals가 실행 대상입니다.
- 코드 검사와 샘플 데이터 검증 28개 통과. 기존 저장된 Bershka/Pull&Bear 페이지 링크에서도 각각 상품 링크 20개/11개 인식을 확인했습니다. 사용자 Chrome의 6개 실제 사이트 전체 수집 성공을 확인한 결과는 아닙니다.

## v0.3.0: 카테고리 / 조건 / 브랜드별 주소

- 카테고리는 **Bottoms / New Arrivals / Top / Dress**. Bottoms 소분류는 **All / Skirt / Leggings / Shorts / Pants**입니다. Skirt 분류에는 Skort도 포함합니다.
- **Conditions**는 별도 버튼입니다. All styles는 데님·스웻팬츠를 자동으로 제외하지 않습니다. Soft Bottom preset은 이전 제외 조건과 소프트 소재 확인 조건을 적용합니다. 개별 제외 체크와 soft-only 체크를 각각 바꿀 수 있습니다.
- 기존 Soft Bottom 리서치는 Bottoms + All + Soft Bottom 조건으로 자동 전환되어 조건을 유지합니다. 새로 추가한 행의 기본 조건은 All styles입니다.
- 이미 상품 링크를 읽은 행은 조건/분류가 잠깁니다. 변경하려면 결과 저장 후 New research 또는 새 행을 사용합니다.
- **Admin → 0000 → 브랜드 선택**으로 카테고리 주소를 설정합니다. 비밀번호는 로컬 설정 화면 잠금이며 서버 인증이나 팀별 접근 제어가 아닙니다. 설정은 해당 Chrome 확장 저장소에만 보관됩니다.
- Display name: 앱에서 소분류에 보여줄 이름. Site navigation: 사이트에서 찾아가는 메뉴 이름. Category URL: 실제 방문할 페이지 주소.
- UO 기본 연결: Bottoms/All → womens-bottoms, Skirt → skirts, Pants → womens-pants, Shorts → womens-shorts. Leggings / New Arrivals 등 비어 있는 주소는 직접 등록합니다.
- 원래 확장 프로그램을 열었던 사이트 탭에서 원하는 카테고리로 이동한 뒤 **Use source tab**으로 주소를 가져오거나 직접 붙여 넣습니다. 마지막에 **Save settings**를 누릅니다. 매핑을 저장하는 데 CSS 선택자 입력은 필요 없습니다.
- 같은 Category/Subcategory에 여러 행을 등록하면 해당 분류의 여러 주소를 연결합니다. 메인 행의 **↗**를 누르면 연결된 페이지들을 열고, 해당 페이지들이 로드되면 **Read page**로 읽습니다. 원래 탭의 주소가 설정한 분류와 다르면 읽지 않습니다.
- **Export settings**로 주소 설정 백업 JSON을 저장할 수 있습니다. 현재 파일 불러오기/팀 공유는 미연결입니다.
- 주소 설정과 브랜드별 상품 추출 어댑터는 별도입니다. v0.4.0 연결 브랜드는 위 6개이며 나머지는 설정 저장만 가능합니다. Top/Dress 추출 규칙도 추후 연결입니다.
- New Arrivals는 기본 All styles 조건에서 처음 100개를 분류 구분 없이 확인합니다. 조건 버튼을 따로 바꾸면 그 조건을 적용합니다. 최신순은 사이트에서 직접 선택하며 자동 검증됨으로 표시하지 않습니다.

### 업데이트
실행 중인 수집이 끝나면 Export JSON으로 결과를 저장합니다. `chrome://extensions`에서 확장을 새로고침하고 수집 창을 다시 여세요. 화면 오른쪽 위에 Admin 버튼이 나타납니다.

## 설치
1. 크롬 주소창에 `chrome://extensions` 입력.
2. 오른쪽 위 **개발자 모드** 켜기.
3. **압축해제된 확장 프로그램을 로드합니다** 클릭.
4. 이 `extension` 폴더 선택. 설치 파일이나 API 키는 필요 없습니다.

## 사용
1. UO 우먼즈의 원하는 바텀 카테고리로 이동하고 최신순을 직접 선택합니다.
2. 상품을 아래로 스크롤하여 로드합니다.
3. 크롬 확장 프로그램 메뉴에서 **Market Pulse Collector** 클릭.
4. 수집 창에서 브랜드·카테고리·소분류·조건을 선택하고 **Read page** 클릭. 필요하면 행의 ↗로 설정된 페이지를 먼저 엽니다.
5. **Collect items** 클릭. 원래 사이트 탭과 수집 창을 유지하세요. 상세 페이지를 별도 브라우저 탭으로 하나씩 열어 읽고 해당 탭을 닫습니다. 별도 HTTP fetch는 사용하지 않습니다.
6. 결과를 확인하고 **Export JSON** 클릭.

추가 페이지는 연결된 탭에서 이동한 뒤 같은 수집 창에서 **Read page**를 누르면 합쳐집니다. Bottoms는 조건 충족 최대 50개 / 상세 조회 최대 200개, New Arrivals는 처음 100개 링크가 대상입니다. 한 번에 한 수집 창을 사용하세요. 중간 결과와 이전 수집 상품의 URL은 크롬 로컬 저장소에 보관됩니다. **New research**는 현재 결과를 비우고 설정 행·제외 조건·이전 수집 URL 이력을 유지합니다. **Retry failed items**는 Review log 안에 있습니다.

## 현재 범위와 한계
- 6개 브랜드용 개발 버전입니다. 실제 크롬에 설치하여 사이트별 동작 검증이 필요합니다.
- 렌더링된 상세 페이지의 JSON-LD 상품 정보를 읽습니다. 해당 정보가 없으면 검토 목록에 남습니다.
- main 영역의 링크를 브랜드별 상품 주소 패턴으로 걸러 읽으며, 인식되는 추천 영역을 제외합니다. 사이트 구조에 따라 추천 링크가 섞일 가능성은 남아 있습니다.
- 원래 목록 순서를 유지하며 최신순이 자동 검증됐다고 표시하지 않습니다.
- 데님·카고·조거·스웻팬츠·레더·우븐 제외는 Conditions에서 선택한 경우에만 적용합니다. 정확한 혼용률은 원문에서 확인될 때만 저장합니다.
- 가격 통화와 컬러는 구조화 정보에 있을 때만 저장합니다. 실제 출시일을 추정하지 않습니다.
- 접속 제한 화면이 보이면 중지하고 해당 탭을 남겨 사용자가 확인할 수 있게 합니다. 제한 해제나 우회 기능은 없습니다. 유료 API/AI 호출, 이미지 다운로드가 없습니다.
- JSON 저장까지 지원합니다. Market Pulse 화면으로 자동 전송하거나 팀 공유하는 연결은 아직 없습니다.

Chrome 구현 근거: https://developer.chrome.com/docs/extensions/reference/api/scripting 및 https://developer.chrome.com/docs/extensions/develop/concepts/network-requests

## 검증
브라우저 미리보기에서 관리자 잠금·설정 저장·재접속 유지·잘못된 주소 거절·조건 변경을 확인했습니다. 자동 검사는 `node --test extension/*.test.mjs`로 실행합니다. 실제 브랜드의 상품 수집 성공은 해당 사이트 세션에서 별도 확인해야 합니다.

## 0.8.1 — Edikted
Edikted ProductGroup descriptions/images are retained for size variants. Explicit description fiber lists take precedence over generic Knit material. Shopify/Edikted thumbnail URLs use larger versions of the same asset. Reload the extension in chrome://extensions and reopen the collector; saved settings are preserved. Previously exported JSON is not automatically changed.

## 0.8.2 — Setup mapping
Bottom/Bottoms and capitalization variants share a single category. All uses its explicit URL when configured; otherwise it visits all saved URLs under that category. Brand changes select a configured category and subcategory. Saved settings sync across collector windows; active queues retain their frozen settings. Added basic product URL and structured-data connections for remaining built-in brands, with required host permissions. Live extraction for those brands still needs per-brand verification.

## 0.8.3 — Explicit admin scopes only
Setup dropdowns show only registered category/subcategory pairs. All is never injected or aggregated; it requires an explicit Admin mapping. Empty rows with obsolete selections use the first registered scope; rows containing captured data keep their original scope and show a selection placeholder if it is no longer registered.

## 0.8.4 — Infinite-scroll category reading
When no Next/Load more control exists, scroll to the collection bottom and resnapshot product links. Require four consecutive quiet rounds with no visible loading indicator at the bottom before marking the scan complete. New batches reset the quiet counter. Cancellation and the 100-pass safety limit remain; safety-limited runs are partial. Re-run Read page on previously scanned categories to discover missing items. Verified delayed 20/40/65-item batches in tests; actual installed Chrome behavior still needs user verification.

## 0.8.5 — Stop reading at requested count
Top items now limits category discovery as well as detail collection. Stop at the requested unique product-link count across saved routes; skip further scrolling, pagination and remaining routes. Blank remains unlimited (subject to the scan safety limit). Snapshot the initial listing before any lazy-load scroll. Raising a previously reached limit triggers another scan. Verified limit=50 with 80 rendered links and duplicate/prior-route quota tests.

## 0.9.0 — Products / Banners
Banners mode reads saved Admin banner sources using normal Chrome tabs, collecting large editorial image candidates from main content, including responsive and inline background images. Product-card links, navigation and small logos are excluded; image classification is heuristic and can be reviewed/removed before export. Five bounded scroll passes per source; unactivated slides, video and complex CSS backgrounds are not guaranteed. Images remain external URLs. Drafts/folders and JSON now preserve separate products/banners arrays; banner-only JSON is supported by Market Pulse.

Banner text and paths: preserve headline, full nearby HTML text, image alt text, source page and separate CTA label/destination entries. Exact HTTPS destinations including query parameters are retained. Only URLs exposed in href/data-href/data-url are captured; JS-only actions are not guessed. Text embedded in image pixels requires OCR and is not included in this version.

## 0.9.1 — Observed color assortment
Named color swatches and ProductGroup color variants are recorded as color_options (name, observed URL and image when exposed). Duplicate styles merge their color options rather than dropping them. Original selected color remains distinct. This is observed assortment, not a guarantee of complete inventory or size availability. Previously discarded colors require re-reading the product.

## 0.9.2 — Brandy page-content transition
Observed live: clothing-pants initially renders 20 product links; explicit page 2 renders 40 including cached page 1. Head contains link rel=next; official collection-infinite-scroll.js caches previous pages and changes history state. Follow declared next links and wait for a changed product-link signature and matching data-grid-page metadata before accepting a navigation result. Unchanged content times out as partial, never complete. Requested item count still stops reading immediately. UI header displays extension version to identify stale installed copies.

## 0.9.3 — Motel Rocks and Aritzia recovery
Normalize product images from protocol-relative URLs, allowed brand HTTP sources and encoded query strings. Motel material is read from its FABRIC DETAILS & CARE accordion; prefer secure OG image fallback. Wait for usable structured product fields rather than returning as soon as any Product token exists. Listing fallbacks use product-card names and sibling images. Retry failed items then Collect items replaces unavailable placeholders. Banner srcset parsing preserves commas inside Cloudinary URLs (Aritzia). Read picture sources and CSS/pseudo-element backgrounds. Product-linked editorial heroes are retained while ordinary product tiles remain excluded. Video posters are preferred; posterless decoded video can be captured as a bounded 900px JPEG frame with its video source preserved. Browser CORS/loading failures remain explicit warnings. Captured frames are embedded in JSON and increase its size; ordinary images remain links.

## 0.9.4 — Repair missing details and official listing fallback
Aritzia opens Details, explicitly selects the Details tab and reads the Content line in materials-and-care-copy, preserving shell/lining sections. Verified Abbott Pant (100% leather; Lining: 100% cupro) and Smooth Matter Getaway Skirt (92% polyester, 8% elastane) in the public browser. Locale redirects remain allowed.

Repair missing details now directly revisits only incomplete products in selected setup rows (otherwise the active row). Fills missing fields in place, preserving healthy fields, IDs, order and other products; no Read page/Collect step is needed for this repair. Image load failures enable repair too. Browser restrictions remain explicit and can stop the operation. Reload the extension and reopen the collector to use 0.9.4; existing drafts are retained.

Motel Rocks can expose an empty Voyado grid while providing the official collection inside noscript. Use that product list, follow its declared next link, and stop at its declared total. The supplied new-trousers URL showed total 17, with 16 on page 1 and 1 on page 2. Re-run Read page to discover items absent from an earlier scan. Unit tests cover fallback detection, pagination accumulation, repair scoping and preservation; installed extension verification still requires the user's Chrome reload/run.

## 0.9.5 — Remove collected cards before export
Product and banner cards expose a small matching outline trash button on hover or keyboard focus (always visible on touch). Removal updates the saved research folder and the arrays used by JSON export, including product coverage counts. Product review entries are removed; processed URLs remain processed so Collect does not immediately restore deleted products. Controls are disabled during collection/repair. This affects the current collector research only, not previously downloaded JSON or imported Market Pulse editions. Reload the extension and reopen the collector to use this version.


## 0.9.7 — Hollister pagination and full banner scrolling
Observed Hollister womens-bottoms: 90 color cards expose 51 unique product paths; seq query parameters distinguish colors of the same style. Unique-style detected count stays deduplicated. Next uses the accessible label Go to next page, now recognized. Scroll each page in overlapping viewport steps and resnapshot before activating pagination; after a button click, wait for changed product content and report timeout as partial. Requested Top items still stops discovery early; blank scans without an item quota. Safety limit increased to 300 scan passes to accommodate incremental scrolling.

Banner collection now uses incremental scrolling with four quiet bottom snapshots, rather than five fixed passes; a 100-pass safety stop is explicitly reported. Hollister .tout containers scope campaign copy, headline and CTA links instead of a whole homepage wrapper. Posters and existing video-frame fallback remain supported. Public browser confirmed delayed below-fold campaign images, multiple color listings and exact Next button markup; regression tests cover scroll-before-Next, accessible pagination and banners appearing after pass eight. Actual installed extension collection requires reload and Read page / Collect banners again; existing product results remain saved.


## 0.9.8 — Invalidate stale completed scans
Legacy scanDone entries previously bypassed the updated reader during Collect selected. Version listing scans, rescan older or incomplete reports, and mark scanDone only when every route finishes. Existing candidate/product/processed records are retained. Numbered pagination may pass through duplicate-only pages; check that the actual page number advances after a button click. A missing Next while page N is below the declared last page is partial, never complete. Actual Chrome public US page verified 1 of 5 -> 2 of 5, URL start=90, 70 unique product paths on page 2. Automated extension tests: 86 pass. Browser policy prevents direct inspection of chrome-extension pages, so installed collector end-to-end run remains user verification after reload.


## 0.9.9 — Stradivarius recovery (live verification pending)
Listing extraction traverses open shadow roots for Stradivarius. Empty listing waits/scrolls up to twenty bounded attempts and reports product_grid_not_loaded or unrecognized_product_links rather than silently succeeding. Partial report reasons are shown in setup rows. Dedicated detail reader scrolls up to twenty-four steps, opens Composition and care where present, and reads percentage text within composition containers (including open shadow roots). Image/title fallback uses product heading and OG/main image. Scan version bump forces re-reading old cached scopes without deleting results. Unit regressions pass. Browser connection was unavailable during this change; exact user category/product URLs and live verification are still required. Do not claim complete extraction solely from these tests.


## 0.9.10 — Stradivarius listing fallbacks and diagnostics
Confirmed published skirts listing product links use supported -lNNN paths (example softtouch-long-skirt-l04693913); do not assume unrecognized_product_links proves a changed URL pattern, since navigation-only links produce the same condition. Added explicit data-href/data-url/role-link and public JSON-LD ItemList/Product candidates, preserving host/product-path checks. Empty detection reports observed link samples in setup status and exported pagination metadata. Live installed extraction remains unverified while browser access is unavailable. Reload to v0.9.10 and rerun; old scopes are invalidated without deleting saved products.


## 0.9.11 — Stradivarius delayed infinite scrolling
Require twelve quiet bottom observations for Stradivarius instead of four. Quiet counts reset on new unique product URLs, continued movement or a visible loader. At a quiet bottom, nudge upward 300px or less and return down to retrigger intersection-based loading. Previously found links remain accumulated even when the visible grid replaces its older batch. Requested item count still returns before further scrolling. Regression simulation delays each of three disjoint 20-product batches beyond the previous completion window and verifies all 60 accumulate; no live-browser extraction claim. Scan version bump refreshes older scopes, preserving successful products and processed URLs. Safety-limited runs remain partial.


## 0.9.12 — Resume reading selected rows
Resume reading reuses matching collector-owned category tabs as-is (no navigation/reload), preserving live scroll and infinite-scroll state. Select rows, stop the running queue, wait for it to stop, then Resume reading. Existing detected URLs count toward the original Top items quota; new discoveries append without deleting candidates or collected products. If a tab is closed or navigated elsewhere, reopen its last observed same-route URL; infinite-scroll position cannot be restored from URL alone and may need scrolling again. Store readingPositions per configured route. Read page retains fresh-from-start semantics. Tests verify tab reuse and safe closed-tab URL fallback; installed browser validation remains pending.


## 0.9.13 — Trash hit target
Give collected-card trash controls an explicit stacking layer above links and isolate each card. SVG children do not intercept input. Disabled controls retain pointer hit testing instead of passing clicks to the product anchor. Consume pointerdown and click navigation/propagation; display persistence failures in status. Deletion remains unavailable while collecting, with a visible muted wait state. Event regression verifies deletion once and prevention of link default, including busy state. Reload extension and reopen collector; existing drafts retained.


## 0.9.14 / 0.9.15 — Delayed grids and Motel requested limits
Bershka and Pull&Bear now use the same bounded empty-grid wait, open-shadow traversal, data-href/data-url and public JSON-LD listing fallback as Stradivarius. Empty results report observed link diagnostics and remain partial. Verified synthetic delayed hydration and supported published URL patterns, not installed-browser extraction. Saved mappings inspected from user settings; labels include existing typos, but routes are preserved rather than overwritten.

Motel official noscript listings follow declared Next immediately, skipping full-screen scrolling of the unloaded Voyado grid. Fifty-item regression accumulates 16/16/16/2 and never scrolls or opens a fifth page. Numeric limit updates on input without a blur-triggered rerender swallowing action clicks. Queue progress reports discovered count / quota, not polling passes as page numbers. Blank quota remains unlimited. Reload to 0.9.15 and reopen collector; successful products remain. Use Collect selected for reading followed by detail collection; Read page and Resume reading are discovery-only.


## 0.9.16 — Avoid redundant composition panel work
Bershka/Pull&Bear reuse composition with explicit percentages already read from product-specific rendered material fields. Preserve outer-shell/lining text and skip reopening the panel. Read immediately after a panel click before entering asynchronous polling. Keep existing missing-material retry budget and inter-product delay; no unverified speedup factor claimed. Tests cover the confirmed-composition fast path and complete section retention. Reload extension and reopen collector.


## 0.9.17 — Material scan cost and retry budget
Bershka/Pull&Bear discover open shadow roots once, then query relevant control/material selectors instead of walking every DOM node and calculating innerText each polling round. Refresh roots after opening the panel. If a panel remains empty after its full six-second wait, return missing-composition warning instead of reopening it three times; transient missing-button hydration retries remain. Manual Repair missing details remains available for missed materials. Inter-product idle is 750ms (previously 2s); single-threaded navigation and access-block stop are retained. Status includes Last item duration to make actual timings visible. Tests verify one full empty-panel attempt and preserve successful section extraction. Live speed and material recall still require installed Chrome verification; no measured throughput claim.


## 0.9.18 — Restore material reliability
Reverted 0.9.17 cached-root/narrow-selector material scan and restored three full panel attempts after reported missing composition. Preserve fresh shadow-root discovery and broad composition heading/section traversal. Avoid computed-style/layout work for unrelated DOM nodes by checking text length and candidate selectors before visibility, using textContent for short heading detection. Keep 24 polls per panel and outer-shell/lining traversal; inter-product idle remains 750ms. User reports all Bershka items slow, so no single-product URL is required. No live speed/recovery claim until installed run; regression tests pass. Use Repair missing details on existing incomplete results after reload, without restarting successful items.


## 0.9.19 — Bershka listing-first image/name
Pass detected listing metadata into detail reading. Bershka explicitly prefers a valid observed listing image/name, selecting the largest declared srcset asset when present. No guessed CDN parameters. Details still load normally to read composition, price, description and observed colors; all three material attempts remain. Once composition succeeds (or its full retry budget ends) and a product-specific detail signal exists, a valid listing thumbnail removes the detail-image/description readiness wait. Missing/invalid thumbnails retain detail fallbacks; known broken images are not reused during repair. Tests cover listing-image fast path without skipping composition, complete lining retention and invalid-thumbnail fallback; 101 extension tests pass. Live throughput remains unmeasured. Reload to 0.9.19; Read page again only if older detected records lack usable thumbnails.


## 0.9.20 — Increased quotas and unchanged-list overhead
Increasing Top items (including changing a finite limit to blank) invalidates completion immediately, independently of old pagination reasons. Flag the row to reuse its previous tab/observed URL on next Read/Collect; keep all candidates/products and original quota accounting. Lower limits never delete existing data. Regression: 30 existing + quota80 yields 80 total, not 110. No fixed 30/50 cap.

During listing discovery, call persistence/render callback only when unique products increase or the observed page URL changes, instead of rebuilding all collected cards on every unchanged scroll poll. Continue polling and delayed-grid quiet budget unchanged, preserving late-loading behavior. Tests: 105 extension tests pass; actual Bershka throughput remains unmeasured. Reload to 0.9.20 and reopen collector. Updated quota row displays Ready to read more.


## 0.9.21 — Observable bottom retrigger and honest paused state
Bottom retry previously moved up/down synchronously, which intersection observers could coalesce. Make it asynchronous: move up roughly one viewport, dispatch scroll, wait 180ms, then scroll down again. Preserve requested-count early exit. For Bershka/Pull&Bear/Stradivarius, quiet bottom without a declared exhausted total is loading_paused_resume_available (partial), not proof the category ended. Retain tabs and automatically reuse partial route position on next Collect, in addition to Resume reading. Regression observes separate upward/downward events; delayed batches and quota tests remain. Actual full-site completeness is still not live-verified.


## 0.9.22 — User-scrolled listing gathering (Bershka / Pull&Bear)
Select exactly one configured row and Gather list. Reuse/open its category tab and activate it for the user to scroll. Snapshot installs an isolated in-page MutationObserver and accumulated canonical product map; the collector polls every second, persists only new discoveries, validates brand and source route, and applies the row quota. Finish gathering (or Stop queue) retains the captured sample. A finite quota stops gathering when reached; blank continues until the user finishes. Multiple lists merge without duplicate styles; reopening Gather list adds more. Open-shadow, declared data links and public structured-list parsing are reused; no API/AI calls. Full navigations reset the in-page observer, which is reinstalled on the next poll; keep the collector open. Very fast navigation can occur between polls, so scroll normally.

After gathering use Collect items for details; Collect selected also reuses a matching manual scope rather than automatically scanning from page one. Manual sample readiness does not claim the whole category is exhausted. Other brands keep their existing automated discovery. Existing drafts and processed products retained. 109 extension tests pass, including DOM replacement accumulation and editable quota, but installed-browser end-to-end verification is unavailable. Reload to 0.9.22 and reopen collector; no site deployment needed.


## 0.9.23 — Garment section content without repeated panel title
Material extraction previously rejected every candidate whose text lacked the word Composition, even when a visible material/dialog/controlled panel contained labelled OUTER SHELL and LINING percentage data. Allow those garment-section anchors inside existing scoped panels; preserve both sections. Do not accept arbitrary whole-page percentages. Regression executes the actual injected reader on a visible Pull&Bear-style panel without the heading and verifies complete shell/lining text. Actual failing user product not yet live-verified; reload and Repair missing details for existing records rather than recollecting the whole category.


## 0.9.24 — Pull&Bear observed accordion target
Use the previously live-observed button aria-controls=accordion-content-product-sustainability ahead of heuristic text matching. Scroll the actual button into view, open it and read the controlled content, preserving Composition, outer shell and lining percentage extraction. Distinguish missing button, button not expanded and open-but-empty content in composition_warning; display the reason on incomplete cards, including repair results. Regression invokes the injected reader through collapsed -> opened -> material. Previous live audit evidence is in research/remaining-sites-validation.md lines 55-63; current failing products are not live-verified. Reload and test Repair missing details on one item before repeating a full category.

## 0.9.25 — Pull&Bear delayed accordion and slot content

Wait up to six seconds for the composition control to appear, re-querying newly hydrated shadow roots before reporting a missing button. Traverse assigned slot content and display:contents wrappers despite their zero rectangles, while still excluding hidden content.

Verified the real Slim fit straight-leg dress pants page (l03670363): its accordion button controls accordion-content-product-sustainability inside an open shadow root; its slot is display:contents with zero rectangles. Opening the accordion exposes OUTER SHELL 62% polyester / 33% viscose / 5% elastane. Read-only browser extraction verified those percentages; the installed extension's automated navigation/retry timing has not been exercised in the user's Chrome. Targeted composition and browser-reader tests pass, including delayed hydration and slot regression coverage. Existing records require Repair missing details after refreshing/reopening the extension.

## 0.9.26 — Pull&Bear shadow campaign banners

Live inspection of /us/woman-n6417 found campaign IMG/VIDEO nodes inside open RENDER-IDT shadow roots, invisible to the previous light-DOM-only query. Banner discovery now recursively searches open roots, checks excluded ancestors across hosts, retains linked campaign text/CTAs and rejects Pull&Bear/Bershka product URLs. For a video whose currentSrc is a temporary blob URL, retain its declared HTTPS source (observed master.m3u8) and HTTPS poster instead. Existing lazy-loading scroll passes remain in place. Seven targeted banner/scan tests pass, including shadow video poster + persistent source + CTA coverage. Live DOM structure and actual poster/source were verified; a full installed-extension banner collection in the user's Chrome was not run. Reload the extension and repeat the banner collection; existing product records need no recollection.

## 0.9.27 — Pull&Bear homepage excluded as a product grid

Live reproduction found every campaign under div.p-product-grid.page > #home-content > render-idt, so 0.9.26's cross-shadow product-grid exclusion rejected the entire homepage. Exempt #home-content from the grid-container exclusion, retaining product-card, navigation, footer and recommendation exclusions. Read-only live validation of the revised ancestry filter accepted three already-loaded campaign assets with their category links, including the video poster; below-fold lazy assets still require scrolling. Regression fixture now includes the observed homepage grid wrapper. Seven banner/scan tests pass. Installed Chrome extension end-to-end collection remains to be run after reload.

## 0.9.28 — Recover removed banner tabs

Banner collection now owns its source tab through collectBannerSource. If Chrome reports a missing/closed tab during scanning, reopen the configured source once and continue merging snapshots already saved. A second missing-tab failure stops with an actionable message; no infinite reopen loop. Access-blocked tabs remain open for the user instead of being closed in finally. Other failures are not silently retried. Regression coverage verifies recovery after a delivered snapshot, the one-retry bound and access-check tab retention. The exact reason the reported Aritzia tab disappeared is unknown; this is recovery handling, not a verified fix to Aritzia's navigation behavior.

## 0.9.29 — Banner Read page / Read more

Replace Collect banners with Read page, Read more and Stop. Read page scans configured sources and previews/saves discovered banners below immediately. Preserve existing research banners and merge repeated assets instead of replacing a source on its first snapshot. Keep the source tab and store its ID per brand/source in bannerReadTabs. Read more reuses that tab and scroll position (also after reopening the collector); if the tab is gone it opens a new source tab. Stop retains delivered snapshots and the tab. Progress reports scan pass, brand banner count and bottom checking; warning details appear in the final status rather than being hidden behind a warning count. A bounded scan does not guarantee every carousel slide or campaign has been exposed. Existing JSON export and hover deletion remain unchanged.

Validation: banner/scan tests (12) pass including reuse without navigation, stop retention, tab recovery, lazy bottom discovery and shadow media. UI modules pass syntax checks. Full installed-extension UI and brand-by-brand banner completeness have not been live verified. Reload extension and reopen collector to use v0.9.29.

## 0.9.30 — Aritzia wait for Content without toggling Details closed

User observed the details drawer closing before Materials & Care > Content loaded. The old reader clicked the Details opener and then button#details unconditionally, and could click again on each retry. The reader now reads Content first on every poll, opens at most once per call only when no visible drawer exists and the control is not expanded/selected, and only selects an explicitly inactive role=tab. Wait up to 12 seconds for Content percentages, with immediate return when available. Missing trigger receives the same bounded hydration wait. It never treats care instructions as composition. Thirteen targeted tests pass, including delayed 88% nylon/12% elastane after eight seconds and an already-open drawer that must not be clicked again. Actual newly failing user product unavailable, so live installed-extension recovery remains unverified; refresh/reopen and Repair missing details.

## 0.9.31 — Aritzia scoped Content text

Read Content from the complete materials-and-care-copy text as well as li/p children, allowing div/span and mixed Features/Materials markup. Fallback locates a Materials & Care heading and its nearby Content section; never extracts arbitrary whole-page percentages. Stop at Care:, Imported, Origin and size text while retaining lining. Unrelated cookie/location dialogs no longer suppress the Details opener. A role=tab Details control can be selected even before material content exists. Failure reasons distinguish missing material section vs missing Content percentages. Fourteen targeted tests pass, including the user's Features / Materials & Care / Content 88% nylon,12% elastane / Care / Imported structure. Live browser access was unavailable and the exact failing page has not been validated interactively. Refresh/reopen and Repair missing details; no promise of all-product success.

## 0.9.33 — Aritzia missing listing fallback and explicit 404 reasons

Recognize live-observed data-testid=plp-product-tile-* card containers and title attributes, and allow multiple same-href Aritzia anchors to contribute metadata. Both automatic and direct read merges now fill empty candidate names/images from later snapshots instead of permanently retaining empty first detections. Repair prefers enriched listing candidates over missing existing fields. Detect explicit Aritzia 404 main/title text and report requested and redirected destinations in Review rather than waiting for composition. Card note hover exposes detail_error/composition_warning. This does not establish that all missing records were caused by region redirects or resolve failed page access. Earlier actual Abbott US link redirected to INTL and showed 404; newly failing user screenshot has no per-card URLs and browser live access was unavailable. Extension suite: 123 passed before the final candidate-repair fallback adjustment, which passed syntax validation. Reload, Read page to enrich missing listing metadata, then Repair missing details; healthy fields remain intact.

## 0.9.34 — Manual product correction

Each product card has a separate pencil button (not inside its product link). Open Edit item to correct name, HTTPS image URL, composition, retail, currency, colors one per line, Features and description. Original product link opens separately. Save mutates the product in the current research, persists it and therefore includes changes in JSON export; identity/source URL/rank remain unchanged. Collection must be stopped before editing. Empty fields stay unknown; colors are explicitly replaced with the entered assortment. Later missing-field repair preserves populated manual fields. Tests cover safe image addresses, literal composition, colors, serialization and repair preservation; syntax checks pass. Installed-extension UI not live verified.

## 0.9.35 — Per-item slow Redo

Add a circular arrow icon beside the pencil on each product card. Redo opens only that item's original URL, waits an extra four seconds after page load for hydration, and uses the existing brand-specific material readers with an expanded polling budget. Stop cancels even during the settling window. Fill only missing/error fields and merge color assortment; preserve identity and healthy/manual fields. Persist the result to the current research and JSON export. Failure is shown in status/Review with existing data intact. All editing/redo controls lock during collection; no queue/category restart. Targeted browser-reader/repair tests verify extra settling, cancellation, cleanup and preservation; UI syntax passes. Live installed-extension Redo and all-brand success are not verified.

## 0.9.36 — Custom individual product URL

Add Custom alongside Products/Banners. Select a supported brand, paste its individual HTTPS product page URL, and Collect item. Preserve the original query (e.g. selected color) during browser navigation; save canonical product identity for duplicate checks. Uses per-item slow reader and existing brand adapters. Results persist in current research, preview, manual Edit/Redo and JSON export. Repeated URL fills missing fields/colors rather than adding another product. Reject categories, unsupported hosts and brand mismatches before opening tabs. Failed extraction stays in Review rather than creating a fabricated product. Existing brand/category custom adapter limitations still apply. Syntax checks and custom URL/slow-reader tests pass; installed UI end-to-end not verified.

## 0.9.37 — Pacsun Details bullet composition

Per user site guidance, read only product Details bullets: save all bullets as description and percentage-bearing non-discount bullets as composition. No percentages means unknown, even when generic JSON-LD material says cotton. Existing bullets return immediately; missing Details gets one bounded two-second hydration window and is not repeatedly searched on subsequent product polls. No full-page percent scan. Supports Details controlled panels and nearby bullet sections plus named detail containers. URL-specific live DOM not verified; regression tests cover present/absent composition and preserving all Details bullets. Reload extension/reopen collector.

## 0.9.38 — Pacsun composition paused

Per user request, do not invoke Pacsun Details/material reader or its hydration waits. Pacsun also skips the extra four-second slow-mode settling window. Standard product name/image/price/description extraction remains. material_checked forces composition unknown rather than inferring it from unrelated structured material. Existing saved/manual material is not cleared. Browser-reader regression checks no material script and no extra waiting on an already loaded product; installed collection speed not live measured.

## 0.9.39 — Pacsun custom product timeout

Allow Pacsun name/image results to return after ordinary short product polling even when description is absent; previously missing description forced a timeout despite usable basic fields. Add fallback name/title, primary product image and retail selectors scoped to common product elements, without material searches. Regression verifies Custom-like nested product URL with no description returns successfully. Exact user product live DOM remains unverified; selector additions are fallbacks, not a confirmed site audit. Refresh/reopen to apply.

## 0.9.40 — Pacsun listing thumbnail priority

Use a valid already-detected listing thumbnail ahead of detail imagery. Once a loaded product snapshot and usable name exist, return without detail-image/description polling. Still navigate the product page for available fields and access checks; no material search. Custom URL-only input has no listing thumbnail and retains normal detail-image fallback. Regression verifies no wait with an available thumbnail; actual site speed not measured.

## 0.9.41 — Import settings in Admin

Add Import settings beside Export settings. Validate the exported JSON (2MB cap, brand IDs, rows and HTTPS URLs), merge incoming catalog/category/banner settings, refresh Admin/setup and retain unrelated brands plus collected research. Incoming settings replace matching brand mappings. No research drafts/products are imported or cleared. Use Export on original computer, copy JSON, reload extension/reopen collector on receiving computer and Admin → Import settings. Validation tests and syntax checks pass; installed UI not live verified.

## 0.9.43 — Hollister Details & Material garment percentages

Per user guidance, open Details & Material(s) and capture labelled Body/Shell/Lining/Trim percentage lines including bold/heading content. Bounded four-second panel wait, two attempts; preserve section labels and prefer confirmed panel composition to generic JSON-LD material. Do not treat unrelated percentage text as fabric. Test verifies collapsed panel opening and Body 89% Recycled Polyester,11% Elastane plus Lining preservation. Exact product live DOM not verified; refresh/reopen and use per-item Redo for already-collected missing composition.

## 0.9.44 — Hollister model gallery image priority

Live inspected user product 57426319: gallery IMG alt="select to zoom model image" exposes existing _model1/_model2/_model3 assets while product-only image is _prod1. Snapshot selects the first declared model image; record builder prefers it ahead of JSON-LD/OG product-only imagery without fabricating asset URLs. Fall back to the prior image when no model gallery image exists. Redo/repair may update an existing Hollister image to the confirmed model image, except manually edited records. Actual DOM markers and model photos verified in browser (US page redirected to WD); 23 adapter/browser-reader tests pass. Installed-extension end-to-end rerun not performed.

## 0.9.45 — Hollister variable garment parts and bold fabric lines

Replace the fixed part-label list with variable alphabetic compound labels plus bold/heading or computed font-weight>=600 candidates in scoped product details. Require percentages and a fibre name; reject discount percentages. Preserve full combined BODY AND LINING, BODY AND POCKET BAG / RIB text without collapsing part distinctions. Four injected-reader tests pass including both user examples, bold unlabelled composition and discount rejection. New examples validated as fixtures, not additional live product pages. Refresh/reopen; manually edited composition remains protected during Redo.

## 0.9.46 — Research management and Send to Market Pulse

Saved research picker now has Delete with confirmation; deleting the current research switches to another saved folder or a blank draft. Research content and settings of other folders are preserved. New research requests a title before resetting, and result heading displays that title. Export JSON remains available. Send to Market Pulse uses a narrowly scoped host permission for https://market-pulse-hansoll.pages.dev/*, reuses/opens that site, checks sign-in readiness and passes the research to a confirmation dialog. The user must Save edition in Market Pulse; no silent cloud writes. Transfer listener validates/normalizes data using the existing JSON importer and team-authenticated store. Repeated transfers from a research ID merge into the same edition, skipping duplicate products. Raw collected data remains in the extension. Refresh extension and reopen collector; refresh Market Pulse after deployment. New host permission may need acceptance in Chrome. Unit tests cover official tab targeting and sign-in handling; actual installed extension → logged-in site flow not verified.

## 0.9.47 — Light glass / signature pink UI

Unify primary buttons, active tabs and interactive highlights to #ff1464. Replace dark floral overlay with a translucent white layer and charcoal title. Research queue panel uses a more transparent white fill, 23px corners, 24px backdrop blur/saturation and subtle glass borders/highlights. Form controls retain a stronger white layer for readability. Secondary buttons remain neutral; main actions use pink. CSS/theme and manifest checks passed. Collection behavior unchanged. Shared OneDrive copy is not automatically updated; copy only on an explicit new request.


## v0.9.63 — Queue presets

- `Save preset` stores every setup row's brand, category, subcategory, item limit, conditions and queue selection. Scan progress, open tabs and collected products are not included in a preset.
- Choose banner sources from the configured Admin sources for the brands in this setup. Banner choices and source URLs are saved with the preset.
- `Load` replaces only the setup and keeps collected results. `Run preset` loads it and collects saved banner sources first, then the selected product rows in order. Category links resolve from the current Admin settings; missing category links are reported before loading.
- `Collect selected` also includes the banner sources attached to the loaded setup. Stop preserves completed results; access checks stop the run. Other banner errors appear in the review log.
- Save with the same name to update an existing preset, or use Delete to remove just that preset. Presets are stored in this Chrome profile and survive New research/reopening the Collector. They are not distributed by copying the extension folder.
- Admin login is centered at 380px maximum; the unlocked editor is centered at 820px maximum, with smaller viewport widths supported.
- Automated model/queue regression checks pass; installed Chrome extension UI and real-site preset runs still need confirmation.

## v0.9.69 — Multi-brand banner queue

The Banners tab supports multiple selected brand/source rows with persistent setup and per-row waiting, reading, ready, paused, completed and error states. Sources come from Admin.

- Read page scans selected sources and stages detected banners without adding them to research results.
- Resume reading reuses retained tabs and merges additional banners.
- Gather list captures banners on retained tabs at their current position, without scrolling.
- Collect selected commits staged complete scans or scans and saves each selected source sequentially. Stop retains detected and saved results. Access checks stop the remaining queue.
- Changing research clears scan/session state before running so a new weekly research does not silently reuse old scanned banners.
- Queue setup is stored in this Chrome profile, not in the shared extension folder. Real-site installed UI verification is still pending.

## v0.9.70 — Banner pass limit and Pull&Bear detection
Banner scans stop after at most 30 passes and retain everything captured. Collect commits the capped results and proceeds; the capped scan remains resumable. Pull&Bear scans include campaign hosts outside main, allow product-linked editorial assets within home/render-idt, and use rendered dimensions when a tiny lazy placeholder would otherwise hide a large campaign. Real-site revalidation is pending.

