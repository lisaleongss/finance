// Pure logic for the finance app. No DOM, no network: runs in the browser and in node tests.
export const DEFAULT_ACCENT = '#5EE6A8';
export const uid = () => Math.random().toString(36).slice(2, 9);

// ---------- numbers ----------
export function parseNum(s) {
  if (typeof s === 'number') return isFinite(s) ? s : 0;
  let t = String(s ?? '').replace(/[^\d.,\-]/g, '');
  if (!t) return 0;
  const neg = t.includes('-');
  t = t.replace(/-/g, '');
  const lc = t.lastIndexOf(','), ld = t.lastIndexOf('.');
  if (lc > -1 && ld > -1) {
    const dec = lc > ld ? ',' : '.';
    const th = dec === ',' ? '.' : ',';
    t = t.split(th).join('').replace(dec, '.');
  } else if (lc > -1 || ld > -1) {
    const sep = lc > -1 ? ',' : '.';
    const parts = t.split(sep);
    const multi = parts.length > 2;
    const threeAfter = parts.length === 2 && parts[1].length === 3 && parts[0] !== '0' && parts[0] !== '' && parts[0].length <= 3;
    t = (multi || threeAfter) ? parts.join('') : parts.join('.');
  }
  const v = parseFloat(t);
  return isNaN(v) ? 0 : (neg ? -v : v);
}
export const parseRate = (s) => { const v = parseFloat(String(s ?? '').replace(',', '.').replace(/[^\d.\-]/g, '')); return isNaN(v) ? 0 : v; };
const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const SYMBOLS = { EUR: '€', MYR: 'RM', USD: '$', GBP: '£', SGD: 'S$' };
export const symbol = (cur) => SYMBOLS[cur] || cur;
export function fmt(v, cur = 'EUR', dec = 0) {
  const s = symbol(cur);
  const n = (dec ? nf2 : nf0).format(Math.abs(dec ? v : Math.round(v)));
  const sp = s.length > 1 ? ' ' : '';
  return (v < 0 && Math.round(Math.abs(v) * 100) > 0 ? '−' : '') + s + sp + n;
}
export const fmtSigned = (v, cur = 'EUR', dec = 0) => (v > 0 ? '+' : '') + fmt(v, cur, dec);
export const round2 = (v) => Math.round(v * 100) / 100;

// ---------- months ----------
export const monthKeyOf = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
export function addMonths(key, n) {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return monthKeyOf(d);
}
export function monthLabel(key, short = false) {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', short ? { month: 'short' } : { month: 'long', year: 'numeric' });
}
export const daysInMonth = (key) => { const [y, m] = key.split('-').map(Number); return new Date(y, m, 0).getDate(); };
// On/after payday you are already living in the next month's plan.
export function activeMonth(today, salaryDay) {
  const k = monthKeyOf(today);
  return today.getDate() >= salaryDay ? addMonths(k, 1) : k;
}
export function nextPayday(today, salaryDay) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const mk = (y, m) => new Date(y, m, Math.min(salaryDay, new Date(y, m + 1, 0).getDate()));
  let d = mk(start.getFullYear(), start.getMonth());
  if (d < start) d = mk(start.getFullYear(), start.getMonth() + 1);
  return d;
}
export const isoDate = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

