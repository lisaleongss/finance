import * as L from './logic.js?v=3';
import { createStore, isConfigured } from './store.js?v=3';

// ---------- icons ----------
const P = {
  bank: 'M3 10h18M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18M12 3l9 5H3z',
  coins: 'M12 3c3.9 0 7 1.3 7 3s-3.1 3-7 3-7-1.3-7-3 3.1-3 7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  card: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M7 15h3',
  wallet: 'M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10h18M16 15h2',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  house: 'M3 21h18M5 21V9l7-5 7 5v12M10 21v-5h4v5',
  users: 'M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  umbrella: 'M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2 2 0 0 1-4 0',
  train: 'M8 3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM5 11h14M9 21l1.5-4M15 21l-1.5-4',
  cart: 'M3 4h2l2.4 11h10.2L20 7H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  plane: 'M21 3 3 10l7 3 3 7z',
  car: 'M5 16v-5l2-5h10l2 5v5M3 16h18M7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  gift: 'M4 12h16v9H4zM3 8h18v4H3zM12 8v13M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6',
  coffee: 'M5 8h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM17 9h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  music: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', chevL: 'M15 18l-6-6 6-6', chevR: 'M9 18l6-6-6-6',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4',
  potsnav: 'M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 10h18M16 15h2',
  chart: 'M4 20V11M10 20V5M16 20v-6M21 20H3',
  sliders: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
  check: 'M5 12l5 5L20 7', download: 'M12 3v12M7 10l5 5 5-5M4 21h16', pencil: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  percent: 'M19 5 5 19M7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM16.5 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  arrow: 'M5 12h14M13 6l6 6-6 6', refresh: 'M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4'
};
const PICK = ['bank', 'coins', 'card', 'wallet', 'globe', 'trend', 'shield', 'sun', 'house', 'users', 'heart', 'spark', 'home', 'umbrella', 'train', 'cart', 'plane', 'car', 'gift', 'phone', 'book', 'coffee', 'bolt', 'music'];
const ico = (n, s = 20, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.coins}"/></svg>`;
const ACCENTS = [['Mint', '#5EE6A8'], ['Violet', '#A08BFF'], ['Coral', '#FF8A6B'], ['Sky', '#5DB8FF'], ['Amber', '#FFC857'], ['Pink', '#FF7EB6']];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s) => document.querySelector(s);
const setText = (sel, t) => { const el = $(sel); if (el) el.textContent = t; };
const today = () => new Date();

// ---------- app state ----------
let S;            // undefined = loading, null = signed in but no data yet, object = data
let user = null;
let store = null;
const ui = { period: 'month', inviteCode: '', hhError: '', mtab: 'pots', item: null, itemBack: 'manage', bankBack: 'manage', route: 'overview', monthKey: null, modal: null, planKey: null, draft: null, closeKey: null, closeDraft: null, bankId: null, authMode: 'in', authError: '', toastMsg: '', booted: false };

function normalize(s) {
  const e = L.emptyState();
  s.settings = { ...e.settings, ...(s.settings || {}) };
  for (const k of ['banks', 'commitments', 'pots', 'moves']) s[k] = s[k] || [];
  s.savings = { ...e.savings, ...(s.savings || {}) };
  s.months = s.months || {}; s.fx = s.fx || {}; s.householdId = s.householdId || null;
  // v3: every pot/commitment has a default monthly amount, an optional recurring charge and a wealth switch
  const lastKey = Object.keys(s.months).sort().pop(); const last = lastKey ? s.months[lastKey].amounts || {} : {};
  for (const it of [...s.commitments, ...s.pots]) {
    if (it.include === undefined) it.include = true;
    if (it.deduct === undefined) it.deduct = null;
    if (it.monthly === undefined) it.monthly = last[it.id] ?? null;
  }
  if (s.savings.include === undefined) s.savings.include = true;
  for (const b of s.banks) if (b.include === undefined) b.include = !b.separate;
  return s;
}
// ---------- household (shared accounts with a partner) ----------
const hh = { id: null, off: null, data: null, shared: { accounts: [], entries: [] }, members: {}, err: '', lastPub: '', pubTimer: null };
const sharedAccounts = () => hh.shared?.accounts || [];
const shAcc = (id) => sharedAccounts().find((a) => a.id === id);
const myName = () => S?.settings?.displayName || (user?.email ? user.email.split('@')[0] : 'Me');
const memberName = (uid) => hh.data?.names?.[uid] || 'Partner';
const myUid = () => store?.household?.uid?.();
function connectHousehold() {
  if (!store) return;
  const want = S?.householdId || null;
  if (want === hh.id) return;
  if (hh.off) { hh.off(); hh.off = null; }
  Object.assign(hh, { loaded: false, id: want, data: null, shared: { accounts: [], entries: [] }, members: {}, err: '', lastPub: '' });
  if (!want || !store) return;
  hh.off = store.household.subscribe(want, {
    onHousehold: (d) => { hh.data = d; publishContrib(); render(); syncSharedBanks(); },
    onShared: (d) => { hh.shared = { accounts: d.accounts || [], entries: d.entries || [] }; hh.loaded = true; render(); syncSharedBanks(); },
    onMembers: (m) => { hh.members = m; render(); },
    onGone: () => { if (S?.householdId === want) { S.householdId = null; store.save(S); } connectHousehold(); render(); },
    onError: (e) => { hh.err = e?.message || 'Could not reach the shared accounts.'; render(); }
  });
}
// Banks ticked "Shared with partner" become shared accounts for the household (matched by name, else created).
function syncSharedBanks() {
  if (!S?.householdId || !hh.data || !hh.loaded) return;
  hh.pending ||= new Set(); for (const a of sharedAccounts()) hh.pending.delete(a.id);
  const todo = S.banks.filter((b) => b.shared && !b.archived && !(b.sharedAccountId && (shAcc(b.sharedAccountId) || hh.pending.has(b.sharedAccountId))));
  if (!todo.length) return;
  const links = {}; const fresh = [];
  for (const b of todo) {
    const match = sharedAccounts().find((a) => a.name.trim().toLowerCase() === b.name.trim().toLowerCase()) || fresh.find((a) => a.name.trim().toLowerCase() === b.name.trim().toLowerCase());
    if (match) { links[b.id] = match.id; continue; }
    const spend = S.commitments.some((c) => c.bankId === b.id && c.track) || S.pots.some((p) => p.bankId === b.id && p.kind === 'spend');
    const a = { id: L.uid(), name: b.name, icon: b.icon || 'users', type: spend ? 'spend' : 'save', opening: 0 }; fresh.push(a); hh.pending.add(a.id); links[b.id] = a.id;
  }
  if (fresh.length) saveShared((x) => { for (const a of fresh) if (!x.accounts.some((y) => y.id === a.id)) x.accounts.push(a); });
  mutate((s) => { for (const b of s.banks) if (links[b.id]) b.sharedAccountId = links[b.id]; });
}
function publishContrib() {
  if (!S?.householdId || !store || !hh.data) return;
  const c = L.computeContrib(S); const j = JSON.stringify(c);
  if (j === hh.lastPub) return; hh.lastPub = j;
  clearTimeout(hh.pubTimer); hh.pubTimer = setTimeout(() => store.household.saveContrib(S.householdId, c).catch((e) => { hh.lastPub = ''; hh.err = e?.message || ''; }), 500);
}
function saveShared(fn) {
  const d = { accounts: sharedAccounts().map((a) => ({ ...a })), entries: hh.shared.entries.map((x) => ({ ...x })) }; fn(d);
  hh.shared = d; render(); // show it straight away; the live listener brings in the saved version
  return store.household.updateShared(S.householdId, fn).catch((e) => toast((e?.code || '').includes('unavailable') ? 'You seem to be offline. Shared changes need a connection.' : (e?.message || 'Could not save shared accounts')));
}
function mutate(fn) { fn(S); if (store) store.save(S); publishContrib(); render(); }
function toast(msg) { ui.toastMsg = msg; render(); clearTimeout(toast.t); toast.t = setTimeout(() => { ui.toastMsg = ''; render(); }, 2600); }
const bankOf = (id) => S.banks.find((b) => b.id === id);
const bankName = (id) => bankOf(id)?.name || 'No bank';
const potName = (id) => id === 'savings' ? 'Savings' : String(id).startsWith('sh:') ? (shAcc(id.slice(3))?.name || 'Shared account') : (S.pots.find((p) => p.id === id)?.name || 'Unknown');
const activeBanks = () => S.banks.filter((b) => !b.archived);
const ord = (n) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
const balances = () => L.potBalances(S, today());
const itemOf = (kind, id) => kind === 'savings' ? S.savings : (kind === 'pot' ? S.pots : S.commitments).find((x) => x.id === id);
function itemSub(it, kind) {
  const bits = [esc(bankName(it.bankId))];
  if (it.monthly) bits.push(`+${L.fmt(it.monthly)}/mo`);
  if (it.deduct?.amount) bits.push(`−${L.fmt(it.deduct.amount, 'EUR', it.deduct.amount % 1 ? 2 : 0)} on the ${ord(it.deduct.day)}`);
  if (kind === 'pot' && it.kind === 'spend') bits.push('<i>spending</i>');
  if (kind === 'commitment' && it.track) bits.push('<i>track leftover</i>');
  return bits.join(' · ') + (it.include === false ? '<span class="tag">Not in wealth</span>' : '');
}

function applyAccent() {
  const a = S?.settings?.accent || localStorage.getItem('finapp-accent') || L.DEFAULT_ACCENT;
  const h = a.replace('#', ''); const n = parseInt(h, 16); const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  const r = document.documentElement.style;
  r.setProperty('--accent', a); r.setProperty('--accent-soft', `rgba(${rgb},.14)`); r.setProperty('--accent-mid', `rgba(${rgb},.45)`); r.setProperty('--accent-line', `rgba(${rgb},.35)`);
  try { localStorage.setItem('finapp-accent', a); } catch (e) {}
}

// ---------- views ----------
function authView() {
  const up = ui.authMode === 'up';
  return `<main class="screen auth noNav">
  <div class="row"><div class="ic big solid">${ico('coins', 26, 1.9)}</div><div><h1>Finance</h1><div class="sub">${up ? 'Create your private account' : 'Sign in to your plan'}</div></div></div>
  <form data-form="auth" class="card pad" style="display:flex;flex-direction:column;gap:14px" novalidate>
    <label class="field">Email<span class="input"><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" required></span></label>
    <label class="field">Password${up ? ' (at least 6 characters)' : ''}<span class="input"><input name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" required></span></label>
    ${ui.authError ? `<div class="err" role="alert">${esc(ui.authError)}</div>` : ''}
    <button class="btn primary" type="submit">${up ? 'Create account' : 'Sign in'}</button>
    <div class="row" style="justify-content:space-between">
      <button type="button" class="btn link" data-act="authMode">${up ? 'I already have an account' : 'Create an account'}</button>
      ${up ? '' : '<button type="button" class="btn link" data-act="reset">Forgot password?</button>'}
    </div>
  </form></main>`;
}

function onboardView() {
  const local = store?.mode === 'local';
  return `<main class="screen noNav">
  <div><div class="eyebrow">Welcome</div><h1>Set up your plan</h1><p class="muted" style="font-size:14px;line-height:1.5;margin:6px 0 0">Start with your usual structure (rent + groceries, insurance, Deutschlandticket, Mum, and pots for fun, investments, emergency fund, holiday and a future house). You can rename, add or remove anything afterwards.</p></div>
  <button class="btn primary" data-act="seed" data-kind="usual">Start with my usual structure</button>
  <button class="btn ghost" data-act="seed" data-kind="empty">Start empty</button>
  ${local ? '<button class="btn ghost" data-act="seed" data-kind="demo">Try with sample data</button>' : ''}
  </main>`;
}

const navBar = () => `<nav class="nav" aria-label="Main"><div>${[['overview', 'Overview', 'chart'], ['month', 'Month', 'calendar'], ['pots', 'Pots', 'potsnav'], ['manage', 'Manage', 'pencil'], ['settings', 'Settings', 'sliders']].map(([r, t, i]) => `<button data-act="go" data-r="${r}" ${ui.route === r ? 'aria-current="page"' : ''}>${ico(i, 22, 1.9)}${t}</button>`).join('')}</div></nav>`;

