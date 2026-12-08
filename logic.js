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
  for (const it of [...s.commitments, ...s.pots]) it.monthly = amounts[it.id] ?? null;
  const nf = s.pots.find((p) => p.name === 'Fun');
  s.pots.push({ id: uid(), name: 'Netflix', icon: 'music', kind: 'save', bankId: nf.bankId, goal: null, opening: 5, monthly: 5, include: true, deduct: { amount: 5, day: 10, since: isoDate(today) } });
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

// Recurring charge on a set day (e.g. Netflix €5 on the 10th). Returns the ISO dates it has already happened on.
export function deductionDates(item, today = new Date()) {
  const d = item?.deduct; if (!d || !(d.amount > 0) || !d.day || !d.since) return [];
  const until = isoDate(today); const out = []; let k = d.since.slice(0, 7); let guard = 0;
  while (k <= until.slice(0, 7) && guard++ < 600) {
    const iso = k + '-' + String(Math.min(d.day, daysInMonth(k))).padStart(2, '0');
    if (iso >= d.since && iso <= until) out.push(iso);
    k = addMonths(k, 1);
  }
  return out;
}
export const isTracked = (s, it) => (s.pots.includes(it) ? it.kind === 'spend' : !!it.track);
const hasDeduct = (it) => !!(it.deduct && it.deduct.amount > 0);

// Balances are derived from: starting balance + confirmed months (once their payday has come) + month-end updates
// + recurring charges + manual changes. Deriving keeps reopening/editing consistent.
// - Saving/investing pots keep what goes in (minus their recurring charge, if any).
// - Spending pots and "track leftover" commitments hold the money until you close the month; then what was spent leaves.
// - Other commitments are paid straight away, unless they have a recurring charge day (then it leaves on that day).
export function potBalances(s, today = new Date()) {
  const act = activeMonth(today, s.settings.salaryDay);
  const bal = { savings: s.savings.opening || 0 };
  const items = [...s.commitments, ...s.pots];
  for (const it of items) bal[it.id] = it.opening || 0;
  for (const key of Object.keys(s.months).sort()) {
    if (key > act) continue;
    const m = s.months[key]; const c = computeMonth(s, key);
    bal.savings += c.savings;
    for (const it of items) {
      const amt = m.amounts?.[it.id] || 0;
      bal[it.id] += amt;
      if (isTracked(s, it)) {
        if (m.closed) {
          const l = m.closed.left?.[it.id]; const left = l?.left || 0;
          bal[it.id] -= amt - left; // what was spent
          if (l && l.dest && l.dest !== 'keep') { bal[it.id] -= left; if (bal[l.dest] !== undefined) bal[l.dest] += left; }
        }
      } else if (!s.pots.includes(it) && !hasDeduct(it)) bal[it.id] -= amt; // paid straight away
    }
    for (const x of m.closed?.extras || []) if (bal[x.dest] !== undefined) bal[x.dest] += x.amount || 0;
  }
  for (const it of items) if (hasDeduct(it)) bal[it.id] -= deductionDates(it, today).length * it.deduct.amount;
  for (const mv of s.moves) if (bal[mv.potId] !== undefined) bal[mv.potId] += mv.amount || 0;
  for (const k of Object.keys(bal)) bal[k] = round2(bal[k]);
  return bal;
}

// Default amounts for a month plan: each item's own default, otherwise last month's amount.
export function planDefaults(s, key) {
  const prev = latestAmountsBefore(s, key); const amounts = {};
  for (const it of [...s.commitments, ...s.pots]) {
    const v = it.monthly !== null && it.monthly !== undefined && it.monthly !== '' ? Number(it.monthly) : prev.amounts[it.id];
    if (v) amounts[it.id] = v;
  }
  return { salary: prev.salary || s.settings.salary || 0, amounts };
}