// ---------- state ----------
export function emptyState() {
  return { v: 1, settings: { accent: DEFAULT_ACCENT, salaryDay: 27 }, banks: [], commitments: [], pots: [], savings: { bankId: null, opening: 0 }, months: {}, moves: [], fx: {} };
}
export function seedState() {
  const s = emptyState();
  const bank = (name, icon, type = 'account') => ({ id: uid(), name, icon, type, parent: null, currency: 'EUR', balance: null, rate: null, payout: 'month', shared: false, note: '', archived: false, separate: false });
  const main = bank('Main account', 'bank'), shared = bank('Shared account', 'users'), save = bank('Savings account', 'coins'), inv = bank('Investment account', 'trend', 'invest');
  shared.shared = true;
  s.banks = [main, shared, save, inv];
  s.commitments = [
    { id: uid(), name: 'Rent + groceries', icon: 'home', bankId: shared.id, track: true },
    { id: uid(), name: 'Insurance', icon: 'umbrella', bankId: main.id, track: false },
    { id: uid(), name: 'Deutschlandticket', icon: 'train', bankId: main.id, track: false },
    { id: uid(), name: 'Mum', icon: 'heart', bankId: main.id, track: false }
  ];
  s.pots = [
    { id: uid(), name: 'Fun', icon: 'spark', kind: 'spend', bankId: main.id, goal: null, opening: 0 },
    { id: uid(), name: 'Investments', icon: 'trend', kind: 'invest', bankId: inv.id, goal: null, opening: 0 },
    { id: uid(), name: 'Emergency fund', icon: 'shield', kind: 'save', bankId: save.id, goal: null, opening: 0 },
    { id: uid(), name: 'Holiday', icon: 'sun', kind: 'save', bankId: save.id, goal: null, opening: 0 },
    { id: uid(), name: 'Future house', icon: 'house', kind: 'save', bankId: save.id, goal: null, opening: 0 }
  ];
  s.savings.bankId = save.id;
  return s;
}
const potByName = (s, n) => s.pots.find((p) => p.name === n);
const comByName = (s, n) => s.commitments.find((c) => c.name === n);
export function demoState(today = new Date()) {
  const s = seedState();
  const set = (o, k, v) => { o[k] = v; };
  potByName(s, 'Emergency fund').goal = 6000; potByName(s, 'Holiday').goal = 2000; potByName(s, 'Future house').goal = 30000;
  potByName(s, 'Emergency fund').opening = 4050; potByName(s, 'Holiday').opening = 1200; potByName(s, 'Future house').opening = 8300; potByName(s, 'Investments').opening = 4800; s.savings.opening = 2700;
  const my = { id: uid(), name: 'Malaysia account', icon: 'globe', type: 'account', parent: null, currency: 'MYR', balance: 12500, rate: 2.6, payout: 'month', shared: false, note: 'Savings from working in KL', archived: false, separate: true };
  s.banks.push(my);
  s.fx = { MYR: { rate: 4.9, date: isoDate(today), manual: true } };
  const amounts = {};
  const a = (list, name, v) => { const x = list.find((i) => i.name === name); amounts[x.id] = v; };
  a(s.commitments, 'Rent + groceries', 1100); a(s.commitments, 'Insurance', 120); a(s.commitments, 'Deutschlandticket', 63); a(s.commitments, 'Mum', 200);
  a(s.pots, 'Fun', 350); a(s.pots, 'Investments', 400); a(s.pots, 'Emergency fund', 150); a(s.pots, 'Holiday', 150); a(s.pots, 'Future house', 300);
  const k = activeMonth(today, s.settings.salaryDay);
  s.months[addMonths(k, -1)] = { salary: 3200, amounts: { ...amounts }, closed: { at: isoDate(today), left: {}, extras: [] } };
  s.months[k] = { salary: 3200, amounts: { ...amounts }, closed: null };
  return s;
}

export function computeMonth(s, key, amountsOverride, salaryOverride) {
  const m = s.months[key] || { salary: 0, amounts: {} };
  const am = amountsOverride || m.amounts || {};
  const salary = salaryOverride ?? m.salary ?? 0;
  const commitTotal = s.commitments.reduce((t, c) => t + (am[c.id] || 0), 0);
  const potTotal = s.pots.reduce((t, p) => t + (am[p.id] || 0), 0);
  const afterCommit = salary - commitTotal;
  const savings = afterCommit - potTotal;
  return { salary, commitTotal, potTotal, afterCommit, savings, over: savings < 0 };
}