function itemRow(icon, name, sub, amount, accent, extra = '') {
  return `<div class="li"><div class="ic ${accent ? 'acc' : ''}">${ico(icon, 19)}</div><div class="grow"><div class="t">${esc(name)}</div><div class="s">${sub}</div></div><div class="num t">${amount}</div>${extra}</div>`;
}
const bankSub = (id, extra = '') => { const b = bankOf(id); return esc(b?.name || 'No bank') + (b?.shared ? '<span class="tag">Shared</span>' : '') + extra; };

function monthView() {
  const t = today(); const act = L.activeMonth(t, S.settings.salaryDay);
  const key = ui.monthKey || act; const m = S.months[key];
  const head = `<div class="between" style="align-items:flex-end"><div><div class="eyebrow">Monthly plan</div><h1 style="margin-top:4px">${L.monthLabel(key)}</h1>${m ? `<div class="sub">Funded by salary of ${S.settings.salaryDay} ${L.monthLabel(L.addMonths(key, -1), true)}</div>` : ''}</div>
    <div class="row" style="gap:8px"><button class="iconbtn" aria-label="Previous month" data-act="monthShift" data-n="-1">${ico('chevL')}</button><button class="iconbtn" aria-label="Next month" data-act="monthShift" data-n="1">${ico('chevR')}</button></div></div>`;
  const pk = L.paydayKeys(S, t); const np = L.nextPayday(t, S.settings.salaryDay);
  const pay = `<div class="banner"><div class="ic solid">${ico('calendar')}</div><div class="grow" style="min-width:0"><div style="font-size:15px;font-weight:700">Next payday · ${np.getDate()} ${L.monthLabel(L.monthKeyOf(np), true)}</div><div style="font-size:13px;color:var(--soft);margin-top:2px">${pk.closeKey ? `Close ${L.monthLabel(pk.closeKey)}, then plan ${L.monthLabel(pk.planKey)}` : `Plan ${L.monthLabel(pk.planKey)}`}</div></div><button class="btn primary small" data-act="startPayday">Start</button></div>`;
  if (!m) return `<main class="screen">${head}${pay}<div class="card pad" style="display:flex;flex-direction:column;gap:12px"><h2>No plan for ${L.monthLabel(key)} yet</h2><div class="muted" style="font-size:14px">Plan it from your salary: commitments first, then your pots.</div><button class="btn primary" data-act="openPlan" data-key="${key}">Plan ${L.monthLabel(key)}</button></div></main>${navBar()}`;
  const c = L.computeMonth(S, key); const sal = c.salary || 1;
  const w = (v) => Math.max(0, Math.min(100, v / sal * 100));
  const potsOnly = S.pots.map((p) => itemRow(p.icon, p.name, bankSub(p.bankId, p.kind === 'spend' ? ' · <i>spending budget</i>' : ''), L.fmt(m.amounts[p.id] || 0), true)).join('');
  return `<main class="screen">${head}${m.closed ? '' : pay}
  <div class="card pad"><div class="eyebrow">Salary</div><div class="num" style="font-size:36px;font-weight:800;letter-spacing:-1px;margin-top:2px">${L.fmt(c.salary, 'EUR', 2)}</div>
    <div class="stack" style="margin-top:16px"><div style="width:${w(c.commitTotal)}%;background:#4A4F5A"></div><div style="width:${w(c.potTotal)}%;background:var(--accent-mid)"></div><div style="flex:1;background:var(--accent)"></div></div>
    <div class="legend" style="margin-top:14px"><div><div class="l"><span class="dot" style="background:#4A4F5A"></span>Commitments</div><div class="v num">${L.fmt(c.commitTotal)}</div></div><div><div class="l"><span class="dot" style="background:var(--accent-mid)"></span>Pots</div><div class="v num">${L.fmt(c.potTotal)}</div></div><div><div class="l"><span class="dot" style="background:var(--accent)"></span>Savings</div><div class="v num ${c.over ? 'neg' : ''}">${L.fmt(c.savings)}</div></div></div>
    ${c.over ? '<div class="warn" style="margin-top:10px">Your pots add up to more than what is left. Lower one of them.</div>' : ''}</div>
  <div><div class="between" style="margin-bottom:10px"><h2>Commitments</h2><span class="num muted" style="font-size:14px;font-weight:600">${L.fmt(c.commitTotal)}</span></div><div class="card list">${S.commitments.map((x) => itemRow(x.icon, x.name, bankSub(x.bankId), L.fmt(m.amounts[x.id] || 0), false)).join('') || '<div class="li muted">No commitments yet</div>'}</div></div>
  <div><div class="between" style="margin-bottom:10px"><h2>Pots</h2><span class="num muted" style="font-size:14px;font-weight:600">${L.fmt(c.potTotal)}</span></div><div class="card list">${potsOnly || '<div class="li muted">No pots yet</div>'}</div></div>
  <div class="li card" style="border-color:var(--accent-line);padding:16px 14px"><div class="ic solid">${ico('coins')}</div><div class="grow"><div class="t" style="font-weight:700">Savings</div><div class="s tilt">Whatever is left · ${esc(bankName(S.savings.bankId))}</div></div><div class="num ${c.over ? 'neg' : 'pos'}" style="font-size:17px;font-weight:800">${L.fmt(c.savings)}</div></div>
  ${m.closed ? `<div class="card pad row between"><div class="muted" style="font-size:13px">Closed on ${esc(m.closed.at)}</div><button class="btn link" data-act="reopen" data-key="${key}">Reopen</button></div><button class="btn ghost" data-act="openPlan" data-key="${key}">Edit this month's plan</button>` : `<button class="btn ghost" data-act="openPlan" data-key="${key}">${ico('pencil', 18)}Edit this month's plan</button>`}
  </main>${navBar()}`;
}

function planRow(item, isPot) {
  const v = ui.draft.amounts[item.id] ?? 0;
  return `<div class="li" style="padding:10px 12px 10px 14px"><div class="ic ${isPot ? 'acc' : ''}" style="width:34px;height:34px">${ico(item.icon, 17)}</div>
  <div class="grow"><div class="t" style="font-size:14.5px">${esc(item.name)}</div><div class="s" style="font-size:12px">${esc(bankName(item.bankId))}</div></div>
  <label class="input right hl" style="width:108px;height:44px;border-color:#2A2D35"><span aria-hidden="true">€</span><input class="num" inputmode="decimal" data-live="plan-amt" data-id="${item.id}" value="${v || ''}" placeholder="0" aria-label="${esc(item.name)} amount"></label>
  <button class="iconbtn" style="width:36px;height:36px;border-radius:10px" aria-label="Edit ${esc(item.name)}" data-act="openItem" data-kind="${isPot ? 'pot' : 'commitment'}" data-id="${item.id}" data-back="plan">${ico('pencil', 15)}</button></div>`;
}
function planView() {
  const key = ui.planKey; const d = ui.draft; const c = L.computeMonth(S, key, d.amounts, d.salary);
  const fromClose = ui.closeKey && S.months[ui.closeKey]?.closed;
  return `<main class="screen noNav">
  <div class="row between" style="align-items:center"><button class="iconbtn" aria-label="Back" data-act="${fromClose ? 'go' : 'go'}" data-r="month">${ico('chevL')}</button><div style="font-size:15px;font-weight:700">${fromClose ? 'Payday · 2 of 2' : 'Plan month'}</div><div style="width:44px"></div></div>
  <div><h1>Plan ${L.monthLabel(key)}</h1><div class="sub">${S.months[key] ? 'Your saved plan. Change anything.' : 'Filled in from your monthly amounts. Change what is different this month.'}</div></div>
  <label class="card pad" style="display:block;border-color:var(--accent-line)"><span class="eyebrow" style="font-weight:600">Salary received · ${S.settings.salaryDay} ${L.monthLabel(L.addMonths(key, -1), true)}</span>
    <span class="row" style="gap:2px;margin-top:4px;font-size:34px;font-weight:800;letter-spacing:-1px">€<input class="num" data-live="plan-salary" inputmode="decimal" value="${d.salary || ''}" placeholder="0" aria-label="Salary" style="width:100%;background:transparent;border:0;font-size:34px;font-weight:800;letter-spacing:-1px;padding:0"></span></label>
  <div><div class="between" style="margin-bottom:10px"><h2>Commitments</h2><span class="num muted" id="p-commit" style="font-size:14px;font-weight:600">${L.fmt(c.commitTotal)}</span></div>
    <div class="card list">${S.commitments.map((x) => planRow(x, false)).join('')}<button class="li muted" style="justify-content:center;border-top:1px dashed #33373F;min-height:46px;font-weight:600;font-size:13.5px" data-act="openItem" data-kind="commitment" data-id="new" data-back="plan">${ico('plus', 15, 2.2)}Add commitment</button></div></div>
  <div class="row between card pad" style="background:#1A1C22;padding:14px 16px"><span style="font-size:14px;font-weight:600;color:var(--soft)">Left after commitments</span><span class="num" id="p-after" style="font-size:17px;font-weight:800">${L.fmt(c.afterCommit)}</span></div>
  <div><div class="between" style="margin-bottom:10px"><h2>Pots</h2><span class="num muted" id="p-pots" style="font-size:14px;font-weight:600">${L.fmt(c.potTotal)}</span></div>
    <div class="card list">${S.pots.map((x) => planRow(x, true)).join('')}<button class="li muted" style="justify-content:center;border-top:1px dashed #33373F;min-height:46px;font-weight:600;font-size:13.5px" data-act="openItem" data-kind="pot" data-id="new" data-back="plan">${ico('plus', 15, 2.2)}Add pot</button></div></div>
  <div class="card pad" style="background:var(--accent-soft);border-color:var(--accent-line)"><div class="row between" style="align-items:center"><div><div style="font-size:13px;font-weight:600;color:var(--soft)">Goes to savings</div><div class="sub tilt" style="margin-top:2px">${esc(bankName(S.savings.bankId))}</div></div><div class="num ${c.over ? 'neg' : 'pos'}" id="p-sav" style="font-size:30px;font-weight:800;letter-spacing:-.5px">${L.fmt(c.savings)}</div></div>
    <div class="warn ${c.over ? '' : 'hide'}" id="p-warn" style="margin-top:10px">Your pots add up to more than what is left. Lower one of them.</div></div>
  <button class="btn primary" data-act="planConfirm">${ico('check', 18, 2.4)}Confirm ${L.monthLabel(key)} plan</button></main>`;
}
function planLive() {
  const c = L.computeMonth(S, ui.planKey, ui.draft.amounts, ui.draft.salary);
  setText('#p-commit', L.fmt(c.commitTotal)); setText('#p-after', L.fmt(c.afterCommit)); setText('#p-pots', L.fmt(c.potTotal)); setText('#p-sav', L.fmt(c.savings));
  $('#p-sav')?.classList.toggle('neg', c.over); $('#p-sav')?.classList.toggle('pos', !c.over); $('#p-warn')?.classList.toggle('hide', !c.over);
}

