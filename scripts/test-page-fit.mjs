// 긴 상품 페이지에서 혼용률이 잘려 사라지던 문제(1.7.35) — 두 곳을 본다.
//  ① 확장 탭 읽기: outerHTML + shadow DOM 을 앞에서 잘라 버리던 것(1.7.30 까지 150만 자, 1.7.31~1.7.34 300만 자) → fitPageHtml
//  ② compFromHtml 스크립트 경로: 스크립트를 앞에서부터 80만 자만 모으던 것(확장·worker 공통)
// H&M 은 소재가 화면이 아니라 페이지 맨 뒤 상품 데이터 스크립트에만 있고 페이지가 150만 자를 넘어,
// 탭으로 열어도 혼용률 0 이었다(2026-12 사용자 측정: 소재 글 위치 > 1,500,000).
// 실제 H&M 페이지는 여기서 열 수 없어, 같은 모양(앞쪽 긴 코드·스타일, 맨 뒤 데이터)을 만들어 본다.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ext = readFileSync(join(ROOT, "chrome-extension/background.js"), "utf8");
const wk = readFileSync(join(ROOT, "worker/fabric-extractor.js"), "utf8");
const cut = (src, a, b) => {
  const i = src.indexOf(a), j = src.indexOf(b, i);
  if (i < 0 || j < 0) { console.error(`❌ 블록을 찾지 못함: ${a} … ${b}`); process.exit(1); }
  return src.slice(i, j);
};
const { fitPageHtml, PAGE_LIMIT } = new Function(
  cut(ext, "const PAGE_LIMIT", "async function readByTab") + "\n return { fitPageHtml, PAGE_LIMIT };")();
const extCompRaw = new Function(cut(ext, "const WCOMP = (() => {", "// 브랜드 저장 후") + "\n return compFromHtml;")();
const asText = (r) => Array.isArray(r) ? r.map((c) => `${c.material} ${c.percent}%`).join(" / ") : String(r || "");
const extComp = (h) => asText(extCompRaw(h));
const wkCompRaw = new Function(cut(wk, "const FIBRES = {", "function titleCase") + "\n return compFromHtml;")();
const wkComp = (h) => asText(wkCompRaw(h));

let bad = 0;
const eq = (label, got, want) => {
  if (got === want) console.log(`✅ ${label}`);
  else { bad++; console.error(`❌ ${label}\n   기대 ${JSON.stringify(want)}\n   실제 ${JSON.stringify(got)}`); }
};
const ok = (label, cond) => eq(label, !!cond, true);
// 1.7.34 까지의 탭 읽기 결과(앞에서 상한까지 자름)
const oldTab = (doc, shadow) => (doc + (shadow ? '<div data-rack-shadow>' + shadow + '</div>' : '')).slice(0, PAGE_LIMIT);

// ── 재료 ──
const css = "<style>" + ".a{color:red;width:100%}".repeat(20000) + "</style>";            // 약 48만 자 — 퍼센트는 있지만 섬유는 없다
const svg = "<svg viewBox='0 0 10 10'>" + "<path d='M0 0L10 10'/>".repeat(15000) + "</svg>"; // 약 34만 자
const js = (n) => "<script>" + "window.__a=function(x){return x*2};".repeat(n) + "</script>"; // 소재 단서 없는 코드
const body = "<main><h1>Oversized Cotton T-shirt</h1><p>A relaxed T-shirt in soft jersey.</p>" +
  "<button aria-expanded=\"false\">Materials</button></main>";
const DATA = '<script id="__NEXT_DATA__" type="application/json">{"props":{"pageProps":{"product":{"name":"Oversized Cotton T-shirt",' +
  '"materials":{"composition":"Shell: Cotton 100%"},"care":"Machine wash 40C"}}}}</script>';
const page = (head, tailScripts) => `<html><head>${head}</head><body>${body}${tailScripts}</body></html>`;