// Balances are always derived from opening balances + closed months + manual moves, so reopening/editing stays consistent.
export function potBalances(s) {
  const bal = { savings: s.savings.opening || 0 };
  for (const p of s.pots) if (p.kind !== 'spend') bal[p.id] = p.opening || 0;
  for (const key of Object.keys(s.months).sort()) {
    const m = s.months[key];
    if (!m.closed) continue;
    const c = computeMonth(s, key);
    for (const p of s.pots) if (p.kind !== 'spend') bal[p.id] += m.amounts[p.id] || 0;
    bal.savings += c.savings;
    for (const e of Object.values(m.closed.left || {})) if (e.dest && e.dest !== 'keep' && bal[e.dest] !== undefined) bal[e.dest] += e.left || 0;
    for (const x of m.closed.extras || []) if (bal[x.dest] !== undefined) bal[x.dest] += x.amount || 0;
  }
  for (const mv of s.moves) if (bal[mv.potId] !== undefined) bal[mv.potId] += mv.amount || 0;
  return bal;
}

export function paydayKeys(s, today) {
  const act = activeMonth(today, s.settings.salaryDay);
  const planned = Object.keys(s.months).sort();
  if (!planned.length) return { closeKey: null, planKey: act };
  const unclosed = planned.filter((k) => !s.months[k].closed);
  if (unclosed.length) return { closeKey: unclosed[0], planKey: addMonths(unclosed[0], 1) };
  return { closeKey: null, planKey: addMonths(planned[planned.length - 1], 1) };
}
export function latestAmountsBefore(s, key) {
  const earlier = Object.keys(s.months).filter((k) => k < key).sort();
  const src = earlier.length ? s.months[earlier[earlier.length - 1]] : null;
  return src ? { salary: src.salary || 0, amounts: { ...src.amounts } } : { salary: 0, amounts: {} };
}

// ---------- fx ----------
export function toEUR(s, amount, cur) {
  if (!cur || cur === 'EUR') return amount;
  const r = s.fx?.[cur]?.rate;
  return r ? amount / r : null;
}
export function bankBalance(s, bank, pb = potBalances(s)) {
  if (bank.balance !== null && bank.balance !== undefined) return bank.balance;
  let t = 0;
  for (const p of s.pots) if (p.kind !== 'spend' && p.bankId === bank.id) t += pb[p.id] || 0;
  if (s.savings.bankId === bank.id) t += pb.savings || 0;
  return t;
}

// ---------- interest ----------
export function interestEstimate(balance, ratePct, payout, today) {
  const y = today.getFullYear(), m = today.getMonth();
  let start, end;
  if (payout === 'quarter') { const q = Math.floor(m / 3) * 3; start = new Date(y, q, 1); end = new Date(y, q + 3, 0); }
  else { start = new Date(y, m, 1); end = new Date(y, m + 1, 0); }
  const days = Math.round((end - start) / 86400000) + 1;
  const yearDays = ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0) ? 366 : 365;
  const amount = balance * (ratePct / 100) * days / yearDays;
  return { days, amount, perYear: balance * ratePct / 100, end, yearDays };
}

// ---------- overview ----------
export function summarize(s, key) {
  const m = s.months[key];
  if (!m) return null;
  const c = computeMonth(s, key);
  const left = m.closed?.left || {};
  const leftOf = (id) => left[id]?.left || 0;
  const commitSpent = s.commitments.reduce((t, x) => t + (m.amounts[x.id] || 0) - leftOf(x.id), 0);
  const spendPots = s.pots.filter((p) => p.kind === 'spend');
  const funPlanned = spendPots.reduce((t, p) => t + (m.amounts[p.id] || 0), 0);
  const funSpent = spendPots.reduce((t, p) => t + (m.amounts[p.id] || 0) - leftOf(p.id), 0);
  const savePots = s.pots.filter((p) => p.kind === 'save');
  const investPots = s.pots.filter((p) => p.kind === 'invest');
  const isSh = (d) => typeof d === 'string' && d.startsWith('sh:');
  const moved = Object.values(left).reduce((t, e) => t + (e.dest && e.dest !== 'keep' && !isSh(e.dest) ? e.left || 0 : 0), 0);
  const toShared = Object.values(left).reduce((t, e) => t + (isSh(e.dest) ? e.left || 0 : 0), 0);
  const saved = savePots.reduce((t, p) => t + (m.amounts[p.id] || 0), 0) + c.savings + moved + toShared;
  const invested = investPots.reduce((t, p) => t + (m.amounts[p.id] || 0), 0);
  const split = [{ label: 'Commitments', amount: commitSpent, kept: false }];
  for (const p of spendPots) split.push({ label: p.name, amount: (m.amounts[p.id] || 0) - leftOf(p.id), kept: false });
  for (const p of [...investPots, ...savePots]) split.push({ label: p.name, amount: m.amounts[p.id] || 0, kept: true });
  split.push({ label: 'Savings', amount: c.savings + moved, kept: true });
  if (toShared) split.push({ label: 'Shared accounts', amount: toShared, kept: true });
  return { key, closed: !!m.closed, salary: c.salary, spent: commitSpent + funSpent, funPlanned, funSpent, saved, invested, split };
}
export function sumSummaries(list) {
  const out = { salary: 0, spent: 0, funPlanned: 0, funSpent: 0, saved: 0, invested: 0, split: [] };
  const idx = {};
  for (const x of list) {
    for (const k of ['salary', 'spent', 'funPlanned', 'funSpent', 'saved', 'invested']) out[k] += x[k];
    for (const r of x.split) { if (!idx[r.label]) { idx[r.label] = { label: r.label, amount: 0, kept: r.kept }; out.split.push(idx[r.label]); } idx[r.label].amount += r.amount; }
  }
  return out;
}

