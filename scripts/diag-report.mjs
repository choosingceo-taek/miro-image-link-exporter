#!/usr/bin/env node
// 확장 자가 진단 리포트 — 확장(1.7.34~)이 탭으로 연 상품에서 혼용률을 못 얻었을 때 Worker 에 남긴 진단(diag:<site>)을 모아 읽는다.
//
// 사람이 회사 PC 크롬 콘솔에 점검 스크립트를 넣지 않아도, 원격(클라우드 세션·GitHub Actions)에서 원인을 본다:
//   kind  challenge       봇 확인·차단 화면(제목·첫 글)
//         notThisProduct  이 상품 이름이 화면에 없음(오류 화면·홈으로 튕김·껍데기)
//         noComp          상품 화면은 맞는데 혼용률을 못 뽑음 — probe 가 원인을 말한다:
//                           at -1 · inText false  → 페이지 어디에도 '퍼센트+섬유'가 없다(사이트 미표기 또는 칸을 못 엶: heads·clicked 확인)
//                           at ≥ 0 · inText false → HTML(숨은 칸·JSON)엔 있는데 화면 글엔 없다 — hint·규칙 문제
//                           at ≥ 0 · inText true  → 화면에도 있는데 못 뽑음 — 규칙(compFromText) 문제, sample 이 그 글
//         error · noResult 탭·주입 오류
//
//   node scripts/diag-report.mjs                  # 진단이 있는 모든 브랜드
//   BRANDS="Lululemon,H&M" node scripts/diag-report.mjs
// env: WORKER_URL, WORKER_TOKEN. 프록시 뒤라면 NODE_USE_ENV_PROXY=1.
const WORKER = (process.env.WORKER_URL || "https://fabric-extractor.hs-fabric-linker.workers.dev").replace(/\/+$/, "");
const TOKEN = process.env.WORKER_TOKEN || "hsfabriclinker";
const tok = TOKEN ? "&token=" + encodeURIComponent(TOKEN) : "";
const want = String(process.env.BRANDS || "").split(",").map((s) => s.trim().toLowerCase().replace(/[^a-z0-9]/g, "")).filter(Boolean);
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

async function getJson(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(60000) }); if (r.ok) return await r.json(); } catch (e) {}
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
  }
  return null;
}
const kst = (t) => (t ? new Date(t + 9 * 3600e3).toISOString().slice(0, 16).replace("T", " ") + " KST" : "-");
function verdict(x) {
  if (x.kind !== "noComp") return x.kind;
  const p = x.probe || {};
  if (p.at < 0 && !p.inText) return "페이지에 퍼센트+섬유 없음" + ((p.heads || []).length ? " (칸 제목은 있음 — 못 열었거나 사이트 미표기)" : " (칸 제목도 없음)");
  if (p.at >= 0 && !p.inText) return "HTML(숨은 칸·JSON)엔 있음 · 화면엔 없음 — 읽기 규칙 문제";
  if (p.at >= 0 && p.inText) return "화면에도 있는데 못 뽑음 — 혼용률 규칙 문제";
  return "판단 불가";
}

const list = (await getJson(WORKER + "/?catalogs=1" + tok)) || {};
const cats = (list.list || []).filter((c) => !want.length || want.includes(norm(c.brand)));
const out = [`# 확장 자가 진단 (${kst(Date.now())})`, ""];
let n = 0;
for (const c of cats) {
  const d = await getJson(WORKER + "/?diag=" + encodeURIComponent(c.site) + tok);
  if (!d || !d.samples || !d.samples.length) continue;
  n++;
  out.push(`## ${c.brand} — ${kst(d.at)} · 확장 ${d.v}`, "",
    `탭 ${d.tabTried}/${d.tabQueued} · 채움 ${d.tabOk} · 막힘 ${d.tabBlocked} · 진단 종류 ${JSON.stringify(d.kinds)}`, "",
    "| 판정 | 상품 | 페이지 길이 | 첫 퍼센트+섬유 | 화면 글 | 칸 제목(앞 4) | 누른 버튼 | 표본 |", "|---|---|---:|---:|---|---|---|---|");
  for (const x of d.samples) {
    const p = x.probe || {};
    const cell = (v) => String(v == null ? "" : v).replace(/\|/g, "/").replace(/\n/g, " ");
    out.push(`| ${cell(verdict(x))} | [${cell(x.name || x.url).slice(0, 50)}](${x.url}) | ${p.len || ""} | ${p.at == null ? "" : p.at} | ${p.inText == null ? "" : p.inText} | ${cell((p.heads || []).slice(0, 4).join(" · "))} | ${cell((p.clicked || []).slice(0, 4).join(" · "))} | ${cell(x.kind === "noComp" ? (p.sample || x.hint0 || "") : (x.title + " — " + (x.head || "")).slice(0, 160))} |`);
  }
  out.push("");
}
if (!n) out.push("진단이 남은 브랜드가 없습니다(확장 1.7.34 이상이 탭으로 연 상품 중 혼용률을 못 얻은 것이 없거나, 아직 실행 전).");
console.log(out.join("\n"));