const trackables = () => [...S.commitments.filter((c) => c.track).map((c) => ({ ...c, planned: 'c' })), ...S.pots.filter((p) => p.kind === 'spend').map((p) => ({ ...p, planned: 'p' }))];
function destOptions() { return [['savings', 'Savings'], ...S.pots.filter((p) => p.kind !== 'spend').map((p) => [p.id, p.name]), ...sharedAccounts().map((a) => ['sh:' + a.id, a.name + ' (shared)']), ['keep', 'Keep in budget']]; }
function closeMoves() {
  const d = ui.closeDraft; const tot = {};
  for (const [id, e] of Object.entries(d.left)) { const v = L.parseNum(e.left); if (e.dest && e.dest !== 'keep' && v) tot[e.dest] = (tot[e.dest] || 0) + v; }
  for (const x of d.extras) tot[x.dest] = (tot[x.dest] || 0) + x.amount;
  return Object.entries(tot).filter(([, v]) => v).map(([k, v]) => `<div class="between" style="padding:5px 0;font-size:14.5px"><span>${v < 0 ? 'From' : 'To'} ${esc(potName(k))}</span><span class="num ${v < 0 ? 'neg' : ''}" style="font-weight:700">${L.fmtSigned(v)}</span></div>`).join('') || '<div class="muted" style="font-size:14px">Nothing moves yet.</div>';
}
function closeView() {
  const key = ui.closeKey; const m = S.months[key]; const d = ui.closeDraft;
  const rows = trackables().map((it) => {
    const planned = m.amounts[it.id] || 0; const e = d.left[it.id] || { left: '', dest: 'savings' }; const spent = planned - L.parseNum(e.left);
    return `<div class="card pad" style="display:flex;flex-direction:column;gap:14px"><div class="row"><div class="ic acc">${ico(it.icon, 19)}</div><div class="grow"><div class="t" style="font-weight:700">${esc(it.name)}</div><div class="s muted" style="font-size:12.5px">${esc(bankName(it.bankId))}</div></div><div style="text-align:right"><div class="muted" style="font-size:11.5px">Planned</div><div class="num t">${L.fmt(planned)}</div></div></div>
    <div class="grid2"><label class="field">Left over<span class="input hl" style="font-size:17px">€<input class="num" inputmode="decimal" data-live="close-left" data-id="${it.id}" value="${esc(e.left)}" placeholder="0" aria-label="${esc(it.name)} left over" style="font-size:17px"></span></label>
    <div class="field">Spent<div class="input num" id="spent-${it.id}" style="background:#1A1C22;border-color:#1A1C22;font-size:17px;color:var(--soft)">${L.fmt(spent)}</div></div></div>
    <div><div class="field" style="margin-bottom:8px">Move leftover to</div><div class="chips">${destOptions().map(([v, n]) => `<button class="chip" aria-pressed="${e.dest === v}" data-act="closeDest" data-id="${it.id}" data-dest="${v}">${esc(n)}</button>`).join('')}</div></div></div>`;
  }).join('');
  const extras = d.extras.map((x) => `<div class="li"><div class="ic" style="width:32px;height:32px;border-radius:8px;${x.amount < 0 ? 'background:#2A1E1E;color:var(--bad)' : ''}">${ico(x.amount < 0 ? 'minus' : 'plus', 16, 2.2)}</div><div class="grow"><div class="t" style="font-size:14.5px">${esc(x.label)}</div><div class="s">${x.amount < 0 ? 'from' : '→'} ${esc(potName(x.dest))}</div></div><div class="num ${x.amount < 0 ? 'neg' : 'pos'}" style="font-weight:700">${L.fmtSigned(x.amount)}</div><button class="iconbtn" style="width:36px;height:36px;border-radius:10px" aria-label="Remove ${esc(x.label)}" data-act="removeExtra" data-id="${x.id}">${ico('minus', 15, 2.2)}</button></div>`).join('');
  return `<main class="screen noNav">
  <div class="row between" style="align-items:center"><button class="iconbtn" aria-label="Back" data-act="go" data-r="month">${ico('chevL')}</button><div style="font-size:15px;font-weight:700">Payday · 1 of 2</div><div style="width:44px"></div></div>
  <div><h1>Close ${L.monthLabel(key)}</h1><p class="muted" style="font-size:14px;line-height:1.5;margin:6px 0 0">How much is left in each spending budget? Choose where each leftover goes.</p></div>
  ${rows || '<div class="card pad muted">No spending budgets to close. Mark a commitment as "track leftover" or add a spending pot.</div>'}
  <div><h2 style="margin-bottom:10px">Extras &amp; surprises</h2><div class="card list">${extras}<button class="li" style="justify-content:center;border-top:${extras ? '1px dashed #33373F' : '0'};min-height:48px;color:var(--accent);font-weight:700;font-size:14px" data-act="openModal" data-type="extra">${ico('plus', 16, 2.2)}Add extra income or cost</button></div></div>
  <div class="card pad"><div class="eyebrow" style="font-weight:600;margin-bottom:8px">This update moves</div><div id="moves">${closeMoves()}</div></div>
  <button class="btn primary" data-act="closeNext">Next: plan ${L.monthLabel(L.addMonths(key, 1))}${ico('arrow', 18, 2.4)}</button></main>`;
}

function togetherSection() {
  if (!S.householdId) {
    const mine = S.banks.filter((b) => b.shared && !b.archived); if (!mine.length) return '';
    const pb = balances();
    return `<div><h2 style="margin:6px 0 10px">Together</h2><div style="display:flex;flex-direction:column;gap:12px">${mine.map((b) => { const its = [...S.commitments, ...S.pots].filter((i) => i.bankId === b.id);
      return `<button class="card pad" data-act="openBank" data-id="${b.id}" style="display:flex;flex-direction:column;gap:10px;text-align:left;width:100%"><div class="row" style="width:100%"><div class="ic acc">${ico(b.icon, 19)}</div><div class="grow"><div class="t" style="font-weight:700">${esc(b.name)}</div><div class="s muted" style="font-size:12.5px">Shared account</div></div><div class="num" style="font-size:18px;font-weight:800">${L.fmt(L.toEUR(S, L.bankBalance(S, b, pb), b.currency) || 0)}</div></div>
      ${its.length ? `<div style="display:flex;flex-direction:column;gap:6px;width:100%">${its.map((i) => `<div class="between" style="font-size:13.5px"><span class="muted">${esc(i.name)}</span><span class="num" style="font-weight:600">${i.monthly ? '+' + L.fmt(i.monthly) + '/mo' : ''}</span></div>`).join('')}</div>` : ''}</button>`; }).join('')}
      <div class="card pad muted" style="font-size:13px;line-height:1.5">To see what each of you pays in, connect with your partner in Settings → Household.</div></div></div>`;
  }
  const accs = sharedAccounts(); const key = ui.monthKey || L.activeMonth(today(), S.settings.salaryDay);
  const me = myUid(); const members = hh.members || {};
  const people = Object.keys(hh.data?.names || {}); if (me && !people.includes(me)) people.unshift(me);
  const cards = accs.map((a) => {
    const sm = L.sharedSummary(a, members, hh.shared.entries, key);
    if (a.type === 'spend') {
      const rows = people.map((u) => `<div class="between" style="font-size:13.5px"><span class="muted">${esc(u === me ? myName() : memberName(u))}</span><span class="num" style="font-weight:600">${L.fmt(sm.month[u] || 0)}</span></div>`).join('');
      return `<div class="card pad" style="display:flex;flex-direction:column;gap:12px"><div class="row"><div class="ic acc">${ico(a.icon, 19)}</div><div class="grow"><div class="t" style="font-weight:700">${esc(a.name)}</div><div class="s muted" style="font-size:12.5px">Shared spending · paid in for ${L.monthLabel(key)}</div></div><div class="num" style="font-size:18px;font-weight:800">${L.fmt(sm.monthTotal)}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px">${rows}</div>
      <button class="btn link" style="height:36px" data-act="openModal" data-type="shacc" data-id="${a.id}">Edit account</button></div>`;
    }
    const rows = people.map((u) => `<div class="between" style="font-size:13.5px"><span class="muted">${esc(u === me ? myName() : memberName(u))}</span><span class="num" style="font-weight:600">${L.fmt(sm.per[u] || 0)}${sm.month[u] ? ` <span class="muted" style="font-weight:500">· +${L.fmt(sm.month[u])} this month</span>` : ''}</span></div>`).join('');
    const led = hh.shared.entries.filter((e) => e.accountId === a.id).slice(-3).reverse().map((e) => `<div class="between" style="font-size:12.5px"><span class="muted">${esc(e.note || (e.amount < 0 ? 'Withdrawal' : 'Added'))} · ${esc(e.date)}</span><span class="num ${e.amount < 0 ? 'neg' : 'pos'}">${L.fmtSigned(e.amount)}</span></div>`).join('');
    return `<div class="card pad" style="display:flex;flex-direction:column;gap:12px"><div class="row"><div class="ic acc">${ico(a.icon, 19)}</div><div class="grow"><div class="t" style="font-weight:700">${esc(a.name)}</div><div class="s muted" style="font-size:12.5px">Shared · both of you</div></div><div class="num" style="font-size:18px;font-weight:800">${L.fmt(sm.balance)}</div></div>
    <div style="display:flex;flex-direction:column;gap:6px">${rows}${a.opening ? `<div class="between" style="font-size:13.5px"><span class="muted">Starting balance</span><span class="num" style="font-weight:600">${L.fmt(a.opening)}</span></div>` : ''}${sm.ledger ? `<div class="between" style="font-size:13.5px"><span class="muted">Other adds and withdrawals</span><span class="num" style="font-weight:600">${L.fmtSigned(sm.ledger)}</span></div>` : ''}</div>${led ? `<div style="display:flex;flex-direction:column;gap:4px;border-top:1px dashed #33373F;padding-top:10px">${led}</div>` : ''}
    <div class="grid2"><button class="btn ghost small" data-act="openModal" data-type="shmove" data-id="${a.id}" data-mode="add">${ico('plus', 15, 2.4)}Add</button><button class="btn ghost small" data-act="openModal" data-type="shmove" data-id="${a.id}" data-mode="withdraw">${ico('minus', 15, 2.4)}Withdraw</button></div>
    <button class="btn link" style="height:36px" data-act="openModal" data-type="shacc" data-id="${a.id}">Edit account</button></div>`;
  }).join('');
  return `<div><h2 style="margin:6px 0 10px">Together</h2><div style="display:flex;flex-direction:column;gap:12px">${cards || '<div class="card pad muted" style="font-size:13.5px;line-height:1.5">No shared accounts yet. Add one, then link your own bank to it in Settings → bank → "Shared account".</div>'}<button class="btn ghost" data-act="openModal" data-type="shacc" data-id="new">${ico('plus', 16, 2.2)}Add shared account</button>${hh.err ? `<div class="muted" style="font-size:12.5px;color:var(--bad)">${esc(hh.err)}</div>` : ''}</div></div>`;
}

function householdCard() {
  const inp = (n, ph, v = '') => `<span class="input"><input name="${n}" value="${esc(v)}" placeholder="${ph}" autocomplete="off" style="font-weight:500;font-size:15px"></span>`;
  const nameRow = `<form data-form="myname" class="row" style="gap:8px"><label class="grow field" style="margin:0">Your name here${inp('name', 'e.g. Lisa', S.settings.displayName || '')}</label><button class="btn ghost small" type="submit" style="align-self:flex-end">Save</button></form>`;
  if (S.householdId) {
    const people = Object.entries(hh.data?.names || {}); const full = people.length >= 2;
    return `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">${nameRow}
    <div class="muted" style="font-size:13.5px">Connected: ${people.map(([u, n]) => esc(n) + (u === myUid() ? ' (you)' : '')).join(' + ') || '…'}</div>
    ${full ? '' : `${ui.inviteCode ? `<div style="padding:14px;border-radius:12px;background:var(--accent-soft);text-align:center"><div class="muted" style="font-size:12px">Invite code, one use</div><div class="num" style="font-size:28px;font-weight:800;letter-spacing:3px;color:var(--accent)">${esc(ui.inviteCode)}</div><div class="muted" style="font-size:12px;margin-top:4px">Send this to your partner. They enter it under Settings → Household.</div></div>` : ''}<button class="btn primary" data-act="makeInvite">${ico('users', 17)}${ui.inviteCode ? 'New invite code' : 'Invite my partner'}</button>`}
    <button class="btn danger" data-act="leaveHousehold">Leave household</button></div>`;
  }
  return `<div class="card pad" style="display:flex;flex-direction:column;gap:14px">${nameRow}
  <button class="btn primary" data-act="createHousehold">${ico('users', 17)}Create a household</button>
  <div class="muted" style="font-size:12.5px;text-align:center">or</div>
  <form data-form="join" class="row" style="gap:8px"><label class="grow field" style="margin:0">Join with a code${inp('code', 'ABCD2345')}</label><button class="btn ghost small" type="submit" style="align-self:flex-end">Join</button></form>
  ${ui.hhError ? `<div style="font-size:13px;color:var(--bad)">${esc(ui.hhError)}</div>` : ''}</div>`;
}

