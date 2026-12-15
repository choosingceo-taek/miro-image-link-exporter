#!/usr/bin/env node
// 확장이 탭(실제 화면)에서 혼용률을 읽는 길 — readRenderedPage(탭 안) → compFromHint / compFromHtml(확장 쪽) — 을
// 진짜 Chromium 에서 돌려 못 박는다.
//
// 왜 있는 테스트인지: 2026-11-30 회사 PC 크롬으로 10개 브랜드 상품 페이지를 하나씩 열어 본 실측에서
//   · 페이지 전체의 첫 퍼센트+섬유가 이 상품의 소재가 아니었다 — 추천 상품 제목(Joules "…100% Cotton T-Shirt"),
//     판촉 문구(Garnet Hill "40% OFF CASHMERE"), 마케팅 문구(Patagonia "Made with 50-100% recycled polyester")
//   · 소재가 접힌 칸(display:none) 안에만 있다(Anthropologie "Product Details" · Sezane "Details & Composition" ·
//     Joules·Fatface "Care & Fabric" · Patagonia "Materials & Care Instructions")
//   · 같은 이름의 칸 버튼이 둘이다(Lululemon "Materials & Care" ×2) — 둘 다 누르면 열렸다 도로 닫힌다
//   · 소재 제목과 값 사이에 글머리 기호가 낀다(The White Company "Fabric • 100% cotton (organic)")
// 아래 페이지는 그 실측 구조를 줄여 옮긴 것이다(실제 사이트는 건드리지 않는다).
//
//   node scripts/test-tab-hint.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(ROOT, "chrome-extension/background.js"), "utf8");

const cut = (from, to) => {
  const i = src.indexOf(from);
  const j = src.indexOf(to, i);
  if (i < 0 || j < 0) throw new Error(`background.js 에서 '${from}' 구간을 찾지 못함`);
  return src.slice(i, j);
};
const fnEnd = (head) => {
  const i = src.indexOf(head);
  const j = src.indexOf("\n}\n", i);
  if (i < 0 || j < 0) throw new Error(`background.js 에서 '${head}' 를 찾지 못함`);
  return src.slice(i, j + 3);
};
const reader = fnEnd("async function readRenderedPage()");
const ext = new Function(
  cut("const WCOMP = (() => {", "// 상품 페이지 HTML 의 schema.org Product") +
  fnEnd("function compFromHint(") +
  cut("const PAGE_LIMIT", "// 탭이 떼어 준 소재 칸 글") +
  "return { compFromHtml, compFromHint, fitPageHtml };",
)();

let bad = 0;
const fail = (m) => { console.error("  ❌ " + m); bad++; };
const ok = (m) => console.log("  ✅ " + m);

// 판에 박힌 앞뒤 — 메뉴·설명·추천 상품(평범한 class 라 이름으로는 못 거른다).
const MENU = '<nav><a>New In</a><a>100% Cotton Shop</a><a>Cashmere</a></nav>';
const PROSE = "<p>" + "Our softest layer yet, cut for an easy relaxed shape you will reach for every day. ".repeat(12) + "</p>";
const REC = (t) => `<div class="pdp-carousel"><div class="tile"><a href="/p/x">${t}</a><span>$48</span></div></div>`;
// 누르면 칸을 여닫는 아코디언. render=true 면 열 때 내용을 새로 그린다(닫힌 동안은 DOM 에 없음).
const ACC = (id, label, body, { render = false, aria = true, twin = false } = {}) => {
  const btn = (n) => `<button id="${id}-b${n}" ${aria ? `aria-expanded="false" aria-controls="${id}-p"` : ""} onclick="tog('${id}', this)">${label}</button>`;
  return `${btn(1)}${twin ? `<div class="mobile">${btn(2).replace('aria-expanded="false" ', "")}</div>` : ""}` +
    `<div id="${id}-p" style="display:none" data-render="${render ? 1 : 0}" data-body="${encodeURIComponent(body)}">${render ? "" : body}</div>` +
    // 한 페이지에 칸이 여럿이어도 칸마다 제 방식(열 때 그리기/숨겨 두기)대로 — tog 는 페이지에 하나뿐이라 칸의 data-render 를 본다.
    `<script>window.tog = window.tog || function (id, b) { var p = document.getElementById(id + '-p'); var open = p.style.display === 'none';` +
    ` p.style.display = open ? 'block' : 'none'; if (p.dataset.render === '1') p.innerHTML = open ? decodeURIComponent(p.dataset.body) : '';` +
    ` document.querySelectorAll('[aria-controls="' + id + '-p"]').forEach(function (x) { x.setAttribute('aria-expanded', String(open)); }); };</script>`;
};
const page = (title, inner) => `<!doctype html><html><head><title>${title}</title></head><body>${MENU}<main><h1>${title}</h1>${PROSE}${inner}</main>` +
  `<footer><a>Fabric guide</a> 100% Cotton basics</footer></body></html>`;