// ---------- sharing ----------
// What this person puts into each shared account, per month, derived from their own plan.
// Items whose bank is linked to a shared account count in full, minus leftover moved elsewhere,
// plus leftover moved *into* a shared account ("sh:<id>").
export function computeContrib(s) {
  const out = {};
  const add = (acc, key, amt, closed) => { out[acc] ??= {}; out[acc][key] ??= { amt: 0, closed }; out[acc][key].amt += amt; };
  const linked = (bankId) => s.banks.find((b) => b.id === bankId)?.sharedAccountId || null;
  for (const [key, m] of Object.entries(s.months)) {
    const closed = !!m.closed;
    for (const it of [...s.commitments, ...s.pots]) {
      const acc = linked(it.bankId); if (!acc) continue;
      let amt = m.amounts[it.id] || 0;
      const l = m.closed?.left?.[it.id];
      if (l && l.dest && l.dest !== 'keep') amt -= l.left || 0;
      add(acc, key, amt, closed);
    }
    for (const l of Object.values(m.closed?.left || {})) if (typeof l.dest === 'string' && l.dest.startsWith('sh:')) add(l.dest.slice(3), key, l.left || 0, true);
    for (const x of m.closed?.extras || []) if (typeof x.dest === 'string' && x.dest.startsWith('sh:')) add(x.dest.slice(3), key, x.amount || 0, true);
  }
  for (const a of Object.keys(out)) for (const k of Object.keys(out[a])) out[a][k].amt = round2(out[a][k].amt);
  return out;
}
// members: { [uid]: { contrib } }, entries: [{accountId, amount}], returns what the Together section shows.
export function sharedSummary(acc, members, entries, activeKey) {
  const per = {}, month = {};
  for (const [uid, md] of Object.entries(members || {})) {
    const byMonth = md?.contrib?.[acc.id] || {};
    per[uid] = Object.values(byMonth).reduce((t, x) => t + (x.closed ? x.amt : 0), 0);
    month[uid] = byMonth[activeKey]?.amt || 0;
  }
  const ledger = (entries || []).filter((e) => e.accountId === acc.id).reduce((t, e) => t + (e.amount || 0), 0);
  const contributed = Object.values(per).reduce((a, b) => a + b, 0);
  return { per, month, monthTotal: Object.values(month).reduce((a, b) => a + b, 0), ledger, contributed, balance: (acc.opening || 0) + contributed + ledger };
}
export const newCode = (len = 8) => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let out = '';
  const buf = new Uint32Array(len); (globalThis.crypto || { getRandomValues: (b) => b.forEach((_, i) => { b[i] = Math.floor(Math.random() * 4294967296); }) }).getRandomValues(buf);
  for (const n of buf) out += alphabet[n % alphabet.length];
  return out;
};