function potsView() {
  const pb = balances(); const t = today();
  const card = (kind, p, id) => {
    const bal = pb[id] || 0; const goal = p.goal || 0; const monthly = p.monthly || 0;
    let left = kind === 'savings' ? 'Whatever is left of your salary, plus leftovers' : p.kind === 'invest' ? 'Total contributed' : p.kind === 'spend' ? 'Left to spend' : kind === 'commitment' ? 'Held until paid' : (goal ? `${Math.min(100, Math.round(bal / goal * 100))}% of ${L.fmt(goal)}` : 'No goal set');
    const bits = []; if (monthly) bits.push(`+${L.fmt(monthly)}/mo`); if (p.deduct?.amount) bits.push(`−${L.fmt(p.deduct.amount, 'EUR', p.deduct.amount % 1 ? 2 : 0)} on the ${ord(p.deduct.day)}`);
    if (goal && monthly > 0 && bal < goal && p.kind !== 'spend') { const n = Math.ceil((goal - bal) / monthly); bits.push(`goal in ~${n >= 24 ? Math.round(n / 12) + ' yrs' : n + ' mo'}`); }
    return `<button class="card pad" data-act="openItem" data-kind="${kind}" data-id="${id}" data-back="pots" style="display:flex;flex-direction:column;gap:12px;width:100%;text-align:left"><div class="row" style="width:100%"><div class="ic ${kind === 'commitment' ? '' : 'acc'}">${ico(p.icon || 'coins', 19)}</div><div class="grow" style="min-width:0"><div class="t" style="font-weight:700">${esc(p.name || 'Savings')}${p.include === false ? '<span class="tag">Not in wealth</span>' : ''}</div><div class="s muted" style="font-size:12.5px">${esc(bankName(p.bankId))}</div></div><div class="num ${bal < 0 ? 'neg' : ''}" style="font-size:18px;font-weight:800">${L.fmt(bal)}</div></div>
    ${goal && p.kind === 'save' ? `<div class="bar" style="width:100%"><i style="width:${Math.max(0, Math.min(100, bal / goal * 100))}%"></i></div>` : ''}<div class="between muted" style="font-size:12.5px;width:100%;gap:10px"><span class="num">${left}</span><span class="num" style="font-weight:600;color:var(--soft);text-align:right">${bits.join(' · ')}</span></div></button>`;
  };
  const inPots = S.pots.reduce((a, p) => a + (pb[p.id] || 0), 0) + (pb.savings || 0);
  const held = S.commitments.filter((c) => Math.abs(pb[c.id] || 0) > 0.004);
  const sep = S.banks.filter((b) => b.include === false && !b.archived).map((b) => {
    const eur = L.toEUR(S, b.balance || 0, b.currency); const r = S.fx[b.currency]?.rate;
    return `<button class="li card" data-act="openBank" data-id="${b.id}" style="padding:16px"><div class="ic acc">${ico(b.icon, 19)}</div><div class="grow"><div class="t" style="font-weight:700">${esc(b.name)}</div><div class="s num">${L.fmt(b.balance || 0, b.currency, 2)}${b.currency !== 'EUR' ? (r ? ` · 1 € = ${L.symbol(b.currency)} ${r.toFixed(2)}` : ' · set exchange rate') : ''}</div></div><div class="num" style="font-size:18px;font-weight:800">${eur === null ? '–' : (b.currency === 'EUR' ? '' : '≈ ') + L.fmt(eur)}</div></button>`;
  }).join('');
  const hist = [];
  for (const mv of S.moves) hist.push({ date: mv.date, label: potName(mv.potId) === 'Unknown' ? (S.commitments.find((c) => c.id === mv.potId)?.name || 'Removed') : potName(mv.potId), sub: mv.note || (mv.amount < 0 ? 'Withdrawal' : 'Added'), amount: mv.amount });
  for (const [k, m] of Object.entries(S.months)) if (m.closed) {
    for (const [id, e] of Object.entries(m.closed.left || {})) if (e.dest && e.dest !== 'keep' && e.left) hist.push({ date: m.closed.at, label: potName(e.dest), sub: `${S.commitments.find((c) => c.id === id)?.name || S.pots.find((p) => p.id === id)?.name || 'Budget'} leftover · ${L.monthLabel(k, true)}`, amount: e.left });
    for (const x of m.closed.extras || []) hist.push({ date: m.closed.at, label: potName(x.dest), sub: x.label, amount: x.amount });
  }
  for (const it of [...S.pots, ...S.commitments]) for (const d of L.deductionDates(it, t).slice(-3)) hist.push({ date: d, label: it.name, sub: 'Recurring charge', amount: -it.deduct.amount });
  hist.sort((a, b) => (a.date < b.date ? 1 : -1));
  return `<main class="screen"><div><div class="eyebrow">Running balances</div><h1 style="margin-top:4px">Pots</h1></div>
  <div class="card pad"><div class="eyebrow">In your pots</div><div class="num" style="font-size:36px;font-weight:800;letter-spacing:-1px;margin-top:2px">${L.fmt(inPots)}</div><div class="sub">All pots and savings · tap one to edit</div>
    <div class="grid2" style="margin-top:16px"><button class="btn primary small" style="width:100%" data-act="openModal" data-type="move" data-mode="add">${ico('plus', 16, 2.4)}Add money</button><button class="btn ghost small" style="width:100%" data-act="openModal" data-type="move" data-mode="withdraw">${ico('minus', 16, 2.4)}Withdraw</button></div></div>
  ${S.pots.map((p) => card('pot', p, p.id)).join('')}${card('savings', S.savings, 'savings')}
  ${held.length ? `<div><h2 style="margin:6px 0 10px">Commitments with money in them</h2><div style="display:flex;flex-direction:column;gap:12px">${held.map((c) => card('commitment', c, c.id)).join('')}</div></div>` : ''}
  ${togetherSection()}
  ${sep ? `<div><h2 style="margin:6px 0 10px">Not counted in wealth</h2>${sep}</div>` : ''}
  <div><h2 style="margin:6px 0 10px">Recent moves</h2><div class="card list">${hist.slice(0, 8).map((h) => `<div class="li"><div class="grow"><div class="t" style="font-size:14.5px">${esc(h.label)}</div><div class="s">${esc(h.sub)} · ${esc(h.date)}</div></div><div class="num ${h.amount < 0 ? 'neg' : 'pos'} t">${L.fmtSigned(h.amount, 'EUR', h.amount % 1 ? 2 : 0)}</div></div>`).join('') || '<div class="li muted">Nothing yet.</div>'}</div></div>
  </main>${navBar()}`;
}

function overviewView() {
  const t = today(); const act = L.activeMonth(t, S.settings.salaryDay); const pb = balances();
  const w = L.wealth(S, t, pb); const view = ui.period === 'all' ? 'all' : 'month';
  const seg = [['month', 'This month'], ['all', 'All time']].map(([k, n]) => `<button aria-pressed="${view === k}" data-act="period" data-p="${k}">${n}</button>`).join('');
  const kpi = (l, v, n, dot) => `<div class="card kpi"><div class="row" style="gap:6px;font-size:12.5px;font-weight:600;color:var(--muted)"><span class="dot" style="background:${dot}"></span>${l}</div><div class="num v">${v}</div><div class="sub" style="font-size:12px;margin-top:2px">${n}</div></div>`;
  const split = (sum) => { const maxS = Math.max(1, ...sum.split.map((r) => Math.abs(r.amount)));
    return `<div class="card pad"><h2 style="font-size:15px;margin-bottom:4px">Where the money went</h2>${sum.split.filter((r) => Math.abs(r.amount) > 0.004).map((r) => `<div style="padding-top:10px"><div class="between" style="font-size:13.5px"><span style="font-weight:600">${esc(r.label)}</span><span class="num" style="font-weight:700">${L.fmt(r.amount)}</span></div><div class="bar" style="height:6px;margin-top:6px;background:#24272E"><i style="width:${Math.max(2, Math.round(Math.abs(r.amount) / maxS * 100))}%;background:${r.kept ? 'var(--accent)' : '#6B717D'}"></i></div></div>`).join('')}
    <div class="row muted" style="gap:16px;margin-top:14px;font-size:12px"><span class="row" style="gap:6px"><span class="dot" style="background:#6B717D"></span>Spent</span><span class="row" style="gap:6px"><span class="dot" style="background:var(--accent)"></span>Kept</span></div></div>`; };
  const hero = `<div class="card pad"><div class="eyebrow">Total wealth</div><div class="num" style="font-size:38px;font-weight:800;letter-spacing:-1px;margin-top:2px">${L.fmt(w.total)}</div>
    <div class="sub">${w.rows.filter((r) => r.included && r.counted).length} account${w.rows.filter((r) => r.included && r.counted).length === 1 ? '' : 's'} counted${w.excluded > 0.5 ? ` · ${L.fmt(w.excluded)} not counted` : ''}${w.rows.some((r) => r.noRate) ? ' · an account needs an exchange rate' : ''}</div></div>`;
  let body = '';
  if (view === 'month') {
    const m = S.months[act]; const pk = L.paydayKeys(S, t); const np = L.nextPayday(t, S.settings.salaryDay);
    const pay = `<div class="banner"><div class="ic solid">${ico('calendar')}</div><div class="grow" style="min-width:0"><div style="font-size:15px;font-weight:700">Next payday · ${np.getDate()} ${L.monthLabel(L.monthKeyOf(np), true)}</div><div style="font-size:13px;color:var(--soft);margin-top:2px">${pk.closeKey ? `Close ${L.monthLabel(pk.closeKey)}, then plan ${L.monthLabel(pk.planKey)}` : `Plan ${L.monthLabel(pk.planKey)}`}</div></div><button class="btn primary small" data-act="startPayday">Start</button></div>`;
    // recurring charges still to come before next payday
    const upcoming = [];
    for (const it of [...S.pots, ...S.commitments]) { const d = it.deduct; if (!d?.amount) continue;
      for (let i = 0; i < 2; i++) { const base = new Date(t.getFullYear(), t.getMonth() + i, 1); const k = L.monthKeyOf(base); const day = new Date(base.getFullYear(), base.getMonth(), Math.min(d.day, L.daysInMonth(k)));
        if (day > t && day <= np && L.isoDate(day) >= d.since) upcoming.push({ it, day }); } }
    upcoming.sort((a, b) => a.day - b.day);
    const up = upcoming.length ? `<div><h2 style="margin-bottom:10px">Coming up before payday</h2><div class="card list">${upcoming.map(({ it, day }) => `<div class="li"><div class="ic">${ico(it.icon, 18)}</div><div class="grow"><div class="t" style="font-size:14.5px">${esc(it.name)}</div><div class="s">${day.getDate()} ${L.monthLabel(L.monthKeyOf(day), true)} · from ${esc(bankName(it.bankId))}</div></div><div class="num neg t">−${L.fmt(it.deduct.amount, 'EUR', it.deduct.amount % 1 ? 2 : 0)}</div></div>`).join('')}</div></div>` : '';
    if (!m) body = `${pay}<div class="card pad" style="display:flex;flex-direction:column;gap:12px"><h2>No plan for ${L.monthLabel(act)} yet</h2><div class="muted" style="font-size:14px">It's pre-filled from your monthly amounts. Check it and confirm.</div><button class="btn primary" data-act="openPlan" data-key="${act}">Plan ${L.monthLabel(act)}</button></div>${up}`;
    else {
      const c = L.computeMonth(S, act); const sm = L.summarize(S, act, t); const sal = c.salary || 1; const wd = (v) => Math.max(0, Math.min(100, v / sal * 100));
      const spendLeft = S.pots.filter((p) => p.kind === 'spend').reduce((a, p) => a + (pb[p.id] || 0), 0);
      body = `${m.closed ? '' : pay}
      <div class="card pad"><div class="between"><div><div class="eyebrow">${L.monthLabel(act)} · ${m.closed ? 'closed' : 'planned'}</div><div class="num" style="font-size:26px;font-weight:800;margin-top:2px">${L.fmt(c.salary)} <span class="muted" style="font-size:14px;font-weight:600">salary</span></div></div><button class="btn link" style="height:36px" data-act="go" data-r="month">Details</button></div>
        <div class="stack" style="margin-top:14px"><div style="width:${wd(c.commitTotal)}%;background:#4A4F5A"></div><div style="width:${wd(c.potTotal)}%;background:var(--accent-mid)"></div><div style="flex:1;background:var(--accent)"></div></div>
        <div class="legend" style="margin-top:12px"><div><div class="l"><span class="dot" style="background:#4A4F5A"></span>Commitments</div><div class="v num">${L.fmt(c.commitTotal)}</div></div><div><div class="l"><span class="dot" style="background:var(--accent-mid)"></span>Pots</div><div class="v num">${L.fmt(c.potTotal)}</div></div><div><div class="l"><span class="dot" style="background:var(--accent)"></span>Savings</div><div class="v num ${c.over ? 'neg' : ''}">${L.fmt(c.savings)}</div></div></div></div>
      <div class="grid2">${kpi('Saved', L.fmt(sm.saved), 'Pots + savings', 'var(--accent)')}${kpi('Invested', L.fmt(sm.invested), 'This month', 'var(--accent)')}${kpi('Spending left', L.fmt(spendLeft), 'In spending pots', '#6B717D')}${kpi('Kept', (c.salary ? Math.round((sm.saved + sm.invested) / c.salary * 100) : 0) + '%', 'of salary', 'var(--accent)')}</div>
      ${up}${split(sm)}`;
    }
  } else {
    const keys = Object.keys(S.months).filter((k) => k <= act).sort();
    const sum = L.sumSummaries(keys.map((k) => L.summarize(S, k, t)));
    const accts = `<div><h2 style="margin-bottom:10px">By account</h2><div class="card list">${w.rows.map((r) => `<button class="li" ${r.bank.id ? `data-act="openBank" data-id="${r.bank.id}"` : 'data-act="go" data-r="manage"'}><div class="ic ${r.included ? 'acc' : ''}">${ico(r.bank.icon || 'bank', 18)}</div><div class="grow" style="min-width:0"><div class="t" style="font-size:15px">${esc(r.bank.name)}${r.included ? '' : '<span class="tag">Not counted</span>'}</div><div class="s">${r.noRate ? 'Needs an exchange rate' : r.bank.currency && r.bank.currency !== 'EUR' ? L.fmt(r.bank.balance || 0, r.bank.currency, 0) : (r.parts.length ? r.parts.map((p) => esc(p.name)).join(', ') : 'No pots')}${r.included && Math.abs((r.eur || 0) - r.counted) > 0.5 ? ` · ${L.fmt(r.counted)} counted` : ''}</div></div><div class="num t" style="white-space:nowrap;${r.included ? '' : 'color:var(--muted)'}">${r.eur === null ? '–' : (r.bank.currency && r.bank.currency !== 'EUR' ? '≈ ' : '') + L.fmt(r.eur)}</div></button>`).join('') || '<div class="li muted">Add your accounts under Manage.</div>'}</div></div>`;
    const end = act; const bars = Array.from({ length: 12 }, (_, i) => { const k = L.addMonths(end, i - 11); const sm = S.months[k] ? L.summarize(S, k, t) : null; return { k, v: sm ? sm.saved + sm.invested : 0, has: !!sm, cur: k === act, m: L.monthLabel(k, true)[0] }; });
    const maxB = Math.max(1, ...bars.map((b) => b.v));
    const kept = sum.salary ? Math.round((sum.saved + sum.invested) / sum.salary * 100) : 0;
    body = `${accts}
    ${keys.length ? `<div class="grid2">${kpi('Saved', L.fmt(sum.saved), 'Pots + savings', 'var(--accent)')}${kpi('Invested', L.fmt(sum.invested), 'Contributions', 'var(--accent)')}${kpi('Spent', L.fmt(sum.spent), 'Commitments + spending', '#6B717D')}${kpi('Kept', kept + '%', `of salary · ${keys.length} month${keys.length === 1 ? '' : 's'}`, 'var(--accent)')}</div>
    <div class="card pad"><h2 style="font-size:15px">Saved + invested per month</h2><div class="muted" style="font-size:12.5px;margin:2px 0 16px">Last 12 months · since ${L.monthLabel(keys[0])}</div>
      <div class="chart" role="img" aria-label="Bar chart of saved plus invested per month">${bars.map((b) => `<i class="${b.cur ? 'plan' : (b.has ? 'hot' : '')}" style="height:${b.has ? Math.max(3, Math.round(b.v / maxB * 148)) : 0}px"></i>`).join('')}</div><div class="months">${bars.map((b) => `<div>${b.m}</div>`).join('')}</div></div>
    ${split(sum)}` : '<div class="card pad muted" style="font-size:14px;line-height:1.5">Totals appear once you confirm your first month plan.</div>'}`;
  }
  return `<main class="screen"><div><div class="eyebrow">${t.getDate()} ${L.monthLabel(L.monthKeyOf(t))}</div><h1 style="margin-top:4px">Overview</h1></div>
  <div class="seg" role="group" aria-label="Period" style="grid-template-columns:repeat(2,minmax(0,1fr))">${seg}</div>
  ${hero}${body}</main>${navBar()}`;
}