// ① H&M 모양: 앞쪽 코드·스타일로 상한(300만 자)을 넘기고, 소재는 맨 뒤 데이터에만
const hm = page(css + svg + js(70000), DATA);
ok(`H&M 모양 페이지가 상한을 넘는다(${hm.length.toLocaleString()}자)`, hm.length > PAGE_LIMIT);
eq("1.7.34 탭 읽기(앞에서 자름)로는 소재가 잘린다 — 고치기 전 문제 재현", extComp(oldTab(hm, "")), "");
const fit = fitPageHtml(hm, "");
ok(`fitPageHtml 결과는 상한 이하(${fit.length.toLocaleString()}자)`, fit.length <= PAGE_LIMIT);
eq("H&M 모양 — 확장 compFromHtml 이 맨 뒤 데이터의 소재를 읽는다", extComp(fit), "Cotton 100%");
eq("H&M 모양 — worker compFromHtml 도 같다", wkComp(fit), "Cotton 100%");
ok("상품 이름(본문)은 남는다", fit.includes("<h1>Oversized Cotton T-shirt</h1>"));

// ② 긴 페이지의 shadow DOM 글 — 예전엔 맨 뒤에 붙어 통째로 잘렸다
const shadow = '<div class="composition">Composition: 60% Cotton, 40% Polyester</div>';
const longNoComp = page(css + svg + js(70000), "");
eq("1.7.34 — 긴 페이지에선 shadow DOM 소재가 잘린다(문제 재현)", extComp(oldTab(longNoComp, shadow)), "");
const fit2 = fitPageHtml(longNoComp, shadow);
ok("fitPageHtml — shadow DOM 글이 온전히 붙는다", fit2.endsWith('<div data-rack-shadow>' + shadow + '</div>') && fit2.length <= PAGE_LIMIT);
eq("긴 페이지 shadow DOM 소재를 읽는다", extComp(fit2), "Cotton 60% / Polyester 40%");

// ③ 데이터 스크립트 하나가 그 자체로 150만 자를 넘고, 소재가 그 한가운데에 있을 때 — 단서 앞뒤만 남긴다
const huge = '<script type="application/json">{"items":[' + '{"sku":"x","label":"plain"},'.repeat(160000) +
  '{"sku":"me","composition":"Cotton 95%, Elastane 5%"},' + '{"sku":"y","label":"plain"},'.repeat(40000) + '{}]}</script>';
const hm3 = page(css, huge);
ok(`데이터 스크립트 하나가 상한을 넘는다(${huge.length.toLocaleString()}자)`, huge.length > PAGE_LIMIT);
const fit3 = fitPageHtml(hm3, "");
ok(`결과는 상한 이하(${fit3.length.toLocaleString()}자)`, fit3.length <= PAGE_LIMIT);
eq("거대한 데이터 한가운데의 소재를 읽는다", extComp(fit3), "Cotton 95% / Elastane 5%");

// ④ 상한 이하 페이지는 예전과 똑같다
const small = page(css, DATA);
eq("짧은 페이지는 그대로(shadow 없음)", fitPageHtml(small, ""), small);
eq("짧은 페이지는 그대로(shadow 있음)", fitPageHtml(small, shadow), oldTab(small, shadow));

// ⑤ compFromHtml 스크립트 80만 자 — 탭이 아닌 fetch 경로도 같은 문제가 있었다
const fetched = `<html><head>${js(30000)}</head><body>${body}${DATA}</body></html>`;   // 앞 코드 약 105만 자
ok(`앞쪽 코드 스크립트가 80만 자를 넘는다(${fetched.length.toLocaleString()}자)`, fetched.length > 800000);
eq("fetch 경로 — 확장 compFromHtml 이 뒤쪽 데이터 소재를 읽는다", extComp(fetched), "Cotton 100%");
eq("fetch 경로 — worker compFromHtml 도 같다", wkComp(fetched), "Cotton 100%");
// 퍼센트만 있고 섬유가 없는 스크립트(진행률 · 할인)는 소재로 읽지 않는다
eq("퍼센트만 있는 스크립트는 무시", extComp(`<html><body><p>Hi</p><script>var off="20% off";w="100%"</script></body></html>`), "");

if (bad) { console.error(`\n❌ ${bad}개 실패`); process.exit(1); }
console.log("\n✅ 긴 페이지 혼용률(탭 상한·스크립트 80만 자) 통과");
