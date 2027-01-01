#!/usr/bin/env node
// 목록 페이지가 왜 상품 0개인지 가르는 짧은 점검(읽기 전용, 저장 없음).
//   PROBE_URLS="https://…,https://…" node scripts/shop-probe.mjs
// 페이지마다 상태·최종 주소·제목·상품 링크 수를, Shopify 형(/collections/…)이면 공개 products.json 의 개수도 찍는다.
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const urls = String(process.env.PROBE_URLS || "").split(",").map((s) => s.trim()).filter(Boolean);
async function get(url) {
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" }, signal: AbortSignal.timeout(20000) });
    return { status: r.status, url: r.url, text: await r.text() };
  } catch (e) { return { status: 0, url, text: "", err: String((e && e.cause && e.cause.code) || e.message || e) }; }
}
await Promise.all(urls.map(async (u) => {
  const p = await get(u);
  const title = (p.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || ["", ""])[1].replace(/\s+/g, " ").trim().slice(0, 90);
  const links = new Set([...p.text.matchAll(/\/products\/([a-z0-9-]+)/gi)].map((m) => m[1])).size;
  let j = "-";
  if (/\/collections\//.test(u)) {
    const r = await get(u.split("?")[0].replace(/\/+$/, "") + "/products.json?limit=250");
    let n = "JSON 아님"; try { n = JSON.parse(r.text).products.length + "개"; } catch (e) {}
    j = `${r.status} ${n}`;
  }
  const body = p.text.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  console.log(`- ${u}\n  상태 ${p.status}${p.err ? " " + p.err : ""} · 최종 ${p.url} · 길이 ${p.text.length} · 제목 "${title}" · 상품 링크 ${links} · products.json ${j}\n  첫 글: ${body.slice(0, 220)}`);
}));