function settingsView() {
  const a = S.settings.accent; const name = (ACCENTS.find((x) => x[1].toLowerCase() === a.toLowerCase()) || ['Custom'])[0];
  const h = (t) => `<h2 style="margin:0 0 10px;font-size:13px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.6px">${t}</h2>`;
  return `<main class="screen"><h1>Settings</h1>
  <div>${h('Accent colour')}<div class="card pad"><div class="swatches" role="radiogroup" aria-label="Accent colour">${ACCENTS.map(([n, c]) => `<button class="sw" role="radio" aria-checked="${c.toLowerCase() === a.toLowerCase()}" aria-label="${n}" data-act="accent" data-c="${c}" style="background:${c};${c.toLowerCase() === a.toLowerCase() ? `box-shadow:0 0 0 2px var(--card),0 0 0 4px ${c}` : ''}">${c.toLowerCase() === a.toLowerCase() ? ico('check', 18, 3) .replace('stroke="currentColor"', 'stroke="#0B0C0F"') : ''}</button>`).join('')}</div>
    <div style="font-size:13px;color:var(--muted);margin-top:12px"><b style="color:var(--text)">${name}</b> · <i>used for buttons, pots and highlights</i></div></div></div>
  ${store.household ? `<div>${h('Household')}${householdCard()}</div>` : ''}
  <div>${h('Payday &amp; data')}<div class="card list">
    <label class="li" style="min-height:56px"><span class="grow t">Salary day</span><span class="input right" style="width:80px;height:40px"><input class="num" type="number" min="1" max="31" value="${S.settings.salaryDay}" data-change="salaryDay" aria-label="Salary day"></span></label>
    <div class="li" style="min-height:56px"><span class="grow t">Currency</span><span class="muted t">EUR (€)</span></div>
    <button class="li" style="min-height:56px" data-act="exportJson">${ico('download', 18)}<span class="t">Export backup (JSON)</span></button>
    <button class="li" style="min-height:56px" data-act="exportCsv">${ico('download', 18)}<span class="t">Export months (CSV)</span></button></div></div>
  ${store.mode === 'local' ? `<div class="card pad muted" style="font-size:13px;line-height:1.5">Local preview mode: data is saved on this device only, with no login. Add your Firebase config to turn on cloud sync (see SETUP.md).</div><button class="btn danger" data-act="clearLocal">Delete local data</button>` : `<div class="card pad muted" style="font-size:13px">Signed in as ${esc(user?.email)}</div><button class="btn danger" data-act="signOut">Sign out</button>`}
  </main>${navBar()}`;
}


// ---------- Manage: accounts, pots, commitments ----------
function manageView() {
  const pb = balances(); const tab = ui.mtab;
  const seg = [['accounts', 'Accounts'], ['pots', 'Pots'], ['commitments', 'Commitments']].map(([k, n]) => `<button aria-pressed="${tab === k}" data-act="mtab" data-t="${k}">${n}</button>`).join('');
  const row = (kind, it, id) => `<button class="li" data-act="openItem" data-kind="${kind}" data-id="${id}" data-back="manage"><div class="ic ${kind === 'commitment' ? '' : 'acc'}">${ico(it.icon || 'coins', 19)}</div><div class="grow" style="min-width:0"><div class="t">${esc(it.name || 'Savings')}</div><div class="s">${kind === 'savings' ? esc(bankName(it.bankId)) + ' · whatever is left of your salary' + (it.include === false ? '<span class="tag">Not in wealth</span>' : '') : itemSub(it, kind)}</div></div><div class="num t" style="white-space:nowrap">${L.fmt(pb[id] || 0)}</div></button>`;
  const add = (label, act) => `<button class="li" style="justify-content:center;border-top:1px dashed #33373F;min-height:48px;color:var(--accent);font-weight:700;font-size:14px" ${act}>${ico('plus', 15, 2.2)}${label}</button>`;
  let body = '';
  if (tab === 'accounts') {
    const w = L.wealth(S, today(), pb);
    body = `<div class="card list">${S.banks.map((b) => { const r = w.rows.find((x) => x.bank.id === b.id); const val = b.archived ? '' : r?.noRate ? 'set rate' : L.fmt(r?.eur || 0);
      return `<button class="li" data-act="openBank" data-id="${b.id}"><div class="ic ${b.archived ? '' : 'acc'}">${ico(b.icon, 19)}</div><div class="grow" style="min-width:0"><div class="t">${esc(b.name)}${b.archived ? '<span class="tag">Archived</span>' : ''}${b.shared ? '<span class="tag">Shared</span>' : ''}</div><div class="s">${esc(b.currency)}${b.rate != null ? ' · ' + b.rate + '%' : ''}${b.balance == null ? ' · from its pots' : ''}${b.include === false ? '<span class="tag">Not in wealth</span>' : ''}</div></div><div class="num t" style="white-space:nowrap">${val}</div></button>`; }).join('') || '<div class="li muted">No accounts yet</div>'}${add('Add account or space', 'data-act="openBank" data-id="new"')}</div>`;
  } else if (tab === 'pots') {
    body = `<div class="card list">${S.pots.map((p) => row('pot', p, p.id)).join('')}${row('savings', S.savings, 'savings')}${add('Add pot', 'data-act="openItem" data-kind="pot" data-id="new" data-back="manage"')}</div>`;
  } else {
    body = `<div class="card list">${S.commitments.map((c) => row('commitment', c, c.id)).join('') || '<div class="li muted">No commitments yet</div>'}${add('Add commitment', 'data-act="openItem" data-kind="commitment" data-id="new" data-back="manage"')}</div>`;
  }
  return `<main class="screen"><div><div class="eyebrow">Edit any time</div><h1 style="margin-top:4px">Manage</h1></div>
  <div class="seg" role="group" aria-label="What to manage" style="grid-template-columns:repeat(3,minmax(0,1fr))">${seg}</div>${body}
  <div class="muted" style="font-size:12.5px;line-height:1.5">Changes to monthly amounts fill in your next plans. Months you already confirmed keep their amounts; edit those under Month.</div></main>${navBar()}`;
}