// Total wealth. Counts per account: the pots/commitments you include, plus money in the account that no pot holds
// (only known when you type the account's real balance). An account switched off counts nothing.
export function wealth(s, today = new Date(), pb = potBalances(s, today)) {
  const inc = (o) => o?.include !== false;
  const items = [...s.commitments, ...s.pots];
  const partsOf = (bankId) => {
    const p = items.filter((i) => i.bankId === bankId).map((i) => ({ id: i.id, name: i.name, icon: i.icon, bal: pb[i.id] || 0, include: inc(i) }));
    if (s.savings.bankId === bankId) p.push({ id: 'savings', name: 'Savings', icon: 'coins', bal: pb.savings || 0, include: inc(s.savings) });
    return p.filter((x) => Math.abs(x.bal) > 0.004 || x.id === 'savings');
  };
  const rows = []; let total = 0, excluded = 0;
  const active = s.banks.filter((b) => !b.archived);
  for (const b of active) {
    const parts = partsOf(b.id); const itemsSum = parts.reduce((t, p) => t + p.bal, 0);
    const manual = b.balance !== null && b.balance !== undefined && b.balance !== '';
    const eurManual = manual ? toEUR(s, Number(b.balance), b.currency) : null;
    if (manual && eurManual === null) { rows.push({ bank: b, eur: null, counted: 0, included: inc(b), unassigned: 0, parts, noRate: true }); continue; }
    const actual = manual ? eurManual : itemsSum; const unassigned = manual ? eurManual - itemsSum : 0;
    const counted = inc(b) ? unassigned + parts.filter((p) => p.include).reduce((t, p) => t + p.bal, 0) : 0;
    total += counted; excluded += actual - counted;
    rows.push({ bank: b, eur: round2(actual), counted: round2(counted), included: inc(b), unassigned: round2(unassigned), parts });
  }
  const homeless = items.filter((i) => !active.some((b) => b.id === i.bankId)).map((i) => ({ id: i.id, name: i.name, icon: i.icon, bal: pb[i.id] || 0, include: inc(i) }));
  if (!active.some((b) => b.id === s.savings.bankId)) homeless.push({ id: 'savings', name: 'Savings', icon: 'coins', bal: pb.savings || 0, include: inc(s.savings) });
  const loose = homeless.filter((x) => Math.abs(x.bal) > 0.004);
  if (loose.length) {
    const counted = loose.filter((p) => p.include).reduce((t, p) => t + p.bal, 0); const actual = loose.reduce((t, p) => t + p.bal, 0);
    total += counted; excluded += actual - counted;
    rows.push({ bank: { id: null, name: 'No account', icon: 'wallet', currency: 'EUR' }, eur: round2(actual), counted: round2(counted), included: true, unassigned: 0, parts: loose });
  }
  return { total: round2(total), excluded: round2(excluded), rows };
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
  for (const p of [...s.pots, ...s.commitments]) if (p.bankId === bank.id) t += pb[p.id] || 0;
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
export function summarize(s, key, today = new Date()) {
  const m = s.months[key];
  if (!m) return null;
  const charged = s.pots.reduce((t, p) => t + deductionDates(p, today).filter((d) => d.startsWith(key)).length * (p.deduct?.amount || 0), 0);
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
  if (charged) split.push({ label: 'Recurring charges', amount: charged, kept: false });
  return { key, closed: !!m.closed, salary: c.salary, spent: commitSpent + funSpent + charged, funPlanned, funSpent, saved, invested, split };
}
export function sumSummaries(list) {
  const out = { salary: 0, spent: 0, funPlanned: 0, funSpent: 0, saved: 0, invested: 0, split: [] };
  const idx = {};
  for (const x of list) {
    for (const k of ['salary', 'spent', 'funPlanned', 'funSpent', 'saved', 'invested']) out[k] += x[k] || 0;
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
    per[uid] = Object.entries(byMonth).reduce((t, [k, x]) => t + (k <= activeKey ? x.amt || 0 : 0), 0);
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