const CASES = [
  {
    name: "The White Company — 'Fit, fabric & care' 를 눌러야 그려짐 · 'Fabric • 100% cotton (organic)'",
    html: page("The Perfect Organic Cotton Slub V-Neck T-Shirt", REC("Organic Cotton Stripe Tee 100% Cotton") +
      ACC("wc", "Fit, fabric &amp; care", "<h4>Fit</h4> • Relaxed <h4>Fabric</h4> • 100% cotton (organic) <h4>Care</h4> • Machine wash 30°", { render: true })),
    want: "Cotton 100%",
  },
  {
    name: "Garnet Hill — 판촉 '40% OFF CASHMERE' · 소재에 % 없음 → 비운다",
    html: page("Pima Scoop Tee", '<div class="banner">40% OFF CASHMERE &amp; FLANNEL</div>' +
      "<h3>MATERIALS + CARE</h3><p>Organic pima cotton/TENCEL™ Modal/spandex. Machine wash.</p>"),
    want: "",
  },
  {
    name: "Anthropologie — 접힌 'Product Details'(display:none) 안",
    html: page("Maeve Carys Mock Neck Sweater", REC("Pilcro Tee 100% Cotton") +
      ACC("an", "Product Details", "<p>50% viscose, 29% polyester, 21% nylon</p><p>Relaxed, slouchy fit</p><p>Hand wash</p>")),
    want: "Viscose 50% / Polyester 29% / Nylon 21%",
  },
  {
    name: "Lululemon — 'Materials & Care' 버튼 둘(데스크톱·모바일) · 열 때 그려짐 · 칼라와 몸판",
    html: page("Love Crew", ACC("lu", "Materials &amp; Care",
      "<div><b>Collar</b><ul><li>93% Organic Cotton</li><li>7% Lycra Elastane</li></ul></div><div><b>Body</b><ul><li>57% Pima Cotton</li><li>38% Modal</li><li>5% Lycra Elastane</li></ul></div>",
      { render: true, twin: true })),
    want: "Cotton 57% / Modal 38% / Elastane 5%",
  },
  {
    name: "Joules — 추천 상품 제목이 먼저 · 'Care & Fabric' 칸에 제목 없는 소재",
    html: page("Harbour Long Sleeve Top", REC("Mine's a Snowball Graphic Short Sleeve 100% Cotton T-Shirt") + REC("Classic 100% Cotton Breton") +
      ACC("jo", "Care &amp; Fabric", "<ul><li>Machine washable at 30°</li><li>95% Cotton, 5% Elastane</li></ul>")),
    want: "Cotton 95% / Elastane 5%",
  },
  {
    name: "Patagonia — 마케팅 '50-100% recycled polyester' 가 먼저 · 'Materials & Care Instructions'(div 제목)",
    html: page("W's Capilene Cool Daily Shirt", "<p>Made with 50-100% recycled polyester fabrics, our tees cut waste.</p>" +
      '<div class="accordion"><div class="accordion__title">Materials &amp; Care Instructions</div><div class="accordion__body" hidden>' +
      "<p>3.7-oz 52% recycled polyester, 48% lyocell jersey with HeiQ Pure odor control</p></div></div>"),
    want: "Polyester 52% / Lyocell 48%",
  },
  {
    // 2026-11-30 WT 화면 캡처(womens-in-spired-easy-cut-tee/37366): Shipping & Exchanges · Fit · Specs & Features 는 열려 있고,
    // 소재는 맨 아래 접힌 'Materials & Care Instructions' 탭 안. Specs 의 굵은 제목('100% Organic Cotton Tee')은 소재 칸이 아니다.
    name: "Patagonia — 'Specs & Features' 열림 · 소재는 접힌 'Materials & Care Instructions' 탭(열 때 그려짐)",
    html: page("W's In-Spired Easy Cut Tee", ACC("pg1", "Shipping &amp; Exchanges", "<p>Free shipping over $99</p>") +
      '<button aria-expanded="true">Fit</button><div><ul><li>Relaxed fit</li><li>For more information visit our Size Guide</li></ul></div>' +
      '<button aria-expanded="true">Specs &amp; Features</button><div><p><b>100% Organic Cotton Tee</b><br>US-grown organic cotton is sourced from member farms</p>' +
      "<p><b>Crewneck Style</b><br>Crewneck style is classic and versatile</p><p><b>Country of Origin</b><br>Made in Mexico.</p><p><b>Weight</b><br>113 g (4 oz)</p></div>" +
      ACC("pg2", "Materials &amp; Care Instructions", "<h4>Materials</h4><p>4.4-oz 55% hemp/45% organic cotton jersey</p><h4>Care Instructions</h4><ul><li>Machine wash cold</li></ul>", { render: true })),
    want: "Hemp 55% / Cotton 45%",
  },
  {
    name: "adidas — 누르기 전엔 JSON 에만 · 'Details' 를 누르면 목록이 그려짐",
    html: page("Adicolor 3-Stripes Tee", '<script>window.__DATA__={"usps":["Regular fit","Crewneck","100% cotton"]};</script>' +
      REC("Essentials Tee 70% recycled polyester, 30% cotton") +
      ACC("ad", "Details", "<ul><li>Regular fit</li><li>Crewneck</li><li>100% cotton</li><li>3 Bar Logo on chest</li></ul>", { render: true })),
    want: "Cotton 100%",
  },
  {
    name: "Sezane — 'Details & Composition' 뒤 숨은 칸(상태 표시 없는 버튼)",
    html: page("Noissa Blouse", ACC("se", "Details &amp; Composition", "<p>100% Cotton*</p><p>*Organic cotton – certified</p>", { aria: false })),
    want: "Cotton 100%",
  },
  {
    name: "Chico's — 'Product Details' 를 누르면 <li> 가 그려짐",
    html: page("Pima Scoopneck Button-Detail Tee", ACC("ch", "Product Details", "<ul><li>Scoop neck.</li><li>100% Pima Cotton.</li><li>Machine wash.</li></ul>", { render: true })),
    want: "Cotton 100%",
  },
  {
    name: "추천 상품 칸 안의 'Fabric' 제목은 이 상품의 것이 아니다",
    html: page("Linen Shirt", '<section class="product-recommendations"><h4>Fabric</h4><p>100% Wool</p></section>' +
      ACC("li", "Fabric", "<p>100% Linen</p>")),
    want: "Linen 100%",
  },
];

const browser = await chromium.launch();
try {
  const results = await Promise.all(CASES.map(async (c) => {
    const p = await browser.newPage();
    try {
      await p.setContent(c.html, { waitUntil: "load" });
      const r = await p.evaluate(`(${reader.trim()})()`);
      return { c, r };
    } finally { await p.close(); }
  }));
  for (const { c, r } of results) {
    const got = ext.compFromHint(r.hint) || ext.compFromHtml(ext.fitPageHtml(r.doc, r.shadow));   // readByTab 과 같은 순서
    if (got === c.want) ok(c.name + (got ? ` → ${got}` : " → (빈 값)"));
    else fail(`${c.name}\n     기대 ${JSON.stringify(c.want)} · 실제 ${JSON.stringify(got)}\n     hint ${JSON.stringify(r.hint).slice(0, 400)}`);
  }
} finally {
  await browser.close();
}
if (bad) { console.error(`\n❌ 탭 소재 칸 읽기 ${bad}건 실패`); process.exit(1); }
console.log(`\n✅ 탭 소재 칸 읽기 ${CASES.length}건 통과`);