function itemView() {
  const { kind, id } = ui.item; const isNew = id === 'new'; const sav = kind === 'savings'; const pot = kind === 'pot';
  const it = isNew ? { name: '', icon: pot ? 'spark' : 'home', bankId: activeBanks()[0]?.id || '', kind: 'save', goal: null, monthly: null, deduct: null, include: true, track: false } : itemOf(kind, id);
  if (!it) { ui.route = ui.itemBack; return ''; }
  const bal = isNew ? 0 : (balances()[sav ? 'savings' : id] || 0);
  const rc = (name, val, label, checked) => `<label class="rchip"><input type="radio" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
  const h = (t) => `<h2 style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">${t}</h2>`;
  const title = sav ? 'Savings' : (isNew ? 'Add ' : 'Edit ') + (pot ? 'pot' : 'commitment');
  const d = it.deduct || {};
  return `<main class="screen noNav"><form id="itemForm" data-form="itemEdit" style="display:flex;flex-direction:column;gap:18px" novalidate>
  <div class="row between" style="align-items:center"><button type="button" class="iconbtn" aria-label="Back" data-act="go" data-r="${ui.itemBack}">${ico('chevL')}</button><div style="font-size:15px;font-weight:700">${title}</div><button class="btn primary small" type="submit">Save</button></div>
  ${sav ? '<div class="muted" style="font-size:13.5px;line-height:1.5">Savings collects whatever is left of your salary after commitments and pots, plus leftovers you send here.</div>' : `<label class="field">Name<span class="input"><input name="name" value="${esc(it.name)}" placeholder="${pot ? 'e.g. Netflix' : 'e.g. Rent + groceries'}" required></span></label>
  <div>${h('Icon')}<div class="picker" role="radiogroup" aria-label="Icon">${PICK.map((k) => `<label><input type="radio" name="icon" value="${k}" aria-label="${k}" ${it.icon === k ? 'checked' : ''}><span>${ico(k, 20, 1.9)}</span></label>`).join('')}</div></div>`}
  <label class="field">Account<span class="input"><select name="bankId"><option value="">No account</option>${activeBanks().map((b) => `<option value="${b.id}" ${it.bankId === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></span></label>
  ${pot ? `<div>${h('Type')}<div class="rseg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${rc('kind', 'spend', 'Spending', it.kind === 'spend')}${rc('kind', 'save', 'Saving', it.kind === 'save')}${rc('kind', 'invest', 'Investing', it.kind === 'invest')}</div></div>` : ''}
  <div class="card pad" style="display:flex;flex-direction:column;gap:14px">
    <label class="field">${isNew ? 'Balance right now' : 'Current balance'}<span class="input big hl"><span>€</span><input class="num" name="balance" inputmode="decimal" value="${isNew ? '' : L.round2(bal)}" placeholder="0"></span></label>
    <div class="sub" style="margin:-6px 0 0;font-size:12px">${isNew ? 'What is in it today.' : 'Type the real amount if it is off. The difference is logged as a correction.'}</div>
    ${sav ? '' : `<label class="field">Every month <i style="font-weight:500">(default)</i><span class="input hl"><span>€</span><input class="num" name="monthly" inputmode="decimal" value="${it.monthly ?? ''}" placeholder="0"></span></label>
    <div class="sub" style="margin:-6px 0 0;font-size:12px">Pre-filled in each month's plan. You confirm it, and can change it for a single month.</div>`}
  </div>
  ${sav ? '' : `<div class="card pad" style="display:flex;flex-direction:column;gap:12px">
    <label class="row between" style="min-height:40px"><span><span class="t" style="display:block;font-size:15px;font-weight:700">Recurring charge</span><span class="muted" style="font-size:12.5px">Leaves this ${pot ? 'pot' : 'commitment'} on the same day each month, e.g. Netflix on the 10th</span></span><input type="checkbox" name="hasDeduct" ${d.amount ? 'checked' : ''}></label>
    <div class="grid2" id="deductBox" style="${d.amount ? '' : 'display:none'}"><label class="field">Amount<span class="input hl"><span>€</span><input class="num" name="dAmount" inputmode="decimal" value="${d.amount ?? (it.monthly || '')}" placeholder="0"></span></label>
      <label class="field">Day of month<span class="input"><input class="num" name="dDay" type="number" min="1" max="31" value="${d.day ?? 1}"></span></label></div></div>`}
  ${pot && it.kind !== 'spend' ? `<label class="field">Goal <i style="font-weight:500">(optional)</i><span class="input"><span>€</span><input class="num" name="goal" inputmode="decimal" value="${it.goal ?? ''}"></span></label>` : ''}
  <div class="card list">
    ${kind === 'commitment' ? `<label class="li" style="min-height:60px"><span class="grow"><span class="t" style="display:block">Track leftover at month-end</span><span class="s" style="display:block">Like rent + groceries, where you log what is left</span></span><input type="checkbox" name="track" ${it.track ? 'checked' : ''}></label>` : ''}
    <label class="li" style="min-height:60px"><span class="grow"><span class="t" style="display:block">Count in total wealth</span><span class="s" style="display:block">Switch off for money that isn't really yours to count</span></span><input type="checkbox" name="include" ${it.include !== false ? 'checked' : ''}></label></div>
  ${isNew || sav ? '' : `<button type="button" class="btn danger" data-act="removeItem" data-kind="${kind}" data-id="${id}">Remove ${pot ? 'pot' : 'commitment'}</button>`}
  </form></main>`;
}

function bankView() {
  const isNew = ui.bankId === 'new'; const b = isNew ? { id: null, name: '', icon: 'bank', type: 'account', parent: null, currency: 'EUR', balance: null, rate: null, payout: 'month', shared: false, note: '', archived: false, include: true } : bankOf(ui.bankId);
  const pb = balances(); const computed = isNew ? 0 : (() => { const c = { ...b, balance: null }; return L.bankBalance(S, c, pb); })();
  const cur = b.currency; const bal = b.balance !== null && b.balance !== undefined ? b.balance : computed;
  const ie = L.interestEstimate(bal, b.rate || 0, b.payout, today());
  const linked = isNew ? [] : [...S.pots.filter((p) => p.bankId === b.id).map((p) => [p.name, pb[p.id] || 0, p.icon]), ...S.commitments.filter((c) => c.bankId === b.id).map((c) => [c.name, pb[c.id] || 0, c.icon]), ...(S.savings.bankId === b.id ? [['Savings', pb.savings || 0, 'coins']] : [])];
  const fx = S.fx[cur]; const common = ['EUR', 'MYR', 'USD', 'GBP', 'SGD'];
  const rc = (name, val, label, checked) => `<label class="rchip"><input type="radio" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
  return `<main class="screen noNav"><form id="bankForm" data-form="bank" data-computed="${computed}" style="display:flex;flex-direction:column;gap:18px" novalidate>
  <div class="row between" style="align-items:center"><button type="button" class="iconbtn" aria-label="Back" data-act="go" data-r="${ui.bankBack || 'manage'}">${ico('chevL')}</button><div style="font-size:15px;font-weight:700">${isNew ? 'Add account' : 'Edit account'}</div><button class="btn primary small" type="submit">Save</button></div>
  <label class="field">Name<span class="input"><input name="name" value="${esc(b.name)}" placeholder="e.g. N26 · Emergency space" required></span></label>
  <div><h2 style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">Icon</h2><div class="picker" role="radiogroup" aria-label="Icon">${PICK.map((k) => `<label><input type="radio" name="icon" value="${k}" aria-label="${k}" ${b.icon === k ? 'checked' : ''}><span>${ico(k, 20, 1.9)}</span></label>`).join('')}</div></div>
  <div><h2 style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">Type</h2><div class="rseg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${rc('type', 'account', 'Account', b.type === 'account')}${rc('type', 'space', 'Space', b.type === 'space')}${rc('type', 'invest', 'Investment', b.type === 'invest')}</div>
    <label class="field" style="margin-top:10px">Parent account (for spaces)<span class="input"><select name="parent"><option value="">None</option>${S.banks.filter((x) => x.id !== b.id && x.type !== 'space').map((x) => `<option value="${x.id}" ${b.parent === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></span></label></div>
  <div><h2 style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.6px;margin-bottom:10px">Currency</h2><div class="chips">${common.map((c) => rc('currency', c, c, cur === c)).join('')}${common.includes(cur) ? '' : rc('currency', cur, cur, true)}</div>
    <label class="field" style="margin-top:10px">Other currency code<span class="input"><input name="custom" maxlength="3" placeholder="e.g. CHF" autocapitalize="characters"></span></label></div>
  <div class="card pad" style="display:flex;flex-direction:column;gap:12px">
    <label class="field">Current balance <i style="font-weight:500">(type the real balance, or leave empty to add up its pots)</i><span class="input hl" style="height:52px;font-size:20px"><span id="b-sym">${L.symbol(cur)}</span><input class="num" name="balance" inputmode="decimal" value="${b.balance ?? ''}" placeholder="${L.fmt(computed, cur, 2).replace(/^[^\d−-]*/, '')}" style="font-size:20px;font-weight:800"></span></label>
    <div id="fxBox" class="${cur === 'EUR' ? 'hide' : ''}" style="padding:12px;border-radius:10px;background:var(--accent-soft)"><div class="num" id="b-eur" style="font-size:17px;font-weight:800;color:var(--accent)"></div>
      <label class="field" style="margin-top:8px;color:var(--soft)">1 € = <span id="b-fxsym">${L.symbol(cur)}</span> <span class="input right" style="height:44px"><input class="num" name="fxrate" inputmode="decimal" value="${fx?.rate ?? ''}" placeholder="exchange rate"></span></label>
      <div class="row between" style="margin-top:6px"><span class="sub" style="margin:0;font-size:12px">${fx ? `${fx.manual ? 'Entered by you' : 'ECB reference rate'} · ${esc(fx.date)}` : 'No rate yet'}</span><button type="button" class="btn link" style="height:36px" data-act="fxRefresh" data-cur="${cur}">${ico('refresh', 15)}Refresh</button></div>
      <div class="sub" style="font-size:12px;margin-top:4px">Pots, Overview and totals always show this in €.</div></div></div>
  <div class="card pad" style="background:var(--accent-soft);border-color:var(--accent-line);display:flex;flex-direction:column;gap:14px"><div class="row" style="gap:10px;color:var(--accent)">${ico('percent', 20, 2)}<h2 style="color:var(--text);font-size:16px">Interest</h2></div>
    <div class="grid2"><label class="field" style="color:var(--soft)">Rate per year<span class="input hl"><input class="num" name="rate" inputmode="decimal" value="${b.rate ?? ''}" placeholder="0">%</span></label>
      <div class="field" style="color:var(--soft)">Paid out<div class="rseg" style="grid-template-columns:repeat(2,minmax(0,1fr));height:48px;padding:3px;background:var(--field)">${rc('payout', 'month', 'Monthly', b.payout === 'month')}${rc('payout', 'quarter', 'Quarterly', b.payout === 'quarter')}</div></div></div>
    <div style="padding:14px;border-radius:12px;background:var(--card)"><div style="font-size:13px;color:var(--soft)" id="i-label">Expected on ${ie.end.getDate()} ${L.monthLabel(L.monthKeyOf(ie.end), true)}</div><div class="num pos" id="i-amt" style="font-size:30px;font-weight:800;letter-spacing:-.5px;margin-top:2px">≈ ${L.fmt(ie.amount, cur, 2)}</div><div class="num muted" id="i-basis" style="font-size:12.5px;margin-top:4px"></div><div class="num muted" id="i-year" style="font-size:12.5px;margin-top:2px"></div></div>
    <div class="sub tilt" style="font-size:12px;line-height:1.5;margin:0">An estimate. It assumes the balance stays the same, and your bank may deduct tax first.</div></div>
  <div class="card list"><label class="li" style="min-height:60px"><span class="grow"><span class="t" style="display:block">Shared with partner</span><span class="s" style="display:block">Shows under Pots → Together</span></span><input type="checkbox" name="shared" ${b.shared ? 'checked' : ''}></label>
    ${S.householdId && sharedAccounts().length ? `<label class="field" style="padding:4px 14px 12px">Which shared account is it?<span class="input"><select name="sharedAccountId"><option value="">New shared account (uses this name)</option>${sharedAccounts().map((a) => `<option value="${a.id}" ${b.sharedAccountId === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('')}</select></span></label>` : ''}
    <label class="li" style="min-height:60px"><span class="grow"><span class="t" style="display:block">Count in total wealth</span><span class="s" style="display:block">Off: shown separately, e.g. your Malaysian account</span></span><input type="checkbox" name="include" ${b.include !== false ? 'checked' : ''}></label>
    <label class="field" style="padding:12px 14px 14px">Note<span class="input"><input name="note" value="${esc(b.note)}" placeholder="e.g. standing order on the 28th" style="font-weight:500;font-size:14.5px"></span></label></div>
  ${linked.length ? `<div><h2 style="margin-bottom:10px">Linked pots</h2><div class="card list">${linked.map(([n, v, i]) => `<div class="li"><div class="ic acc" style="width:36px;height:36px">${ico(i, 18)}</div><div class="grow t" style="font-size:15px">${esc(n)}</div><div class="num t">${L.fmt(v)}</div></div>`).join('')}</div></div>` : ''}
  ${isNew ? '' : `<button type="button" class="btn ghost" data-act="archiveBank" data-id="${b.id}">${b.archived ? 'Restore account' : 'Archive account'}</button>`}
  </form></main>`;
}
function bankLive() {
  const f = $('#bankForm'); if (!f) return; const fd = new FormData(f);
  const cur = (String(fd.get('custom') || '').toUpperCase().trim().slice(0, 3)) || fd.get('currency') || 'EUR';
  const raw = String(fd.get('balance') || '').trim(); const bal = raw === '' ? parseFloat(f.dataset.computed) || 0 : L.parseNum(raw);
  const rate = L.parseRate(fd.get('rate')); const ie = L.interestEstimate(bal, rate, fd.get('payout') || 'month', today());
  const fxr = L.parseRate(fd.get('fxrate')) || S.fx[cur]?.rate || 0;
  setText('#b-sym', L.symbol(cur)); setText('#b-fxsym', L.symbol(cur)); $('#fxBox')?.classList.toggle('hide', cur === 'EUR');
  setText('#b-eur', cur === 'EUR' ? '' : (fxr ? `≈ ${L.fmt(bal / fxr, 'EUR', 2)}` : 'Set an exchange rate to see € value'));
  setText('#i-label', `Expected on ${ie.end.getDate()} ${L.monthLabel(L.monthKeyOf(ie.end), true)}${fd.get('payout') === 'quarter' ? ' · for the quarter' : ''}`);
  setText('#i-amt', '≈ ' + L.fmt(ie.amount, cur, 2) + (cur !== 'EUR' && fxr ? ` (≈ ${L.fmt(ie.amount / fxr, 'EUR', 2)})` : ''));
  setText('#i-basis', `${L.fmt(bal, cur, 2)} × ${rate.toFixed(2)}% × ${ie.days} days ÷ ${ie.yearDays}`);
  setText('#i-year', `≈ ${L.fmt(ie.perYear, cur, 2)} per year at this balance`);
}

function modalView() {
  const m = ui.modal; if (!m) return '';
  const wrap = (title, body) => `<div class="sheet-back" data-act="closeModal" data-bg="1"><form class="sheet" data-form="${m.type}" role="dialog" aria-modal="true" aria-label="${esc(title)}" novalidate><div class="between" style="align-items:center"><h2 style="font-size:19px">${esc(title)}</h2><button type="button" class="iconbtn" aria-label="Close" data-act="closeModal">${ico('minus', 16, 2.4).replace('M5 12h14', 'M6 6l12 12M18 6 6 18')}</button></div>${body}</form></div>`;
  const rc = (name, val, label, checked) => `<label class="rchip"><input type="radio" name="${name}" value="${val}" ${checked ? 'checked' : ''}><span>${label}</span></label>`;
  if (m.type === 'move') {
    const targets = [...S.pots.map((p) => [p.id, p.name]), ['savings', 'Savings']]; const w = m.mode === 'withdraw';
    return wrap(w ? 'Withdraw from a pot' : 'Add money to a pot', `<label class="field">Pot<span class="input"><select name="potId">${targets.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('')}</select></span></label>
    <label class="field">Amount<span class="input big hl"><span>€</span><input class="num" name="amount" inputmode="decimal" placeholder="0" required></span></label>
    <label class="field">Note <i style="font-weight:500">(optional)</i><span class="input"><input name="note" placeholder="${w ? 'e.g. Trip to Lisbon' : 'e.g. birthday money'}" style="font-weight:500;font-size:15px"></span></label>
    <input type="hidden" name="mode" value="${m.mode}"><button class="btn primary" type="submit">${w ? 'Withdraw' : 'Add'}</button>`);
  }
  if (m.type === 'shacc') {
    const a = m.id === 'new' ? { name: '', icon: 'home', opening: '', type: 'save' } : shAcc(m.id) || { name: '', icon: 'home', type: 'save' };
    return wrap(m.id === 'new' ? 'Add shared account' : 'Edit shared account', `<label class="field">Name<span class="input"><input name="name" value="${esc(a.name)}" placeholder="e.g. Rent + groceries" required></span></label>
    <div class="picker" role="radiogroup" aria-label="Icon">${PICK.map((k) => `<label><input type="radio" name="icon" value="${k}" aria-label="${k}" ${a.icon === k ? 'checked' : ''}><span>${ico(k, 20, 1.9)}</span></label>`).join('')}</div>
    <div class="rseg" style="grid-template-columns:repeat(2,minmax(0,1fr))">${rc('type', 'save', 'Saving up', a.type !== 'spend')}${rc('type', 'spend', 'Spending', a.type === 'spend')}</div>
    <div class="muted" style="font-size:12.5px;line-height:1.5;margin-top:-6px">Saving up (e.g. vacation): shows a running balance. Spending (e.g. rent + groceries): shows what each of you paid in this month.</div>
    <label class="field">Balance before you started tracking <i style="font-weight:500">(saving up only)</i><span class="input"><span>€</span><input class="num" name="opening" inputmode="decimal" value="${a.opening || ''}" placeholder="0"></span></label>
    <button class="btn primary" type="submit">Save</button>${m.id === 'new' ? '' : `<button type="button" class="btn danger" data-act="removeShared" data-id="${m.id}">Remove</button>`}`);
  }
  if (m.type === 'shmove') { const w = m.mode === 'withdraw';
    return wrap((w ? 'Withdraw from ' : 'Add to ') + (shAcc(m.id)?.name || 'account'), `<label class="field">Amount<span class="input big hl"><span>€</span><input class="num" name="amount" inputmode="decimal" placeholder="0" required></span></label>
    <label class="field">Note <i style="font-weight:500">(optional)</i><span class="input"><input name="note" placeholder="${w ? 'e.g. Flights' : 'e.g. birthday money'}" style="font-weight:500;font-size:15px"></span></label>
    <input type="hidden" name="mode" value="${m.mode}"><button class="btn primary" type="submit">${w ? 'Withdraw' : 'Add'}</button>`); }
  if (m.type === 'extra') return wrap('Extra income or cost', `<div class="rseg" style="grid-template-columns:repeat(2,minmax(0,1fr))">${rc('sign', '1', 'Extra income', true)}${rc('sign', '-1', 'Surprise cost', false)}</div>
    <label class="field">What was it?<span class="input"><input name="label" placeholder="e.g. Tax refund" required></span></label>
    <label class="field">Amount<span class="input big hl"><span>€</span><input class="num" name="amount" inputmode="decimal" placeholder="0" required></span></label>
    <label class="field">Goes to / paid from<span class="input"><select name="dest">${[['savings', 'Savings'], ...S.pots.filter((p) => p.kind !== 'spend').map((p) => [p.id, p.name]), ...sharedAccounts().map((a) => ['sh:' + a.id, a.name + ' (shared)'])].map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('')}</select></span></label>
    <button class="btn primary" type="submit">Add</button>`);
  return '';
}

function render() {
  const app = $('#app'); applyAccent();
  let html;
  if (!ui.booted) html = '<div class="boot">Loading…</div>';
  else if (!user) html = authView();
  else if (S === undefined) html = '<div class="boot">Loading your plan…</div>';
  else if (S === null) html = onboardView();
  else {
    const views = { month: monthView, plan: planView, close: closeView, pots: potsView, overview: overviewView, settings: settingsView, bank: bankView, manage: manageView, item: itemView };
    html = (views[ui.route] || overviewView)() + modalView();
  }
  const active = document.activeElement; const id = active?.id;
  app.innerHTML = html + (ui.toastMsg ? `<div class="toast" role="status">${esc(ui.toastMsg)}</div>` : '');
  if (ui.route === 'bank' && S) bankLive();
  if (id) document.getElementById(id)?.focus();
}

// ---------- actions ----------
function initPlanDraft(key) {
  const src = S.months[key] ? { salary: S.months[key].salary, amounts: { ...S.months[key].amounts } } : L.planDefaults(S, key);
  ui.planKey = key; ui.draft = { salary: src.salary || 0, amounts: src.amounts };
}
function initCloseDraft(key) {
  const left = {}; const prev = S.months[key].closed;
  for (const it of trackables()) left[it.id] = prev?.left?.[it.id] ? { left: String(prev.left[it.id].left), dest: prev.left[it.id].dest } : { left: '', dest: 'savings' };
  ui.closeKey = key; ui.closeDraft = { left, extras: prev?.extras ? prev.extras.map((x) => ({ ...x })) : [] };
}
function startPayday() {
  const pk = L.paydayKeys(S, today());
  if (pk.closeKey) { initCloseDraft(pk.closeKey); ui.route = 'close'; } else { ui.closeKey = null; initPlanDraft(pk.planKey); ui.route = 'plan'; }
  render(); window.scrollTo(0, 0);
}
async function refreshFx(force = false) {
  if (!S) return; const cur = [...new Set(S.banks.filter((b) => b.currency !== 'EUR').map((b) => b.currency))]; if (!cur.length) return;
  const iso = L.isoDate(today()); let changed = false;
  for (const c of cur) {
    const have = S.fx[c]; if (!force && have && (have.manual || have.date === iso)) continue;
    let rate = null;
    for (const [u, pick] of [[`https://api.frankfurter.dev/v2/rate/EUR/${c}`, (d) => d.rate], [`https://api.frankfurter.dev/v1/latest?base=EUR&symbols=${c}`, (d) => d.rates?.[c]]]) {
      try { const r = await fetch(u); if (!r.ok) continue; const v = Number(pick(await r.json())); if (v > 0) { rate = v; break; } } catch (e) {}
    }
    if (rate) { S.fx[c] = { rate, date: iso, manual: false }; changed = true; }
  }
  if (changed) { store?.save(S); render(); if (force) toast('Exchange rate updated'); } else if (force) toast('Could not reach the rate service. You can type a rate in yourself.');
}
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type })); const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function exportCsv() {
  const rows = [['month', 'closed', 'salary', 'spent', 'fun planned', 'fun spent', 'saved', 'invested']];
  for (const k of Object.keys(S.months).sort()) { const s = L.summarize(S, k); rows.push([k, s.closed ? 'yes' : 'no', s.salary, s.spent, s.funPlanned, s.funSpent, s.saved, s.invested].map((v) => typeof v === 'number' ? L.round2(v) : v)); }
  download('finance-months.csv', rows.map((r) => r.join(',')).join('\n'), 'text/csv');
}

