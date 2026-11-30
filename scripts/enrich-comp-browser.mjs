#!/usr/bin/env node
// 혼용률 보강 — 진짜 크롬 판.
//
// 야간 보강(enrich-comp.mjs)은 平 fetch 로 상품 페이지를 읽는다. 그래서 봇을
// 막는 사이트에서는 통째로 0% 로 남는다. 진단 표본에서 Joules 10/10,
// Patagonia 10/10 이 '직접차단'이었다 — 두 브랜드만 519개 상품이다.
// Worker 우회(Cloudflare IP)도 같은 이유로 뚫리지 않는다.
//
// 진짜 크롬은 다르다. 헤드리스 수집(browser-collect)이 데이터센터 IP에서도
// 19개 브랜드를 매일 긁고 있는 게 그 증거다 — TLS 지문·헤더가 실제 브라우저이고
// JS 챌린지를 실행하며, 클라이언트에서 그려지는 본문까지 읽힌다.
//
// 그래서 이 스크립트는 '평 fetch 로는 안 되는 브랜드'만 골라 크롬으로 다시 읽는다.
//
// ── 엔진 고른 근거(2026-11-24, scripts/try-engines.mjs, Actions 데이터센터 IP) ──
// 18개 브랜드 × 상품 3쪽 = 54쪽에서 소재까지 읽은 상품 수:
//                     실행 45301403189   실행 45305293020
//   playwright(크롬)        5                  5
//   firefox(그냥)           9                 14
//   firefox-fp(지문 주입)   —                 11
//   crawlee-firefox         8                  7
//   crawlee-chromium        6                  —
//   patchright              0 (28쪽 표본, 크롬과 같음)
//   camoufox                실행 실패(GitHub API 한도 / 띄우자마자 segfault exit 139)
// 그냥 파이어폭스가 Crawlee 지문 주입판보다 낫거나 같다 — 효과는 지문이 아니라 파이어폭스
// 자체에서 나온다. 그래서 새 의존성 없이 Playwright 의 firefox 를 쓴다.
// 크롬은 막히고 파이어폭스는 읽은 곳: Zara 3/3 · Chico's 3/3 · Massimo Dutti · Aritzia 일부 ·
// Patagonia(크롬은 열리기만, 파이어폭스는 소재까지). 반대로 Reformation 은 크롬이 더 잘 읽어서
// 무조건 바꾸지 않고 auto(크롬으로 막힌 브랜드만 파이어폭스)를 둔다.
// 시험 실행(저장 안 함, 같은 8개 브랜드 × 20개): firefox 28개 채움 · playwright 17개
//   (실행 45309279164 / 45309291602 — Zara 14:0 · Massimo Dutti 5:0 · Aritzia 4:0 ·
//    Everlane 3:3 · Reformation 2:14 · Chico's·Lululemon 둘 다 0).
//   주의: 이 Zara 14개 상당수는 틀린 값이었다("Wool 100% / Cotton 100%" — 숨은 메뉴의 기획전 이름
//   "100% WOOL | CASHMERE" 가 섞임). 추출 규칙을 고친 뒤 다시 잰 값(45324955886): Zara 30/30,
//   목록은 docs/firefox-enrich-checks.md.
// 추출 규칙은 worker 에서 그대로 떼어 쓴다 — 사본을 만들면 진단과 실제가 어긋난다.
//
// env:
//   BRANDS   쉼표로 구분한 브랜드(비우면 blocked-brands.json 의 확장·헤드리스 담당 중
//            혼용률이 비어 있는 브랜드를 채움률 낮은 순으로)
//   TOP      브랜드 수 상한(기본 6)
//   PER_BRAND 브랜드당 상품 수(기본 120)
//   STORE    1이면 Worker 오버레이에 저장(기본 1)
//   DRY      1이면 저장하지 않고 결과만 출력
//   ENGINE   playwright(스크립트 기본, 워크플로 기본은 auto) | patchright | firefox | auto
//            patchright — Playwright 와 API 가 같은 무료 패치판으로, 자동화 흔적을 지운다.
//            firefox    — 그냥 Playwright 파이어폭스(파이어폭스 자기 UA 그대로). 새 의존성 없음.
//            auto       — 지금 크롬으로 막혀 있는(제외 기간 안) 브랜드만 AUTO_ENGINE(기본
//                         BEST=firefox)으로, 나머지는 playwright 로 읽는다.
//            지문 계층만 다룬다 — IP 평판으로 막는 사이트는 여전히 확장(가정용 IP) 몫이다.
//   STATE_PATH 차단 이력 파일(기본 enrich-browser-state.json — 연기 테스트가 바꿔 쓴다)
//   PICK_ONLY  1이면 브랜드별로 어떤 엔진을 쓸지만 출력하고 끝낸다(브라우저를 띄우지 않음)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { guardRun, flagText } from "./comp-guard.mjs";
import { detailOf, compFromOwnPartsJson as compFromPartsJson, detailRecord } from "./detail-core.mjs";
import { detailFlags, detailApply, mergeDetails } from "./detail-guard.mjs";
import { colorFromTitle } from "./title-color.mjs";
import { WriteCounter, budgetEnv, readLedger, ledgerPuts, remainingToday, writeLedger } from "./kv-budget.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const WORKER = (process.env.WORKER_URL || "https://fabric-extractor.hs-fabric-linker.workers.dev").replace(/\/+$/, "");
const TOKEN = process.env.WORKER_TOKEN || "hsfabriclinker";
const tok = "&token=" + encodeURIComponent(TOKEN);
const TOP = Math.max(1, Number(process.env.TOP) || 6);
const PER_BRAND = Math.max(1, Number(process.env.PER_BRAND) || 120);
const STORE = process.env.STORE !== "0" && process.env.DRY !== "1";
const want = (process.env.BRANDS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
// 한 사이트로 동시에 너무 많이 가면 429 를 부른다. 탭 4개면 충분히 빠르다.
const TABS = Math.max(1, Number(process.env.TABS) || 4);
// 한 탭이 페이지 하나를 본 뒤 쉬는 시간(ms, 0.5~1.5배로 흔든다). 0 이면 안 쉰다.
const PAUSE_MS = Math.max(0, Number(process.env.PAUSE_MS) || 0);
// 이 시각(시작 뒤 65분)이 지나면 새 상품을 열지 않는다(설치 10~20분 + 워크플로 제한 90분 안에 저장·리포트를 끝내려고). 남은 것은 다음 밤.
const DEADLINE = Date.now() + Math.max(5, Number(process.env.TIME_MIN) || 65) * 60_000;
const DRY_TAG = process.env.DRY_TAG || "";
// KV 쓰기 집계(scripts/kv-budget.mjs) — 저장 요청 1회 = KV put 1(오버레이 comp:<site> · 상세 detail:<site>).
// 오늘(UTC) 남은 몫 = 한도 − 예약분(서버 프리페치·크롬 확장·손 실행) − 장부(kv-writes/). 모자라면 상세부터 미룬다:
// 상세는 '남은 브랜드 수'만큼 몫을 남겨 둘 때만 보내고(오버레이 몫을 지킨다), 오버레이는 몫이 남아 있을 때만 보낸다.
// 저장본과 똑같으면 보내지 않는다. Worker 가 '한도 초과'를 돌려주면 그 뒤로는 보내지 않는다.
const KV = new WriteCounter();
const KV_T0 = new Date().toISOString();
const KV_ENV = budgetEnv();
const KV_REMAINING = remainingToday({ limit: KV_ENV.limit, reserve: KV_ENV.reserve, used: ledgerPuts(readLedger(KV_ENV.dir)) });
const sj = (x) => JSON.stringify(x === undefined ? null : x);
// 저장하지 않는 실행(STORE=0 · DRY=1)은 Worker 에 GET 만 보낸다 — fetch 를 감싸 다른 요청은 보내기 전에 막는다.
if (!STORE) {
  const realFetch = globalThis.fetch;
  globalThis.fetch = (input, init) => {
    const method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
    if (method !== "GET" && method !== "HEAD") return Promise.reject(new Error(`STORE=0 — ${method} 요청을 막음`));
    return realFetch(input, init);
  };
  console.log("STORE: 0 — 읽기만 한다(Worker 에 GET 만, 오버레이·상세·차단 이력 저장 안 함).");
}
// 파이어폭스 차선 — 상품 페이지가 파이어폭스로만 열리는 브랜드(enrich-firefox-brands.json, 근거와 함께).
// 혼용률이 가장 빈 순서(TOP)로만 고르면 0~5% 브랜드가 매일 자리를 다 차지해, 20~40% 인 Zara 같은 브랜드는
// 파이어폭스로 120/120 이 읽히는데도(11/24 측정) 차례가 오지 않았다. 차선 브랜드는 순위와 따로 매일 넣는다.
const LANE_FILE = process.env.LANE_FILE ? resolve(process.env.LANE_FILE) : join(ROOT, "enrich-firefox-brands.json");
const LANE_PER = Math.max(1, Number(process.env.LANE_PER) || 0) || null;

// ── 추출 규칙은 worker 한 벌만 쓴다 ─────────────────────────────────
const workerSrc = readFileSync(join(ROOT, "worker/fabric-extractor.js"), "utf8");
const slice = (a, b) => {
  const i = workerSrc.indexOf(a), j = workerSrc.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error("worker 블록을 찾지 못함: " + a);
  return workerSrc.slice(i, j);
};
const compFromHtml = new Function(slice("const FIBRES = {", "function titleCase") + "\n return compFromHtml;")();
const compFromText = new Function(slice("const FIBRES = {", "function titleCase") + "\n return compFromText;")();
const colorFromHtml = new Function(slice("const COLOR_JUNK", "function titleCase") + "\n return colorFromHtml;")();
const { validComp } = new Function(
  slice("const COMP_ITEM_RX", "// ── 페이지 HTML 전체에서 혼용률") + "\n return { validComp, validColor };")();

// ── none 판정·출처 규칙은 야간 보강(enrich-comp.mjs) 한 벌을 그대로 떼어 쓴다 ──
// 두 스크립트가 같은 오버레이에 쓰므로 규칙이 갈라지면 서로의 표시를 망가뜨린다.
const ecSrc = readFileSync(join(ROOT, "scripts/enrich-comp.mjs"), "utf8");
const ecSlice = (a, b) => {
  const i = ecSrc.indexOf(a), j = ecSrc.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error("enrich-comp.mjs 블록을 찾지 못함: " + a);
  return ecSrc.slice(i, j);
};
// productRead(html, name): 이 상품의 본문이 그려진 페이지인가 — none 은 그럴 때만 적는다.
const productRead = new Function(ecSlice("// ── 이 상품 페이지를 정말 읽었나(none 판정) 시작", "// ── 이 상품 페이지를 정말 읽었나(none 판정) 끝") +
  "\n return productRead;")();
// noneSeenBy · markNone · applyLiveComp: none 을 어느 엔진이 적었나(nv) · 지금 페이지 값과 보관본 값의 관계
const { noneSeenBy, markNone, applyLiveComp } = new Function("validComp",
  ecSlice("// ── 혼용률 출처·none 표시 규칙 시작", "// ── 혼용률 출처·none 표시 규칙 끝") +
  "\n return { noneSeenBy, markNone, applyLiveComp };")(validComp);

// 원단이 둘이면 항목에 line 번호가 달려 온다 — 줄로 나눠 담는다.
// (이 변환을 빠뜨리면 '[object Object]' 가 저장된다)
const asComp = (v) => {
  if (!Array.isArray(v)) return String(v || "").trim();
  const lines = [];
  for (const c of v) {
    const n = c.line || 0;
    (lines[n] = lines[n] || []).push(`${c.material} ${c.percent}%`);
  }
  return lines.filter(Boolean).map((l) => l.join(" / ")).join("\n");
};

// ── 상품명·혼용률 대조 시작 — audit-stored-comp.mjs 가 이 구간을 떼어 쓴다
// 상품명이 섬유를 말하는데 읽은 혼용률에 그 섬유가 없으면(또는 "100% 면" 인데 다른 섬유가 섞이면)
// 리포트에 ⚠ 를 단다. 저장 여부를 정하지는 않는다 — 사람이 눈으로 볼 곳을 짚어 줄 뿐이다.
const NAME_FIBRES = { cotton: "Cotton", wool: "Wool", merino: "Wool", linen: "Linen", silk: "Silk", cashmere: "Cashmere",
  viscose: "Viscose", lyocell: "Lyocell", tencel: "Lyocell", modal: "Modal", polyester: "Polyester", nylon: "Nylon",
  leather: "Leather", satin: "", denim: "Cotton", alpaca: "Alpaca", mohair: "Mohair" };
function nameCheck(name, comp) {
  // "Faux Leather"·"Vegan Leather"·"Linen-Look"·"Satin-Effect" 는 그 섬유가 아니라는 뜻이다 — 이름에서 뺀다.
  const n = String(name || "").toLowerCase()
    .replace(/\b(?:faux|vegan|imitation|fake|pleather)[\s-]+[a-z]+/g, " ")
    .replace(/\b[a-z]+[\s-](?:look|like|effect|feel|touch|print)\b/g, " ");
  const c = String(comp || "");
  const notes = [];
  const pure = n.match(/100\s*%\s*([a-z]+)/);
  if (pure && NAME_FIBRES[pure[1]]) {
    const lines = c.split("\n");
    if (!lines.some((l) => l.trim() === `${NAME_FIBRES[pure[1]]} 100%`)) notes.push(`이름은 100% ${pure[1]}`);
  }
  for (const [w, f] of Object.entries(NAME_FIBRES)) {
    if (!f || !new RegExp(`\\b${w}\\b`).test(n)) continue;
    if (w === "denim") continue;
    if (!c.includes(f)) notes.push(`이름에 ${w}, 혼용률에 없음`);
  }
  if (c.split("\n").length > 1) notes.push("두 줄");
  return notes.length ? "⚠ " + [...new Set(notes)].join(" · ") : "";
}
// ── 상품명·혼용률 대조 끝

const api = async (qs, init) => {
  const r = await fetch(WORKER + "/?" + qs + tok, { signal: AbortSignal.timeout(45000), ...(init || {}) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
};

// ── 차단 이력 ───────────────────────────────────────────────────
// 이게 없으면 도구가 매일 같은 벽에 머리를 박는다. 고르는 기준이 "혼용률이
// 가장 비어 있는 브랜드"뿐이라, 사이트가 우리를 막아 영영 0% 인 브랜드가
// 영원히 1등을 한다. 실제로 닷새 동안 3,472개를 시도해 0개를 얻었다 —
// 그동안 채워질 수 있는 브랜드는 뒤에서 차례를 못 받았다.
//
// 그래서 "진짜 크롬으로도 막혔다"를 기록해 두고 한동안 건너뛴다. 영구 제외는
// 아니다 — 사이트 정책은 바뀌고, 실제로 Aerie 는 확장으로도 못 뚫다가 크롬으로
// 뚫렸다. SKIP_DAYS 가 지나면 다시 후보가 된다.
//
// 이력은 엔진마다 따로 남긴다(blocked[site][engine]). 브랜드 단위 하나뿐이면 크롬으로
// 막힌 브랜드가 14일간 통째로 빠져, 파이어폭스로는 열리는 브랜드까지 시도조차 안 한다.
// 예전 모양({site: {brand, until, …}})은 크롬(playwright)으로 막힌 기록으로 읽는다.
const STATE_PATH = process.env.STATE_PATH ? resolve(process.env.STATE_PATH) : join(ROOT, "enrich-browser-state.json");
const SKIP_DAYS = Math.max(1, Number(process.env.SKIP_DAYS) || 14);
const BLOCK_RATIO = 0.9;    // 시도의 이만큼이 차단이면 '막혔다'로 본다

// ── 엔진별 차단 이력 규칙 시작 (test-enrich-skip 이 이 구간을 떼어 직접 돌린다)
const ENGINES_OK = ["playwright", "patchright", "firefox"];
const CHROMIUM = ["playwright", "patchright"];
function normalizeState(raw) {
  const out = { blocked: {} };
  const b = (raw && typeof raw === "object" && raw.blocked && typeof raw.blocked === "object") ? raw.blocked : {};
  for (const [site, v] of Object.entries(b)) {
    if (!v || typeof v !== "object") continue;
    if ("until" in v) out.blocked[site] = { playwright: v };          // 예전 모양 = 크롬 기록
    else {
      const per = {};
      for (const [eng, e] of Object.entries(v)) if (e && typeof e === "object" && "until" in e) per[eng] = e;
      if (Object.keys(per).length) out.blocked[site] = per;
    }
  }
  return out;
}
const skipUntil = (state, site, eng) => Number(((state.blocked[site] || {})[eng] || {}).until || 0);
const isSkipped = (state, site, eng, now) => skipUntil(state, site, eng) > now;
// 지금 크롬으로 막혀 있는가(제외 기간 안). 기간이 지난 기록은 세지 않는다 — 그래야
// 기간이 끝나면 크롬으로 한 번 다시 보고, 다시 읽히면 기록이 풀린다. 기간이 지난 기록까지
// 세면 Reformation 처럼 크롬이 다시 잘 읽는 브랜드(11/24 시험: 크롬 14/20 · 파이어폭스 2/20)가
// 영영 파이어폭스에 묶인다.
const chromiumBlocked = (state, site, now) => CHROMIUM.some((e) => isSkipped(state, site, e, now));
// 이 브랜드를 어떤 엔진으로 읽을지
function pickEngine(state, site, engine, best, now) {
  if (engine !== "auto") return engine;
  return chromiumBlocked(state, site, now) ? best : "playwright";
}
// 한 브랜드의 결과를 이력에 반영한다. 돌려주는 값: "blocked" | "suspect" | "cleared" | ""
//
// 한 번 막혔다고 바로 skipDays(14일)를 잠그지 않는다. 11/24 Chico's·파이어폭스 시험(저장 안 함, 같은
// 설정·몇 분 간격): 12/20 읽힘 → 0/20(4.5초 만에 전부 403) → 0/20(탭 1개·3초 쉼). 탭 수와 무관하게
// 실행마다(러너 IP 마다) 갈렸다. 한 실행의 운으로 14일을 잃지 않게, 처음 막히면 '의심'으로
// suspectDays(2일)만 쉬고, 그 뒤 다시 막히면(앞 기록이 끝난 지 30일 안) 그때 skipDays 로 잠근다.
// 예전 기록(suspect 표시 없음)도 앞 기록으로 센다.
const SUSPECT_DAYS = 2;
const STRIKE_MEMORY_DAYS = 30;
function recordResult(state, site, eng, r, now, skipDays, ratio, suspectDays = SUSPECT_DAYS) {
  if (r.tried >= 10 && r.blocked / r.tried >= ratio) {
    const prev = (state.blocked[site] || {})[eng];
    const confirmed = !!prev && now - Number(prev.until || 0) < STRIKE_MEMORY_DAYS * 86400000;
    state.blocked[site] = state.blocked[site] || {};
    state.blocked[site][eng] = {
      brand: r.brand, until: now + (confirmed ? skipDays : suspectDays) * 86400000,
      at: new Date(now).toISOString().slice(0, 10), ratio: Math.round((r.blocked / r.tried) * 100),
      ...(confirmed ? {} : { suspect: 1 }),
    };
    return confirmed ? "blocked" : "suspect";
  }
  if (r.ok > 0 && state.blocked[site] && state.blocked[site][eng]) {
    delete state.blocked[site][eng];
    if (!Object.keys(state.blocked[site]).length) delete state.blocked[site];
    return "cleared";
  }
  return "";
}
// ── 엔진별 차단 이력 규칙 끝

const BEST = "firefox";   // auto 가 크롬으로 막힌 브랜드에 쓰는 엔진(맨 위 주석의 실측 참고)
// firefox-fresh — 파이어폭스로, 상품마다 쿠키가 빈 새 창(첫 페이지만 열리고 다음부터 막히는 사이트를 재 보려고).
const ENGINE_RAW = (process.env.ENGINE || "playwright").toLowerCase();
const FRESH_ALL = ENGINE_RAW === "firefox-fresh";
const ENGINE_IN = FRESH_ALL ? "firefox" : ENGINE_RAW;
const ENGINE = ENGINE_IN === "auto" || ENGINES_OK.includes(ENGINE_IN) ? ENGINE_IN : "playwright";
const AUTO_ENGINE = ENGINES_OK.includes(String(process.env.AUTO_ENGINE || "").toLowerCase())
  ? process.env.AUTO_ENGINE.toLowerCase() : BEST;

let state = { blocked: {} };
try { state = normalizeState(JSON.parse(readFileSync(STATE_PATH, "utf8"))); } catch (e) {}
const engineOf = (site) => pickEngine(state, site, ENGINE, AUTO_ENGINE, Date.now());

// ── 대상 고르기 ─────────────────────────────────────────────────
const catalogs = ((await api("catalogs=1")).list || []).filter((c) => c && c.site && (c.count || 0) > 0);
let targets = [];
for (const c of catalogs) {
  if (want.length && !want.includes(String(c.brand || "").toLowerCase())) continue;
  targets.push(c);
}
const skipped = [];
const recheckBrands = [];   // auto 가 '다른 엔진이 적은 none 다시 보기'로 파이어폭스를 고른 브랜드
const lane = [];
if (!want.length) {
  // 파이어폭스 차선 — 순위와 따로, 맨 앞에(시간이 모자라도 먼저 돈다).
  let laneList = [];
  try { laneList = (JSON.parse(readFileSync(LANE_FILE, "utf8")).brands || []).filter((b) => b && b.brand); } catch (e) {}
  for (const b of laneList) {
    const c = targets.find((t) => String(t.brand || "").toLowerCase() === String(b.brand).toLowerCase());
    if (!c) continue;
    if (isSkipped(state, c.site, "firefox", Date.now())) {
      skipped.push(`${c.brand}(firefox ${Math.ceil((skipUntil(state, c.site, "firefox") - Date.now()) / 86400000)}일 · 차선)`);
      continue;
    }
    lane.push({ ...c, engine: "firefox", fresh: !!b.fresh, per: Number(b.per) || LANE_PER || PER_BRAND, lane: true });
  }
  if (lane.length) console.log(`파이어폭스 차선 ${lane.length}개: ${lane.map((c) => `${c.brand}${c.fresh ? "(새 창)" : ""}`).join(", ")}`);
  const inLane = new Set(lane.map((c) => c.site));
  // 비어 있는 순서대로. 오버레이를 읽어 혼용률이 없는 상품 수를 센다.
  const scored = [];
  for (const c of targets) {
    if (inLane.has(c.site)) continue;
    // 이름을 직접 준 경우(BRANDS=)는 사람이 일부러 고른 것이므로 건너뛰지 않는다.
    // 이력은 이 브랜드를 읽을 엔진 기준으로 본다 — 크롬으로 막혔어도 파이어폭스로 읽을
    // 차례라면 건너뛰지 않는다.
    const eng = engineOf(c.site);
    if (isSkipped(state, c.site, eng, Date.now())) {
      const d = Math.ceil((skipUntil(state, c.site, eng) - Date.now()) / 86400000);
      skipped.push(`${c.brand}(${eng} ${d}일)`);
      continue;
    }
    let ov = {};
    try { ov = await api("comps=" + encodeURIComponent(c.site)); } catch (e) {}
    // '사이트가 안 적음'을 확인한 상품은 더 손댈 것이 없으므로 채운 것과 같이 센다.
    // 안 그러면 Loft(643개 전부 미표기)처럼 영영 0% 인 브랜드가 "가장 비어 있음"
    // 1등을 계속 차지하고, 정작 자리는 차지한 채 아무것도 안 한다.
    //
    // 단, 미표기는 '이 브랜드를 읽을 엔진이 확인한 것'만 센다(noneSeenBy). 다른 엔진이 적은 none 은
    // 이 엔진으로 한 번 더 볼 거리다.
    let filled = 0, settled = 0, unseenBest = 0;
    for (const o of Object.values(ov || {})) {
      if (!o) continue;
      if (validComp(String(o.comp || "").trim())) { filled++; settled++; }
      else if (o.none) {
        if (noneSeenBy(o, eng)) settled++;
        if (!noneSeenBy(o, AUTO_ENGINE)) unseenBest++;
      }
    }
    let miss = c.count - settled, useEng = eng, rate = settled / c.count;
    // auto: 크롬으로는 더 할 일이 없는데(미표기 대부분이 크롬·fetch 몫) 파이어폭스가 아직 안 본 none 이
    // 많은 브랜드는 파이어폭스로 한 번 다시 본다. Patagonia 가 그렇다 — 남은 167개가 전부 예전 none 이라
    // 크롬 차례에는 할 일이 없고, 크롬 차단 이력도 9/28 에 끝나 auto 가 파이어폭스를 고를 일이 없었다.
    // 파이어폭스가 한 번 보고 나면 nv 에 firefox 가 붙어 다시 고르지 않는다 — 상품당 한 번이다.
    if (ENGINE === "auto" && eng !== AUTO_ENGINE && miss <= 30 && unseenBest > 30 && !isSkipped(state, c.site, AUTO_ENGINE, Date.now())) {
      useEng = AUTO_ENGINE; miss = unseenBest; rate = (c.count - unseenBest) / c.count;
      recheckBrands.push(c.brand);
    }
    if (miss > 30) scored.push({ ...c, miss, rate, engine: useEng });
  }
  scored.sort((a, b) => a.rate - b.rate || b.miss - a.miss);
  targets = [...lane, ...scored.slice(0, TOP)];
} else {
  targets = targets.slice(0, TOP);
}
if (skipped.length) console.log(`건너뜀(차단 이력): ${skipped.join(" · ")}\n`);

if (!targets.length) { console.log("대상 브랜드 없음"); process.exit(0); }
console.log(`대상 ${targets.length}개: ${targets.map((t) => t.brand).join(", ")}\n`);

for (const t of targets) {
  t.engine = t.engine || engineOf(t.site);
  if (FRESH_ALL && t.engine === "firefox") t.fresh = true;
}
console.log(`엔진: ${ENGINE}${ENGINE === "auto" ? ` (크롬 차단 이력이 있으면 ${AUTO_ENGINE})` : ""}`);
if (recheckBrands.length) console.log(`  (다른 엔진이 적은 미표기를 ${AUTO_ENGINE} 로 다시 볼 브랜드: ${recheckBrands.join(", ")})`);
for (const t of targets) console.log(`  · ${t.brand} → ${t.engine}${t.fresh ? "(상품마다 새 창)" : ""}${t.lane ? " · 차선" : ""}`);
if (process.env.PICK_ONLY === "1") process.exit(0);

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const VIEW = { locale: "en-US", viewport: { width: 1366, height: 1400 } };
const browsers = [];
const ctxCache = {};
const browserOf = {};
// 상품마다 쓰는 새 창(쿠키 없음) — 같은 브라우저에서 컨텍스트만 새로 만든다. 다 쓰면 닫는다.
async function freshContext(eng) {
  await contextFor(eng);
  const ctx = await browserOf[eng].newContext(eng === "firefox" ? VIEW : { userAgent: UA, ...VIEW });
  await ctx.route("**/*", (route) => {
    const t = route.request().resourceType();
    return (t === "image" || t === "font" || t === "media") ? route.abort() : route.continue();
  });
  return ctx;
}
// 엔진마다 브라우저·컨텍스트를 한 번만 띄운다(auto 면 두 엔진이 섞일 수 있다).
async function contextFor(eng) {
  if (ctxCache[eng]) return ctxCache[eng];
  let ctx;
  if (eng === "playwright" || eng === "patchright") {
    const { chromium } = await import(eng);
    const browser = await chromium.launch({
      ...(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {}),
      // 헤드리스 수집(browser-collect)과 같은 설정 — 그쪽은 이 설정으로 23개 브랜드를 매일 읽는다.
      args: ["--disable-blink-features=AutomationControlled", "--no-sandbox", "--disable-http2"],
    });
    browsers.push(browser);
    browserOf[eng] = browser;
    // patchright 는 UA 를 덮어쓰면 오히려 지문이 어긋난다 — 크롬 자기 값을 쓰게 둔다.
    ctx = await browser.newContext({ ...(eng === "patchright" ? {} : { userAgent: UA }), ...VIEW });
    if (eng === "playwright") {
      await ctx.addInitScript(() => { Object.defineProperty(navigator, "webdriver", { get: () => undefined }); });
    }
  } else {
    // 파이어폭스. 크롬 UA 를 붙이지 않는다 — 파이어폭스 엔진에 크롬 UA 면 지문이 어긋난다.
    const { firefox } = await import("playwright");
    const browser = await firefox.launch();
    browsers.push(browser);
    browserOf[eng] = browser;
    ctx = await browser.newContext(VIEW);
  }
  // 이미지·폰트·영상은 받지 않는다. 혼용률은 글자에만 있고, 안 받으면 몇 배 빠르다.
  await ctx.route("**/*", (route) => {
    const t = route.request().resourceType();
    return (t === "image" || t === "font" || t === "media") ? route.abort() : route.continue();
  });
  console.log(`  (${eng} 브라우저 띄움)`);
  return (ctxCache[eng] = ctx);
}

// 200 으로 와도 본문이 봇 확인 화면인 경우가 있다. 그걸 '사이트가 소재를 안 적음(none)'으로
// 기록하면 21일 동안 그 상품을 다시 안 본다 — 차단으로 세야 한다.
const CHALLENGE_RX = /access denied|pardon our interruption|are you a human|attention required|verify you are human|unusual traffic|press (and|&) hold|captcha|just a moment/i;

const rows = [];
const reads = [];   // 상품마다 무엇을 읽었나 — 리포트에서 눈으로 확인할 수 있게
const conflicts = [];   // 지금 페이지 값이 이미 있던 값과 다른 상품
const guardHeld = [];   // 저장 직전 가드가 보류한 값(브랜드 전체에 되풀이되는 사이트 장식)
const shells = [];      // 껍데기로 센 페이지의 예(제목·글 앞부분)
let grandFilled = 0, grandTried = 0;

let tIdx = 0;
for (const c of targets) {
  tIdx++;
  let cat, overlay = {}, overlayOk = true;
  try { cat = await api("catalog=" + encodeURIComponent(c.site)); }
  catch (e) { console.log(`  !! ${c.brand} 카탈로그 읽기 실패: ${e.message}`); continue; }
  // 저장본을 못 읽으면 이 브랜드의 오버레이는 저장하지 않는다 — 빈 값 위에 이번 결과만 얹어 통째로 덮으면 쌓아 둔 혼용률이
  // 날아간다(야간 보강에서 실제로 겪은 사고 — Cotton on 98% → 0%).
  try { overlay = await api("comps=" + encodeURIComponent(c.site)); } catch (e) { overlay = {}; overlayOk = false; }

  // 이미 옳은 혼용률이 있는 상품은 건너뛴다.
  // 이미 옳은 혼용률이 있는 상품, 그리고 "사이트가 안 적는다"를 최근에 확인한
  // 상품은 건너뛴다.
  //
  // 뒤엣것이 없어서 절반을 헛돌았다. 페이지를 정상적으로 열고 → 소재가 없는 걸
  // 확인하고(none) → 내일 또 같은 페이지를 여는 짓을 매일 했다. 8/20 실행에서
  // Prana 65 · Loft 120 · Boldest 120, 시도 665개 중 305개(46%)가 그런 상품이었다.
  // Loft 는 8/9·8/20·8/21 세 번 같은 답을 받았다.
  //
  // 차단은 브랜드 단위로 걸러지는데(enrich-browser-state.json) 미표기는 상품마다
  // 다를 수 있어 여기서 상품 단위로 본다 — 같은 브랜드라도 어떤 상품은 적고
  // 어떤 상품은 안 적는다(Mint velvet 이 그렇다: 채움 51 · 미표기 68).
  // 영구 제외는 아니다. 사이트가 표기를 추가할 수 있으므로 NONE_DAYS 뒤에 다시 본다.
  //
  // 엔진마다 열리는 페이지가 다르다 — Patagonia 는 fetch·크롬으로는 1,017자 껍데기, 파이어폭스로는
  // 본문이 나온다. 그래서 none 은 '지금 이 브랜드를 읽는 엔진'이 적은 것일 때만 믿는다(noneSeenBy).
  // 다른 엔진이 적은 none 은 한 번 더 열어 보고, 이 엔진도 소재를 못 찾으면 nv 에 이 엔진을 더한다 —
  // 그 뒤로는 건너뛴다. 엔진마다 상품당 한 번뿐이라 비용이 묶인다.
  const NONE_DAYS = Math.max(1, Number(process.env.NONE_DAYS) || 21);
  // 2026-11-30 전의 읽기는 스크롤·늦게 그려지는 칸을 기다리지 않아, 소재가 있는데도 미표기로 적은 것이 많다
  // (실측: Oysho 30개 중 예전 코드 미표기 13 · 껍데기 16 → 새 코드 30개 모두 채움). 그때 적힌 미표기는 믿지 않고 다시 본다.
  const NONE_TRUSTED_SINCE = process.env.NONE_TRUSTED_SINCE != null ? Number(process.env.NONE_TRUSTED_SINCE) : Date.UTC(2026, 10, 30, 6, 0);
  const now = Date.now();
  let skippedNone = 0, recheckNone = 0;
  const todo = (cat.items || [])
    .filter((p) => {
      if (!p || !p.productUrl) return false;
      const o = overlay[p.productUrl] || {};
      if (validComp(String(o.comp || "").trim())) return false;
      if (o.none && o.t && o.t >= NONE_TRUSTED_SINCE && now - o.t < NONE_DAYS * 86400000) {
        if (noneSeenBy(o, c.engine)) { skippedNone++; return false; }
        recheckNone++;
      }
      return true;
    })
    .slice(0, c.per || PER_BRAND);
  if (skippedNone) console.log(`  · ${c.brand} — 사이트 미표기로 확인된 ${skippedNone}개는 건너뜀`);
  if (recheckNone) console.log(`  · ${c.brand} — 다른 엔진이 미표기로 적은 ${recheckNone}개를 ${c.engine} 로 다시 봄(대상 안에서 앞쪽 ${PER_BRAND}개까지)`);
  if (!todo.length) { console.log(`  · ${c.brand} — 채울 것 없음`); continue; }

  const stat = { ok: 0, none: 0, shell: 0, blocked: 0, err: 0, late: 0, r429: 0 };
  let stopBrand = "";   // 429 를 받으면 이 브랜드는 여기서 멈춘다
  const patch = {};
  const dpatch = {};   // 상품 상세 — detail:<site> 에 따로 저장
  let i = 0;
  let ctx;
  try { ctx = await contextFor(c.engine); }
  catch (e) { console.log(`  !! ${c.brand} — ${c.engine} 브라우저를 띄우지 못함: ${String(e.message || e).split("\n")[0]}`); continue; }
  await Promise.all(Array.from({ length: Math.min(TABS, todo.length) }, async () => {
    let page = c.fresh ? null : await ctx.newPage();
    try {
      while (i < todo.length) {
        if (stopBrand || Date.now() > DEADLINE) { stat.late += todo.length - i; i = todo.length; break; }
        const p = todo[i++];
        let fctx = null;
        try {
          if (c.fresh) { fctx = await freshContext(c.engine); page = await fctx.newPage(); }
          const resp = await page.goto(p.productUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
          const status = resp ? resp.status() : 0;
          if (status === 429) { stat.r429++; stopBrand = p.productUrl; console.log(`    !! ${c.brand} 429 — 이 브랜드는 이 실행에서 멈춤`); }
          if (status >= 400) { stat.blocked++; continue; }
          // 실제 화면에서 소재·상세가 그려지도록 돕는다(확장 1.7.30 의 readRenderedPage 와 같은 순서).
          //   ① 상품 이름이 화면에 그려질 때까지 최대 6초 — 뼈대만 뜬 순간에 읽어 '껍데기'로 세던 것(마시모두띠 74개)
          //   ② 아래로 천천히 내렸다 올린다 — 스크롤해야 그려지는 상세 칸
          //   ③ 닫힌 소재·상세 칸만 펼친다(이미 열린 칸은 누르면 닫힌다) · 3초 뒤 한 번 더
          //   ④ 퍼센트+섬유 글이 보일 때까지 최대 약 8초 · 웹 컴포넌트(shadow DOM) 안 글도 HTML 에 붙인다
          const nameWords = String(p.name || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3).slice(0, 4);
          if (nameWords.length) {
            await page.waitForFunction((ws) => {
              const t = ((document.body && document.body.innerText) || "").toLowerCase();
              return ws.filter((w) => t.includes(w)).length >= Math.ceil(ws.length * 0.6);
            }, nameWords, { timeout: 6000 }).catch(() => {});
          }
          const shadowHtml = await page.evaluate(async () => {
            const wait = (ms) => new Promise((r) => setTimeout(r, ms));
            const text = () => (document.body && document.body.innerText) || "";
            const rx = /composition|material|fabric|소재|혼용|content/i;
            const dx = /^(?:product\s+)?(?:details?|description|features?|fit|size\s*(?:&|and)\s*fit|fit\s*(?:&|and)\s*sizing|care|specifications|overview|highlights|product info)\b/i;
            const expand = () => {
              for (const d of document.querySelectorAll("details")) d.open = true;
              for (const b of document.querySelectorAll('button,[role="button"],[aria-expanded="false"]')) {
                if (b.getAttribute("aria-expanded") === "true" || b.tagName === "SUMMARY") continue;
                const t = (b.textContent || "").trim();
                if (rx.test(t) || rx.test(b.getAttribute("aria-label") || "") || (t.length < 60 && dx.test(t) && !b.closest("nav,header,footer"))) {
                  try { b.click(); } catch (e) {}
                }
              }
            };
            const fibre = /(\d{1,3}\s?%\s*(?:[A-Za-z]+\s)?(cotton|polyester|viscose|wool|linen|silk|nylon|polyamide|elastane|spandex|lyocell|modal|cashmere|acrylic|rayon|leather|hemp|alpaca|mohair))|((cotton|polyester|viscose|wool|linen|silk|nylon|polyamide|elastane|spandex|lyocell|modal|cashmere|acrylic|rayon|hemp)\s*\d{1,3}\s?%)/i;
            try {
              const H = Math.max(document.body ? document.body.scrollHeight : 0, 2000);
              for (let y = 0; y <= H; y += Math.max(600, Math.round(H / 8))) { window.scrollTo(0, y); await wait(150); }
              window.scrollTo(0, 0);
            } catch (e) {}
            expand();
            for (let k = 0; k < 16; k++) {
              if (fibre.test(text())) break;
              if (k === 6) expand();
              await wait(500);
            }
            let sh = "";
            try { for (const el of document.querySelectorAll("*")) if (el.shadowRoot && sh.length < 300000) sh += el.shadowRoot.innerHTML; } catch (e) {}
            return sh;
          }).catch(() => "");
          const html = (await page.content()) + (shadowHtml ? '<div data-rack-shadow>' + shadowHtml + '</div>' : '');
          const head = (await page.title().catch(() => "")) + " " +
            (await page.locator("body").innerText().catch(() => "")).slice(0, 600);
          if (CHALLENGE_RX.test(head)) { stat.blocked++; continue; }
          const isThis = productRead(html, p.name || "");
          const comp = asComp(compFromHtml(html)) ||
            asComp(compFromText(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " "))) ||
            // Massimo Dutti 형 — 소재가 페이지 JSON(parts/components)에만. 이 상품의 본문일 때만 믿는다.
            (isThis ? asComp(compFromPartsJson(html, p.productUrl)) : "");
          // 제목 "<상품명> in <컬러> | <브랜드>" 도 본다 — The Upside 는 컬러를 제목에만 적는다(scripts/title-color.mjs).
          const color = colorFromHtml(html) || (isThis ? colorFromTitle(html, p.productUrl) : "");
          // 상품 상세(설명·디테일·사진 전부 …) — 이 상품의 본문이 그려진 페이지일 때만.
          if (isThis) dpatch[p.productUrl] = detailRecord(detailOf(html, p.productUrl, null));
          if (validComp(comp)) {
            patch[p.productUrl] = { comp, ...(color ? { color } : {}) };
            reads.push({ brand: c.brand, name: p.name || "", url: p.productUrl, comp });
            stat.ok++;
          } else if (isThis) {
            // 이 상품의 본문이 그려진 페이지인데 소재 표기가 없다 = 사이트가 안 적는다.
            patch[p.productUrl] = { none: 1, ...(color ? { color } : {}) };
            stat.none++;
          } else {
            // 차단 화면은 아니지만 이 상품의 본문이 안 그려졌다(껍데기·다른 페이지로 넘어감).
            // 소재가 없다고 결론 내릴 수 없다 — 아무것도 적지 않고, 차단과 같이 센다.
            stat.shell++;
            // 무엇이 왔는지 리포트에 몇 개 남긴다(제목 + 화면 글 앞부분) — 점검 화면인지, 다른 페이지인지.
            if (shells.length < 12) shells.push({ brand: c.brand, name: p.name || "", url: p.productUrl, head: head.replace(/\s+/g, " ").trim().slice(0, 160) });
          }
        } catch (e) {
          const msg = String((e && e.message) || e);
          // 크롬은 net::ERR_…, 파이어폭스는 NS_ERROR_… 로 연결 거부를 알린다.
          if (/net::ERR|NS_ERROR|NS_BINDING|Timeout/i.test(msg)) stat.blocked++; else stat.err++;
        } finally {
          if (fctx) { await fctx.close().catch(() => {}); page = null; }
          if (PAUSE_MS && i < todo.length) await new Promise((r) => setTimeout(r, Math.round(PAUSE_MS * (0.5 + Math.random()))));
        }
      }
    } finally { if (page) await page.close().catch(() => {}); }
  }));

  // 저장 직전 가드(comp-guard.mjs) — 야간 보강과 같은 규칙. 이번에 읽은 값을 이 브랜드의 저장값과 함께 보고,
  // 브랜드 전체에 되풀이되는 조각이면 혼용률을 저장하지 않는다(컬러는 저장). 리포트에 남긴다.
  {
    const items = cat.items || [];
    const nameOf = new Map(items.map((p) => [p.productUrl, p.name || ""]));
    const stored = items.map((p) => ({ url: p.productUrl, name: p.name || "",
      comp: String(p.comp || "").trim() || String((overlay[p.productUrl] || {}).comp || "").trim() }))
      .filter((x) => validComp(x.comp));
    const incoming = Object.entries(patch).filter(([, v]) => v.comp).map(([url, v]) => ({ url, name: nameOf.get(url) || "", comp: v.comp }));
    const { held } = guardRun(stored, incoming);
    for (const [u, h] of held) {
      guardHeld.push({ brand: c.brand, url: u, name: h.name, comp: h.comp, why: flagText(h.flag) });
      const v = { ...patch[u] };
      delete v.comp;
      patch[u] = v;   // 빈 객체여도 남긴다 — 시도 시각(t)이 찍힌다
      stat.ok--; stat.held = (stat.held || 0) + 1;
    }
  }
  grandFilled += stat.ok; grandTried += todo.length - stat.late;
  const line = `${c.brand} [${c.engine}${c.fresh ? " 새 창" : ""}] — 시도 ${todo.length - stat.late} · ✅ ${stat.ok}${stat.held ? ` · 가드 보류 ${stat.held}` : ""} · 미표기 ${stat.none} · 껍데기 ${stat.shell} · 차단/타임아웃 ${stat.blocked} · 오류 ${stat.err}` +
    (stat.r429 ? ` · 429 로 멈춤` : "") + (stat.late ? ` · 시간·멈춤으로 못 연 ${stat.late}` : "");
  console.log("  · " + line);
  rows.push({ brand: c.brand, site: c.site, engine: c.engine + (c.fresh ? " 새 창" : "") + (c.lane ? " · 차선" : ""), total: c.count, ...stat, tried: todo.length - stat.late });

  // 이번 결과를 이력에 남긴다. 거의 다 막혔으면 한동안 후보에서 뺀다.
  // 반대로 하나라도 읽혔으면 이력을 지운다 — 사이트가 다시 열린 것이므로
  // 옛 판정에 발이 묶이면 안 된다.
  // 이력은 이 브랜드를 읽은 엔진 칸에만 적는다 — 크롬으로 막혔다고 파이어폭스 기록까지 잠그지 않는다.
  const verdict = recordResult(state, c.site, c.engine,
    { brand: c.brand, tried: todo.length - stat.late, blocked: stat.blocked + stat.shell, ok: stat.ok + (stat.held || 0) }, Date.now(), SKIP_DAYS, BLOCK_RATIO);
  if (verdict === "blocked") console.log(`    → ${c.engine} 로는 ${SKIP_DAYS}일간 후보에서 제외(차단 ${state.blocked[c.site][c.engine].ratio}%, 연달아 막힘)`);
  if (verdict === "suspect") console.log(`    → ${c.engine} 로 처음 막힘(${state.blocked[c.site][c.engine].ratio}%) — ${SUSPECT_DAYS}일만 쉬고 다시 본다(또 막히면 ${SKIP_DAYS}일)`);
  if (verdict === "cleared") console.log(`    → ${c.engine} 로 다시 읽히기 시작 — 차단 이력 해제`);

  // 합치기 — DRY 여도 한다(엇갈린 값을 리포트에 남기려고). 저장은 STORE 일 때만.
  // 규칙(applyLiveComp·markNone)은 야간 보강과 같다:
  //   지금 페이지에서 읽은 혼용률 — 빈 칸이면 채우고, 보관본(via=wayback) 값과 같으면 via·wd 를 지우고,
  //   보관본과 다르면 지금 페이지 값으로 바꾼다(엇갈림은 리포트에). 혼용률이 들어가면 none·nv 를 지운다.
  //   none — 옳은 혼용률이 없을 때만, nv 에 이 엔진을 더한다.
  // 예전엔 { ...기존, ...새 값 } 이라 지금 페이지에서 읽어도 via:"wayback" 이 남았다.
  const merged = { ...overlay };
  {
    const now = Date.now();
    for (const [u, v] of Object.entries(patch)) {
      const cur = { ...(merged[u] || {}) };
      if (v.comp) {
        const r = applyLiveComp(cur, v.comp);
        if (r.conflict) conflicts.push({ brand: c.brand, url: u, ...r.conflict, act: r.act });
      } else if (v.none && !validComp(String(cur.comp || "").trim())) markNone(cur, c.engine);
      if (v.color) cur.color = v.color;
      cur.t = now;
      merged[u] = cur;
    }
  }
  if (!STORE && Object.keys(patch).length) KV.wouldSend("overlay");
  if (!STORE && Object.keys(dpatch).length) KV.wouldSend("details");
  let ovGo = STORE && Object.keys(patch).length > 0;
  if (ovGo && !overlayOk) { ovGo = false; KV.fail("overlay", c.site, "저장본을 못 읽음 — 저장 안 함"); console.log("    !! 오버레이 저장본을 못 읽어 저장하지 않음(빈 값 위에 덮지 않게)"); }
  else if (ovGo && sj(merged) === sj(overlay)) { ovGo = false; KV.same++; }
  else if (ovGo && (KV.limitHit || KV.puts + 1 > KV_REMAINING)) {
    ovGo = false; KV.deferred.push({ kind: "overlay", site: c.site, prio: 0 });
    console.log(`    오늘 쓰기 몫이 모자라 오버레이 저장을 미룸(${KV.limitHit ? "한도 초과" : `남은 몫 ${KV_REMAINING - KV.puts}`}) — 다음 실행이 다시 읽는다`);
  }
  if (ovGo) {
    // 오버레이는 통째로 저장한다(Worker 는 본문을 그대로 KV 에 넣기만 한다).
    let saved = false;
    for (let a = 0; a < 3 && !saved; a++) {
      try {
        KV.sent("overlay");
        const r = await fetch(`${WORKER}/?store=overlay&site=${encodeURIComponent(c.site)}${tok}`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(merged), signal: AbortSignal.timeout(45000),
        });
        const j = await r.json().catch(() => null);
        if (j && j.ok) { saved = true; KV.ok("overlay"); }
        else if (j && /limit exceeded/i.test(String(j.error))) { KV.fail("overlay", c.site, j.error); console.log(`    !! 저장 실패 — ${j.error}`); break; }
        else if (a === 2) { KV.fail("overlay", c.site, (j && j.error) || r.status); console.log(`    !! 저장 실패 HTTP ${r.status}`); }
      } catch (e) { if (a === 2) console.log(`    !! 저장 오류 ${String(e.message || e)}`); }
      if (!saved) await new Promise((r2) => setTimeout(r2, 2000));
    }
  }
  // 상품 상세 저장 — 저장값을 먼저 읽고(못 읽으면 저장하지 않는다), 가드(detail-guard.mjs) 뒤 합쳐 통째로 넘긴다.
  // 상세는 3순위 — 남은 브랜드의 오버레이 몫(브랜드당 1)을 남겨 둘 때만 보낸다.
  let detGo = STORE && Object.keys(dpatch).length > 0;
  if (detGo && (KV.limitHit || KV.puts + 1 > KV_REMAINING - (targets.length - tIdx))) {
    detGo = false; KV.deferred.push({ kind: "details", site: c.site, prio: 3 });
    console.log("    오늘 쓰기 몫이 모자라 상세 저장을 미룸 — 다음 실행이 다시 읽는다");
  }
  if (detGo) {
    let dmap = null;
    try {
      const r = await fetch(`${WORKER}/?details=${encodeURIComponent(c.site)}${tok}`, { signal: AbortSignal.timeout(30000) });
      if (r.ok) { const j = await r.json(); if (j && typeof j === "object" && !Array.isArray(j) && !j.error) dmap = j; }
    } catch (e) {}
    if (dmap) {
      const nameOf = new Map((cat.items || []).map((p) => [p.productUrl, p.name || ""]));
      const flags = detailFlags(Object.entries(dmap).map(([url, d]) => ({ url, name: nameOf.get(url) || "", desc: d && d.desc, feat: d && d.feat })),
        Object.entries(dpatch).map(([url, d]) => ({ url, name: nameOf.get(url) || "", desc: d.desc, feat: d.feat })));
      const clean = {};
      for (const [u, d] of Object.entries(dpatch)) clean[u] = detailApply(d, flags).rec;
      const { merged: dm, added } = mergeDetails(dmap, clean, Date.now());
      if (sj(dm) === sj(dmap)) { KV.same++; console.log("    상세 — 저장본과 같아 보내지 않음"); }
      else try {
        KV.sent("details");
        const r = await fetch(`${WORKER}/?store=details&site=${encodeURIComponent(c.site)}${tok}`, {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dm), signal: AbortSignal.timeout(60000),
        });
        const j = await r.json().catch(() => null);
        if (j && j.ok) KV.ok("details"); else KV.fail("details", c.site, (j && j.error) || r.status);
        console.log(`    상세 ${j && j.ok ? "저장" : "저장 실패"} — +${added}`);
      } catch (e) { console.log(`    !! 상세 저장 오류 ${String(e.message || e)}`); }
    } else console.log("    상세 저장값을 못 읽어 상세는 저장하지 않음");
  }
}

for (const b of browsers) await b.close().catch(() => {});

const md = [
  `# 혼용률 보강 — 진짜 크롬 (${new Date().toISOString().slice(0, 16).replace("T", " ")}Z)`,
  "",
  "평 fetch 로는 차단되는 브랜드를 진짜 브라우저(크롬·파이어폭스)로 다시 읽은 결과입니다.",
  "",
  `- 시도 ${grandTried}개 · **채움 ${grandFilled}개** (${grandTried ? Math.round((grandFilled / grandTried) * 100) : 0}%)`,
  STORE ? "" : "- (저장하지 않음 — DRY 실행)",
  "",
  `- 엔진: ${ENGINE}${ENGINE === "auto" ? ` (크롬 차단 이력이 있는 브랜드는 ${AUTO_ENGINE})` : ""}`,
  "",
  "| 브랜드 | 엔진 | 상품 | 시도 | 채움 | 사이트 미표기 | 껍데기 | 차단·타임아웃 | 오류 |",
  "|---|---|---:|---:|---:|---:|---:|---:|---:|",
  ...rows.map((r) => `| ${r.brand} | ${r.engine} | ${r.total} | ${r.tried} | **${r.ok}** | ${r.none} | ${r.shell} | ${r.blocked} | ${r.err} |`),
  "",
  "껍데기 = 차단 화면은 아닌데 이 상품의 본문(상품명)이 화면에 안 그려진 페이지. 미표기(none)로 적지 않고 차단과 같이 센다.",
  "",
  ...(skipped.length ? [`- 건너뜀(차단 이력): ${skipped.join(" · ")}`, ""] : []),
  "차단·타임아웃이 대부분이면 진짜 크롬으로도 안 된다는 뜻이므로, 그 브랜드는",
  "사람 PC 의 확장(가정용 IP)이 맡아야 합니다. '사이트 미표기'가 대부분이면",
  "더 할 수 있는 것이 없습니다 — 엑셀에 '정보 없음'으로 나갑니다.",
  "",
  ...(shells.length ? [
    `<details><summary>껍데기로 센 페이지 예 ${shells.length}개(제목 + 화면 글 앞부분)</summary>`,
    "",
    ...shells.map((x) => `- ${x.brand} · ${String(x.name).slice(0, 60)} — ${x.url}\n  > ${x.head.replace(/\|/g, "/")}`),
    "",
    "</details>",
    "",
  ] : []),
  ...(guardHeld.length ? [
    `## 저장 직전 가드가 보류한 혼용률 (${guardHeld.length})`,
    "",
    "이 브랜드의 다른 상품에도 똑같이 되풀이되는 값이라 상품의 소재가 아니라 페이지 틀(메뉴·배너·추천 블록)의 글로 보고 저장하지 않았다(scripts/comp-guard.mjs). 칸은 비어 있고 나중에 다시 읽는다.",
    "",
    "| 브랜드 | 상품 | 읽은 값 | 이유 |",
    "|---|---|---|---|",
    ...guardHeld.slice(0, 100).map((x) => `| ${x.brand} | [${String(x.name || "(이름 없음)").replace(/\|/g, "/").slice(0, 60)}](${x.url}) | ${String(x.comp).replace(/\n/g, " ‖ ")} | ${x.why.replace(/\|/g, "/")} |`),
    "",
  ] : []),
  ...(conflicts.length ? [
    `## 혼용률이 엇갈린 상품 (${conflicts.length})`,
    "",
    "지금 페이지에서 읽은 값이 이미 있던 값과 다르다. 보관본 값이었으면 지금 페이지 값으로 바꿨고(바꿈), 지금 페이지에서 읽었던 값이면 그대로 뒀다(유지).",
    "",
    "| 브랜드 | 상품 | 있던 값 | 지금 페이지 | 처리 |",
    "|---|---|---|---|---|",
    ...conflicts.slice(0, 100).map((x) => `| ${x.brand} | ${x.url} | ${String(x.old).replace(/\n/g, " ‖ ")}${x.oldVia ? ` (${x.oldVia} ${x.oldWd})` : ""} | ${String(x.live).replace(/\n/g, " ‖ ")} | ${x.act === "replace" ? "바꿈" : "유지"} |`),
    "",
  ] : []),
  ...(reads.length ? [
    `<details><summary>읽은 혼용률 ${reads.length}개 — 상품명과 함께(⚠ 는 상품명과 안 맞아 보이는 것)</summary>`,
    "",
    "| 브랜드 | 상품명 | 혼용률 | 확인 |",
    "|---|---|---|---|",
    ...reads.slice(0, 400).map((r) => `| ${r.brand} | [${String(r.name || "(이름 없음)").replace(/\|/g, "/").slice(0, 70)}](${r.url}) | ${r.comp.replace(/\n/g, " ‖ ")} | ${nameCheck(r.name, r.comp)} |`),
    "",
    "</details>",
    "",
  ] : []),
].join("\n");
// 저장하지 않는 측정 실행은 실행 번호를 붙인 파일에 — 운영 리포트(enrich-browser-report.md)를 덮지 않게.
const REPORT_FILE = !STORE && DRY_TAG ? `enrich-browser-dry-${DRY_TAG}.md` : "enrich-browser-report.md";
const kvw = KV.summary();
const kvLine = STORE
  ? `KV 쓰기 집계 — 보낸 저장 요청 ${kvw.requests} · KV put ${kvw.puts} (오버레이 ${(kvw.byKind.overlay || {}).puts || 0} · 상세 ${(kvw.byKind.details || {}).puts || 0}) · 같아서 안 보냄 ${kvw.same} · 미룸 ${kvw.deferred} · 실패 ${kvw.failed}${kvw.limitHit ? " · 한도 걸림" : ""} · 이 실행에 허용된 몫 ${KV_REMAINING}`
  : `KV 쓰기 집계 [STORE=0] — 실제로 보낸 저장 요청 ${kvw.requests} · KV put ${kvw.puts} · 저장했다면 요청 ${kvw.would}(put ${kvw.wouldPuts})`;
writeFileSync(join(ROOT, REPORT_FILE), md + `\n## KV 쓰기 (이번 실행)\n\n- ${kvLine.replace(/^KV 쓰기 집계 ?/, "")}\n`);
console.log(kvLine);
// 이력은 저장한 실행에서만 남긴다 — DRY 로 돌려 보다가 후보를 잠그면 곤란하다.
if (STORE) writeFileSync(STATE_PATH, JSON.stringify(state, null, 1) + "\n");
// 오늘(UTC) 쓰기 장부 — 저장한 실행만(kv-writes/<날짜>/enrich-browser-<실행>.json).
if (STORE && KV_ENV.dir) {
  writeLedger(KV_ENV.dir, { job: "enrich-browser", run: process.env.GITHUB_RUN_ID || "", start: KV_T0, at: new Date().toISOString(),
    requests: kvw.requests, puts: kvw.puts, deletes: 0, same: kvw.same, deferred: kvw.deferred, failed: kvw.failed });
}
console.log(`\n총 ${grandFilled}/${grandTried} 채움 · 리포트: ${REPORT_FILE}`);
