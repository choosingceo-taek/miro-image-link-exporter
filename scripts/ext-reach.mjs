#!/usr/bin/env node
// 확장이 브랜드마다 '상품 페이지까지' 실제로 갔는지 본다(읽기 전용).
// 목록 저장 시각은 헤드리스 수집도 새로 찍으므로 확장이 돌았다는 증거가 못 된다.
// 확장이 상품을 직접 읽은 시각(오버레이의 xt)과 자가 진단(diag)의 시각으로 가른다.
//   node scripts/ext-reach.mjs            BRANDS="H&M,Gap" node scripts/ext-reach.mjs
const WORKER = (process.env.WORKER_URL || "https://fabric-extractor.hs-fabric-linker.workers.dev").replace(/\/+$/, "");
const RENDER = (process.env.RENDER_URL || "https://market-research-uzs2.onrender.com").replace(/\/+$/, "");
const tok = "&token=" + encodeURIComponent(process.env.WORKER_TOKEN || "hsfabriclinker");
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const want = String(process.env.BRANDS || "").split(",").map(norm).filter(Boolean);
const kst = (t) => (t ? new Date(Number(t) + 9 * 3600e3).toISOString().slice(5, 16).replace("T", " ") : "없음");
async function getJson(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(60000) }); if (r.ok) return await r.json(); } catch (e) {}
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
  }
  return null;
}
const bb = await getJson(RENDER + "/blocked-brands.json");
const ls = await getJson(WORKER + "/?catalogs=1" + tok);
if (!bb || !ls) { console.error("목록을 못 읽음", !!bb, !!ls); process.exit(1); }
const ext = new Set((bb.brands || []).map(norm));
const cats = (ls.list || []).filter((c) => ext.has(norm(c.brand)) && (!want.length || want.includes(norm(c.brand))))
  .sort((a, b) => (a.updated || 0) - (b.updated || 0));
console.log(`# 확장이 상품 페이지까지 간 기록 (KST ${kst(Date.now())})\n`);
console.log("| 순서(오래된 목록부터) | 브랜드 | 목록 저장 | 상품 | 혼용률 | 확장이 읽은 상품(xt) | 확장 마지막 읽기 | 진단 시각 | 확장 판 | 탭 시도/대기 | 채움 | 막힘 | 종류 |");
console.log("|---:|---|---|---:|---:|---:|---|---|---|---|---:|---:|---|");
// 브랜드 6개씩 동시에 읽고(하나씩이면 1분이 넘는다) 찍는 순서는 그대로 둔다.
const rows = new Array(cats.length);
let next = 0;
async function lane() {
  while (next < cats.length) {
    const i = next++, c = cats[i];
    const [cat, ov, d] = await Promise.all(["catalog", "comps", "diag"].map((k) => getJson(`${WORKER}/?${k}=${encodeURIComponent(c.site)}${tok}`)));
    const urls = ((cat && cat.items) || []).map((p) => p.productUrl).filter(Boolean);
    const o = ov || {};
    const comp = urls.filter((u) => o[u] && String(o[u].comp || "").trim()).length;
    const xts = Object.values(o).map((v) => Number(v && v.xt) || 0).filter(Boolean);
    const g = d && d.at ? d : {};
    rows[i] = `| ${i + 1} | ${c.brand} | ${kst(c.updated)} | ${cat ? urls.length : "못 읽음"} | ${ov ? comp : "못 읽음"} | ${ov ? xts.length : "못 읽음"} | ${kst(xts.length ? Math.max(...xts) : 0)} | ${kst(g.at)} | ${g.v || ""} | ${g.at ? g.tabTried + "/" + g.tabQueued : ""} | ${g.tabOk ?? ""} | ${g.tabBlocked ?? ""} | ${g.kinds ? JSON.stringify(g.kinds) : ""} |`;
  }
}
await Promise.all(Array.from({ length: 6 }, lane));
console.log(rows.join("\n"));
