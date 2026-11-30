const $ = (id) => document.getElementById(id);
const send = (msg) => new Promise((res) => chrome.runtime.sendMessage(msg, res));

async function loadCfg() {
  const cfg = await send({ type: 'getCfg' });
  if (cfg) { $('worker').value = cfg.worker || ''; $('token').value = cfg.token || ''; }
  const st = await rackAppSettings();
  $('appUrl').value = st.appUrl || '';
}

$('saveCfg').addEventListener('click', async () => {
  await send({ type: 'setCfg', worker: $('worker').value.trim(), token: $('token').value.trim() });
  // 리서치 앱 주소는 팝업·옆 패널만 쓰므로 백그라운드를 거치지 않고 바로 저장한다.
  try { await chrome.storage.local.set({ appUrl: $('appUrl').value.trim() }); } catch (e) {}
  $('saveCfg').textContent = '저장됨 ✓';
  setTimeout(() => ($('saveCfg').textContent = '설정 저장'), 1500);
});

$('collectHere').addEventListener('click', async () => {
  const box = $('hereResult');
  box.style.display = 'block';
  box.textContent = '⏳ 이 페이지 수집 중…';
  $('collectHere').disabled = true;
  try {
    const r = await send({ type: 'collectActive' });
    box.innerHTML = r && r.ok
      ? `<span style="color:#1a7f37">✅ ${escapeHtml(r.msg)} → 미로 앱·리서치에서 확인</span>`
      : `<span style="color:#b42318">⚠ ${escapeHtml((r && r.msg) || '실패')}</span>`;
    // 방금 수집한 브랜드를 리서치 앱에서 바로 연다(#site=<사이트 키>).
    if (r && r.ok && r.site) {
      const b = document.createElement('button');
      b.className = 'seeBrand';
      b.id = 'seeBrand';
      b.textContent = '수집한 브랜드 리서치에서 보기 →';
      b.addEventListener('click', () => openApp('site=' + encodeURIComponent(r.site)));
      box.appendChild(document.createElement('br'));
      box.appendChild(b);
    }
  } catch (e) {
    box.innerHTML = `<span style="color:#b42318">⚠ ${escapeHtml(String(e && e.message || e))}</span>`;
  } finally { $('collectHere').disabled = false; }
});

// ── 상품 리서치 열기 ────────────────────────────────────────────
// 화면은 GitHub Pages 의 app.html 이다(research.js 참고). 새 탭 또는 브라우저 옆 패널.
async function openApp(hash) {
  const url = rackAppUrl(await rackAppSettings(), hash);
  chrome.tabs.create({ url });
}
$('openApp').addEventListener('click', () => openApp(''));

// 옆 패널 API(chrome.sidePanel)는 크롬 116·엣지 최신판부터 있다. 없으면 버튼을
// 숨기고 새 탭 버튼만 남긴다. open() 은 '사용자가 누른 그 순간'에만 허락되므로
// 창 번호를 미리 받아 두고, 누를 때는 기다리지 않고 바로 부른다.
const canSidePanel = !!(chrome.sidePanel && typeof chrome.sidePanel.open === 'function');
let myWindowId = null;
if (!canSidePanel) {
  $('openPanel').hidden = true;
} else {
  try { chrome.windows.getCurrent((w) => { myWindowId = w && w.id; }); } catch (e) {}
  $('openPanel').addEventListener('click', () => {
    let p;
    try {
      p = myWindowId != null
        ? chrome.sidePanel.open({ windowId: myWindowId })
        : Promise.reject(new Error('창 정보를 아직 못 받았습니다'));
    } catch (e) { p = Promise.reject(e); }
    Promise.resolve(p).then(() => window.close()).catch((e) => {
      // 옆 패널을 못 열면 새 탭으로 연다 — 버튼을 눌렀는데 아무 일도 없으면 고장으로 보인다.
      console.warn('옆 패널 열기 실패:', e && e.message);
      openApp('');
    });
  });
}