function act(name, d, el, ev) {
  switch (name) {
    case 'go': ui.route = d.r; ui.modal = null; render(); window.scrollTo(0, 0); break;
    case 'monthShift': ui.monthKey = L.addMonths(ui.monthKey || L.activeMonth(today(), S.settings.salaryDay), Number(d.n)); render(); break;
    case 'startPayday': startPayday(); break;
    case 'openPlan': ui.closeKey = null; initPlanDraft(d.key); ui.route = 'plan'; render(); window.scrollTo(0, 0); break;
    case 'planConfirm': {
      const key = ui.planKey; const prev = S.months[key];
      mutate((s) => { s.months[key] = { salary: ui.draft.salary, amounts: { ...ui.draft.amounts }, closed: prev?.closed || null }; });
      ui.monthKey = key; ui.route = 'month'; ui.closeKey = null; render(); window.scrollTo(0, 0); toast(`${L.monthLabel(key)} plan saved`); break;
    }
    case 'closeDest': ui.closeDraft.left[d.id].dest = d.dest; render(); break;
    case 'removeExtra': ui.closeDraft.extras = ui.closeDraft.extras.filter((x) => x.id !== d.id); render(); break;
    case 'closeNext': {
      const key = ui.closeKey; const left = {};
      for (const [id, e] of Object.entries(ui.closeDraft.left)) left[id] = { left: L.parseNum(e.left), dest: e.dest };
      mutate((s) => { s.months[key].closed = { at: L.isoDate(today()), left, extras: ui.closeDraft.extras.map((x) => ({ ...x })) }; });
      initPlanDraft(L.addMonths(key, 1)); ui.route = 'plan'; render(); window.scrollTo(0, 0); break;
    }
    case 'reopen': mutate((s) => { s.months[d.key].closed = null; }); toast('Month reopened'); break;
    case 'openModal': ui.modal = { type: d.type, kind: d.kind, id: d.id, mode: d.mode }; render(); break;
    case 'closeModal': if (d.bg && ev.target !== el) break; ui.modal = null; render(); break;
    case 'removeItem': {
      if (!confirm('Remove this? Its past amounts stay in closed months, but it disappears from your plan and balances.')) break;
      mutate((s) => { if (d.kind === 'pot') s.pots = s.pots.filter((x) => x.id !== d.id); else s.commitments = s.commitments.filter((x) => x.id !== d.id); });
      if (ui.draft) delete ui.draft.amounts[d.id]; ui.route = ui.itemBack || 'manage'; render(); toast('Removed'); break;
    }
    case 'period': ui.period = d.p; render(); break;
    case 'mtab': ui.mtab = d.t; render(); break;
    case 'openItem': ui.item = { kind: d.kind, id: d.id }; ui.itemBack = d.back || 'manage'; ui.route = 'item'; ui.modal = null; render(); window.scrollTo(0, 0); break;
    case 'accent': mutate((s) => { s.settings.accent = d.c; }); break;
    case 'openBank': ui.bankId = d.id; ui.bankBack = ui.route === 'pots' ? 'pots' : 'manage'; ui.route = 'bank'; render(); window.scrollTo(0, 0); break;
    case 'archiveBank': mutate((s) => { const b = s.banks.find((x) => x.id === d.id); b.archived = !b.archived; }); ui.route = 'manage'; render(); break;
    case 'fxRefresh': { if (S.fx[d.cur]) S.fx[d.cur].manual = false; refreshFx(true); break; }
    case 'exportJson': download('finance-backup.json', JSON.stringify(S, null, 2), 'application/json'); break;
    case 'exportCsv': exportCsv(); break;
    case 'signOut': store.signOut(); break;
    case 'createHousehold': {
      store.household.create(myName()).then((id) => { mutate((s) => { s.householdId = id; }); connectHousehold(); toast('Household created'); }).catch((e) => { ui.hhError = e?.message || 'Could not create the household.'; render(); }); break;
    }
    case 'makeInvite': store.household.makeInvite(S.householdId).then((c) => { ui.inviteCode = c; render(); }).catch((e) => toast(e?.message || 'Could not make a code')); break;
    case 'leaveHousehold': {
      if (!confirm('Leave the household? You will no longer see the shared accounts, and your partner will no longer see what you pay in.')) break;
      const id = S.householdId; store.household.leave(id).catch(() => {}).finally(() => { mutate((s) => { s.householdId = null; for (const b of s.banks) b.sharedAccountId = null; }); ui.inviteCode = ''; connectHousehold(); }); break;
    }
    case 'removeShared': {
      if (!confirm('Remove this shared account for both of you?')) break;
      saveShared((x) => { x.accounts = x.accounts.filter((a) => a.id !== d.id); x.entries = x.entries.filter((e) => e.accountId !== d.id); });
      mutate((s) => { for (const b of s.banks) if (b.sharedAccountId === d.id) { b.sharedAccountId = null; b.shared = false; } }); ui.modal = null; render(); break;
    }
    case 'clearLocal': if (confirm('Delete all data stored on this device?')) { store.clear(); S = null; ui.route = 'overview'; render(); } break;
    case 'authMode': ui.authMode = ui.authMode === 'in' ? 'up' : 'in'; ui.authError = ''; render(); break;
    case 'reset': {
      const email = $('input[name=email]')?.value.trim(); if (!email) { ui.authError = 'Type your email first, then tap "Forgot password?".'; render(); break; }
      store.reset(email).then(() => toast('Password reset email sent')).catch((e) => { ui.authError = authMsg(e); render(); }); break;
    }
    case 'seed': {
      const t = today(); S = normalize(d.kind === 'demo' ? L.demoState(t) : d.kind === 'usual' ? L.seedState() : L.emptyState());
      S.settings.accent = localStorage.getItem('finapp-accent') || S.settings.accent; store.save(S); ui.route = 'overview'; render();
      if (d.kind !== 'empty') toast(d.kind === 'demo' ? 'Sample data loaded' : 'Structure ready. Plan your first month.');
      break;
    }
  }
}
function authMsg(e) {
  const c = e?.code || '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'Email or password is wrong.';
  if (c.includes('email-already-in-use')) return 'This email already has an account. Try signing in.';
  if (c.includes('weak-password')) return 'Choose a password with at least 6 characters.';
  if (c.includes('invalid-email')) return 'That email address does not look right.';
  if (c.includes('too-many-requests')) return 'Too many attempts. Wait a bit and try again.';
  if (c.includes('network')) return 'No connection. Check your internet and try again.';
  if (c.includes('operation-not-allowed')) return 'Email sign-in is not switched on yet (see SETUP.md, step 2).';
  return e?.message || 'Something went wrong.';
}