$('start').addEventListener('click', async () => {
  // 한 줄에 하나: 상품 목록 URL, 또는 브랜드 이름(예: WHBM · H&M — 그 브랜드만 밤 예약과 똑같이 돈다).
  const lines = $('urls').value.split('\n').map((s) => s.trim()).filter(Boolean);
  const urls = lines.filter((s) => /^https?:\/\//i.test(s));
  const brands = lines.filter((s) => !/^https?:\/\//i.test(s));
  if (!urls.length && !brands.length) { alert('상품 목록 페이지 URL 또는 브랜드 이름을 한 줄에 하나씩 넣으세요.'); return; }
  if (urls.length && brands.length) { alert('URL 과 브랜드 이름은 따로 돌려 주세요(한 번에 한 종류).'); return; }
  $('prog').style.display = 'block';
  const r = await send({ type: 'start', urls, brands });
  if (brands.length && r) {
    if (!r.ok) alert(r.msg || '시작 실패');
    else if (r.missing && r.missing.length) alert('시작: ' + r.brands.join(', ') + '\n확장 담당에서 못 찾은 이름: ' + r.missing.join(', '));
  }
  poll();
});

$('stop').addEventListener('click', () => send({ type: 'stop' }));

// 남은 시간: 지금까지 걸린 평균 시간 × 남은 개수. (초반엔 표본이 적어 부정확할 수 있음)
function fmtDur(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s}초`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}분`;
  return `${Math.floor(m / 60)}시간 ${m % 60}분`;
}

function renderRunProgress(st) {
  const box = $('runProg');
  if (!st.total) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  const pct = Math.round((st.done / st.total) * 100);
  $('runPct').textContent = pct + '%';
  $('runCount').textContent = `${st.done} / ${st.total}`;
  $('runBar').style.width = pct + '%';
  if (st.running) {
    const elapsed = st.startedAt ? Date.now() - st.startedAt : 0;
    if (st.done > 0 && elapsed > 0) {
      const remain = (elapsed / st.done) * (st.total - st.done);
      $('runEta').textContent = `약 ${fmtDur(remain)} 남음 · 경과 ${fmtDur(elapsed)}`;
    } else {
      $('runEta').textContent = `첫 페이지 수집 중… (남은 시간 계산 중)`;
    }
    $('runNow2').textContent = st.current ? `현재: ${st.current}` : '';
  } else {
    $('runEta').textContent = `완료 · 소요 ${st.startedAt ? fmtDur(Date.now() - st.startedAt) : '-'}`;
    $('runNow2').textContent = '';
  }
}

function render(st) {
  const running = st.running;
  $('start').disabled = running;
  $('stop').disabled = !running;
  $('runNow').disabled = running;
  $('runStop').disabled = !running;
  renderRunProgress(st);
  if (st.total) {
    $('progText').textContent = running
      ? `수집 중… ${st.done}/${st.total}` + (st.current ? ` · ${shorten(st.current)}` : '')
      : `완료 · ${st.done}/${st.total}`;
    $('progBar').style.width = Math.round((st.done / st.total) * 100) + '%';
  }
  // 로그가 있으면 팝업을 열자마자 보이게 한다(예전엔 접힌 칸 안에 숨어 있었다).
  if (st.log && st.log.length) {
    $('prog').style.display = 'block';
    if (!render.opened) { render.opened = true; const d = $('prog').closest('details'); if (d) d.open = true; }
    if (!running && !st.total && st.saved) $('progText').textContent = '지난 실행 로그 · ' + new Date(st.saved).toLocaleString();
  }
  $('log').innerHTML = (st.log || []).map((e) =>
    `<div class="${e.ok ? 'ok' : 'no'}">${e.ok ? '✅' : '⚠'} ${escapeHtml(hostOf(e.url))} — ${escapeHtml(e.msg)}</div>`
  ).join('');
}

function poll() {
  send({ type: 'state' }).then((st) => {
    if (!st) return;
    render(st);
    if (st.running) setTimeout(poll, 700);
    else if (st.total) send({ type: 'getSched' }).then(renderSched);   // 끝나면 "지난 실행" 갱신
  });
}

// ── 매일 자동 수집 ──────────────────────────────────────────────
const pad2 = (n) => String(n).padStart(2, '0');
function fmtWhen(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
function renderSched(s) {
  if (!s) return;
  $('schedOn').checked = !!s.schedOn;
  $('schedTime').value = `${pad2(s.schedHour)}:${pad2(s.schedMin || 0)}`;
  $('schedVisible').checked = s.visible !== false;
  $('idleOnly').checked = s.idleOnly !== false;
  $('maxPages').value = String(s.maxPages || 20);
  const parts = [];
  if (s.schedOn && s.nextRun) parts.push(`다음 실행 ${fmtWhen(s.nextRun)}`);
  else if (!s.schedOn) parts.push('자동 수집 꺼짐');
  if (s.lastRun) {
    const r = s.lastRun;
    // 소요 시간과 완주 여부를 함께 보여 준다 — "한 바퀴가 밤 사이에 끝나나"를
    // 추측하지 않고 지난밤 기록으로 판단할 수 있어야 한다.
    const took = r.tookMs
      ? (r.tookMs >= 3600000 ? `${Math.floor(r.tookMs / 3600000)}시간 ${Math.round(r.tookMs % 3600000 / 60000)}분` : `${Math.round(r.tookMs / 60000)}분`)
      : '';
    parts.push(r.error
      ? `지난 실행 ${fmtWhen(r.when)} — 오류: ${r.error}`
      : `지난 실행 ${fmtWhen(r.when)} — 브랜드 성공 ${r.ok}/${r.total}` +
        (r.urls ? ` (카테고리 ${r.urls}개)` : '') +
        (took ? ` · ${took} 걸림` : '') +
        (r.stopped ? ` · ⚠ ${r.deadline || '마감'} 에 ${r.stopped}개 남기고 멈춤 — 예약을 더 이르게` : r.full ? ' · 한 바퀴 완료' : ''));
  }
  $('schedInfo').textContent = parts.join(' · ');
}
async function saveSched() {
  const [h, m] = String($('schedTime').value || '23:00').split(':');
  const r = await send({
    type: 'setSched',
    schedOn: $('schedOn').checked,
    schedHour: Number(h),
    schedMin: Number(m),
    visible: $('schedVisible').checked,
    idleOnly: $('idleOnly').checked,
    maxPages: Number($('maxPages').value),
  });
  const s = await send({ type: 'getSched' });
  renderSched(s);
  return r;
}
// ── 설치된 버전 · 최신 버전 확인 ──────────────────────────────────
// 확장은 스토어가 아니라 '압축해제된 확장 프로그램'으로 깔려 있어서 자동 갱신이
// 안 된다. 그래서 낡은 채로 몇 주씩 도는 일이 실제로 생긴다 — 고쳐 둔 문제가
// 그 PC 에서만 계속 재현된다. 저장소의 manifest 를 읽어 새 버전이 있으면 알린다.
// (수집이 도는 중에는 네트워크를 건드리지 않는다 — 팝업을 열 때만 한 번)
const LATEST_MANIFEST =
  'https://raw.githubusercontent.com/choosingceo-taek/miro-image-link-exporter/main/chrome-extension/manifest.json';

// "1.7.10" 이 "1.7.9" 보다 높다 — 문자열 비교로는 반대로 나온다.
function verCmp(a, b) {
  const pa = String(a).split('.').map(Number), pb = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x > y ? 1 : -1;
  }
  return 0;
}

(async () => {
  let mine = '';
  try { mine = chrome.runtime.getManifest().version; } catch (e) { return; }
  const el = $('verInfo');
  el.textContent = `버전 ${mine}`;
  // 업데이트 도우미가 새 파일을 이미 받아 두었으면 지금 새 버전으로 바꾼다(수집 중이면 끝난 뒤).
  try {
    const r = await send({ type: 'selfUpdateCheck' });
    if (r && r.reloading) { el.textContent = '새 버전으로 바꾸는 중… 팝업을 다시 열어 주세요'; return; }
  } catch (e) {}
  // 업데이트 도우미가 받아 둔 새 버전으로 스스로 다시 불러온 적이 있으면 함께 보여 준다.
  let auto = '';
  try {
    const { selfUpdated: u } = await chrome.storage.local.get('selfUpdated');
    if (u && u.to === mine) auto = ` · 자동 업데이트됨(${u.from}→${u.to}, ${new Date(u.at).toLocaleString()})`;
  } catch (e) {}
  if (auto) el.textContent += auto;
  let latest = '';
  try {
    const r = await fetch(LATEST_MANIFEST, { cache: 'no-store' });
    if (r.ok) latest = String((await r.json()).version || '');
  } catch (e) { return; }   // 인터넷이 없거나 막혔으면 조용히 넘어간다
  if (!latest || verCmp(latest, mine) <= 0) {
    el.textContent = `버전 ${mine} · 최신` + auto;
    return;
  }
  el.innerHTML =
    `<b style="color:#b42318">새 버전 ${latest} 있음</b> (설치본 ${mine})<br>` +
    `<b>지금 바꾸기:</b> 바탕화면의 <b>RACK update</b> 바로가기(처음엔 확장 폴더의 <b>updater\\update-now.bat</b>)를 ` +
    `두 번 누르면 1분 안에 바뀝니다(수집 중이면 끝난 뒤).<br>` +
    `자동 업데이트(updater 폴더의 install-auto-update.bat)를 켜 두었다면 1시간 안에 저절로도 바뀝니다.`;
  el.style.color = '#111';
})();

['schedOn', 'schedTime', 'schedVisible', 'idleOnly', 'maxPages'].forEach((id) => $(id).addEventListener('change', saveSched));
$('runNow').addEventListener('click', async () => {
  $('runNow').disabled = true;
  $('schedInfo').textContent = '대상 목록을 불러오는 중…';
  const r = await send({ type: 'runNow' });
  if (r && r.ok) {
    $('prog').style.display = 'block';
    $('runProg').style.display = 'block';
    $('schedInfo').textContent = `${r.brands || 0}개 브랜드 · ${r.total}개 카테고리 수집 시작`;
    poll();
  } else {
    $('schedInfo').textContent = '⚠ ' + ((r && r.msg) || '실행 실패');
    $('runNow').disabled = false;
  }
});

$('runStop').addEventListener('click', () => {
  send({ type: 'stop' });
  $('schedInfo').textContent = '중지 요청됨 — 현재 페이지까지 마치고 멈춥니다.';
});

function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } }
function shorten(u) { const h = hostOf(u); return h.length > 22 ? h.slice(0, 22) + '…' : h; }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

loadCfg();
send({ type: 'getSched' }).then(renderSched);
poll();   // 팝업 다시 열어도 진행상황 이어서 표시