function submit(form) {
  const f = new FormData(form); const kind = form.dataset.form;
  if (kind === 'auth') {
    const email = String(f.get('email') || '').trim(), pw = String(f.get('password') || '');
    if (!email || !pw) { ui.authError = 'Enter your email and password.'; render(); return; }
    ui.authError = ''; (ui.authMode === 'up' ? store.signUp(email, pw) : store.signIn(email, pw)).catch((e) => { ui.authError = authMsg(e); render(); });
  } else if (kind === 'itemEdit') {
    const { kind: k, id } = ui.item; const isNew = id === 'new'; const sav = k === 'savings';
    const name = String(f.get('name') || '').trim(); if (!sav && !name) { toast('Give it a name'); return; }
    const num = (n) => { const v = String(f.get(n) ?? '').trim(); return v === '' ? null : L.parseNum(v); };
    const t = L.isoDate(today()); const tomorrow = L.isoDate(new Date(today().getTime() + 86400000));
    const pbNow = balances(); const newId = isNew ? L.uid() : id;
    mutate((s) => {
      let it;
      if (sav) it = s.savings;
      else if (isNew) { it = { id: newId, opening: 0, goal: null, deduct: null }; (k === 'pot' ? s.pots : s.commitments).push(it); }
      else it = (k === 'pot' ? s.pots : s.commitments).find((x) => x.id === id);
      it.bankId = f.get('bankId') || null; it.include = f.get('include') === 'on';
      if (!sav) {
        Object.assign(it, { name, icon: f.get('icon') || it.icon || 'coins', monthly: num('monthly') });
        if (k === 'pot') { it.kind = f.get('kind') || 'save'; it.goal = it.kind === 'spend' ? null : num('goal'); } else it.track = f.get('track') === 'on';
        // recurring charge: when it changes, past charges are folded into the starting balance so history stays put
        const want = f.get('hasDeduct') === 'on' ? { amount: Math.abs(num('dAmount') || 0), day: Math.max(1, Math.min(31, parseInt(f.get('dDay'), 10) || 1)) } : null;
        const had = it.deduct && it.deduct.amount > 0 ? it.deduct : null;
        const same = had && want && had.amount === want.amount && had.day === want.day;
        if (!same) {
          if (had) { it.opening = (it.opening || 0) - L.deductionDates(it, today()).length * had.amount; }
          it.deduct = want && want.amount ? { ...want, since: isNew ? t : (had ? tomorrow : t) } : null;
        }
      }
      // balance: new items start with it; existing ones get a correction if it was changed
      const typed = num('balance');
      if (isNew) it.opening = (it.opening || 0) + (typed || 0) + (it.deduct ? 0 : 0);
      else if (typed !== null) {
        const before = L.potBalances(s, today())[sav ? 'savings' : id] || 0; const diff = L.round2(typed - before);
        if (Math.abs(diff) >= 0.005) s.moves.push({ id: L.uid(), date: t, potId: sav ? 'savings' : id, amount: diff, note: 'Balance corrected' });
      }
      if (isNew && it.deduct && it.deduct.since === t) {
        // a charge due today counts straight away; keep the typed balance as "right now"
        it.opening += L.deductionDates(it, today()).length * it.deduct.amount;
      }
    });
    void pbNow;
    if (isNew && ui.itemBack === 'plan' && ui.draft) { const it = itemOf(k, newId); if (it?.monthly) ui.draft.amounts[newId] = it.monthly; }
    ui.route = ui.itemBack; render(); window.scrollTo(0, 0); toast('Saved');
  } else if (kind === 'move') {
    const v = Math.abs(L.parseNum(f.get('amount'))); if (!v) return; const w = f.get('mode') === 'withdraw';
    mutate((s) => { s.moves.push({ id: L.uid(), date: L.isoDate(today()), potId: f.get('potId'), amount: w ? -v : v, note: String(f.get('note') || '').trim() }); });
    ui.modal = null; render(); toast(w ? 'Withdrawal logged' : 'Money added');
  } else if (kind === 'extra') {
    const v = Math.abs(L.parseNum(f.get('amount'))); const label = String(f.get('label') || '').trim(); if (!v || !label) return;
    ui.closeDraft.extras.push({ id: L.uid(), label, amount: v * Number(f.get('sign')), dest: f.get('dest') }); ui.modal = null; render();
  } else if (kind === 'myname') {
    const n = String(f.get('name') || '').trim().slice(0, 30); mutate((s) => { s.settings.displayName = n; });
    if (S.householdId) store.household.setName(S.householdId, n || 'Me').catch(() => {}); toast('Saved');
  } else if (kind === 'join') {
    const code = String(f.get('code') || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!code) return; ui.hhError = '';
    store.household.join(code, myName()).then((id) => { mutate((s) => { s.householdId = id; }); connectHousehold(); toast('Joined'); })
      .catch((e) => { ui.hhError = (e?.code || '').includes('invalid-code') || (e?.code || '').includes('permission') || (e?.code || '').includes('not-found') ? 'That code did not work. Check it, or ask for a new one.' : (e?.code || '').includes('full') ? 'That household already has two people.' : (e?.message || 'Could not join.'); render(); });
  } else if (kind === 'shacc') {
    const m = ui.modal; const name = String(f.get('name') || '').trim(); if (!name) return;
    const v = { name, icon: f.get('icon') || 'home', type: f.get('type') === 'spend' ? 'spend' : 'save', opening: L.parseNum(f.get('opening')) };
    const nid = m.id === 'new' ? L.uid() : m.id;
    saveShared((x) => { const ex = x.accounts.find((a) => a.id === nid); if (!ex) x.accounts.push({ id: nid, ...v }); else Object.assign(ex, v); }); ui.modal = null; render();
  } else if (kind === 'shmove') {
    const v = Math.abs(L.parseNum(f.get('amount'))); if (!v) return; const w = f.get('mode') === 'withdraw'; const id = ui.modal.id;
    const eid = L.uid(); saveShared((x) => { if (!x.entries.some((e) => e.id === eid)) x.entries.push({ id: eid, accountId: id, date: L.isoDate(today()), amount: w ? -v : v, note: String(f.get('note') || '').trim(), by: myUid() }); }); ui.modal = null; render(); toast(w ? 'Withdrawal logged' : 'Money added');
  } else if (kind === 'bank') {
    const name = String(f.get('name') || '').trim(); if (!name) { toast('Give the bank a name'); return; }
    const cur = (String(f.get('custom') || '').toUpperCase().trim().slice(0, 3)) || f.get('currency') || 'EUR';
    const bal = String(f.get('balance') || '').trim(); const rate = String(f.get('rate') || '').trim(); const type = f.get('type') || 'account';
    const nb = { name, icon: f.get('icon') || 'bank', type, parent: type === 'space' ? (f.get('parent') || null) : null, currency: cur, balance: bal === '' ? null : L.parseNum(bal), rate: rate === '' ? null : L.parseRate(rate), payout: f.get('payout') || 'month', shared: f.get('shared') === 'on', include: f.get('include') === 'on', note: String(f.get('note') || '').trim() };
    const fxr = L.parseRate(f.get('fxrate'));
    mutate((s) => {
      let bk; if (ui.bankId === 'new') { bk = { id: L.uid(), archived: false, ...nb }; s.banks.push(bk); } else { bk = s.banks.find((x) => x.id === ui.bankId); Object.assign(bk, nb); delete bk.separate; }
      const pick = f.get('sharedAccountId'); if (!nb.shared) bk.sharedAccountId = null; else if (pick !== null) bk.sharedAccountId = pick || null;
      if (cur !== 'EUR' && fxr > 0 && fxr !== s.fx[cur]?.rate) s.fx[cur] = { rate: fxr, date: L.isoDate(today()), manual: true };
    });
    ui.route = ui.bankBack || 'manage'; render(); window.scrollTo(0, 0); toast('Account saved'); syncSharedBanks(); if (cur !== 'EUR' && !S.fx[cur]) refreshFx(true);
  }
}

// ---------- events ----------
document.addEventListener('click', (e) => { const el = e.target.closest('[data-act]'); if (el && S !== undefined || el && !user) act(el.dataset.act, el.dataset, el, e); });
document.addEventListener('submit', (e) => { e.preventDefault(); submit(e.target); });
document.addEventListener('input', (e) => {
  const t = e.target; const l = t.dataset?.live;
  if (l === 'plan-salary') { ui.draft.salary = L.parseNum(t.value); planLive(); }
  else if (l === 'plan-amt') { ui.draft.amounts[t.dataset.id] = L.parseNum(t.value); planLive(); }
  else if (l === 'close-left') {
    ui.closeDraft.left[t.dataset.id].left = t.value; const it = trackables().find((x) => x.id === t.dataset.id);
    setText('#spent-' + t.dataset.id, L.fmt((S.months[ui.closeKey].amounts[t.dataset.id] || 0) - L.parseNum(t.value))); $('#moves').innerHTML = closeMoves(); void it;
  } else if (t.closest('#bankForm')) bankLive();
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset?.change === 'salaryDay') { const v = Math.max(1, Math.min(31, parseInt(t.value, 10) || 27)); mutate((s) => { s.settings.salaryDay = v; }); }
  else if (t.name === 'hasDeduct' && t.closest('#itemForm')) { const b = $('#deductBox'); if (b) b.style.display = t.checked ? '' : 'none'; }
  else if (t.closest('#bankForm')) {
    if (t.name === 'currency') { const inc = $('#bankForm input[name=include]'); if (inc) inc.checked = t.value === 'EUR'; }
    bankLive();
  }
});

// ---------- boot ----------
(async function boot() {
  applyAccent();
  store = await createStore({
    onAuth: (u) => { if (u?.error) { toast(u.error); return; } user = u; ui.booted = true; if (!u) { S = undefined; connectHousehold(); } else if (S === undefined && store?.mode !== 'local') render(); render(); },
    onState: (s) => { S = s === undefined ? undefined : (s ? normalize(s) : null); if (ui.booted || store) render(); if (S && !ui.fxDone) { ui.fxDone = true; refreshFx(false); } connectHousehold(); }
  });
  ui.booted = true; connectHousehold(); render();
})();
