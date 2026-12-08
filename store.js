// Storage + login + household sharing.
// Cloud mode = Firebase (email/password + Firestore). Local mode = localStorage (preview and tests only).
import { firebaseConfig } from './config.js?v=3';
import { newCode } from './logic.js?v=3';

const FB = 'https://www.gstatic.com/firebasejs/11.0.2/';
const LOCAL_KEY = 'finapp-local-v1';
const LOCAL_H = 'finapp-household-local';
export const isConfigured = () => !!firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('PASTE');
const clean = (o) => JSON.parse(JSON.stringify(o));

// ---------- local fake of the household backend (one browser, switchable identity; used for previews and tests) ----------
function localHousehold() {
  const subs = new Set();
  const load = () => { try { return JSON.parse(localStorage.getItem(LOCAL_H)) || { households: {}, shared: {}, members: {}, invites: {} }; } catch (e) { return { households: {}, shared: {}, members: {}, invites: {} }; } };
  const save = (d) => { localStorage.setItem(LOCAL_H, JSON.stringify(d)); subs.forEach((f) => f()); };
  const uid = () => localStorage.getItem('finapp-local-uid') || 'local-user';
  return {
    uid,
    async create(name) { const d = load(); const hid = 'h' + newCode(6); d.households[hid] = { members: [uid()], names: { [uid()]: name } }; d.shared[hid] = { accounts: [], entries: [] }; d.members[hid] = {}; save(d); return hid; },
    async makeInvite(hid) { const d = load(); const code = newCode(); d.invites[code] = { hid, createdBy: uid() }; save(d); return code; },
    async join(code, name) {
      const d = load(); const inv = d.invites[code]; if (!inv) throw { code: 'app/invalid-code' };
      const h = d.households[inv.hid]; if (h.members.length >= 2 && !h.members.includes(uid())) throw { code: 'app/household-full' };
      if (!h.members.includes(uid())) h.members.push(uid()); h.names[uid()] = name; delete d.invites[code]; save(d); return inv.hid;
    },
    async leave(hid) { const d = load(); const h = d.households[hid]; if (!h) return; h.members = h.members.filter((x) => x !== uid()); delete h.names[uid()]; delete d.members[hid]?.[uid()]; save(d); },
    async setName(hid, name) { const d = load(); if (d.households[hid]) { d.households[hid].names[uid()] = name; save(d); } },
    async updateShared(hid, fn) { const d = load(); const cur = d.shared[hid] || { accounts: [], entries: [] }; fn(cur); d.shared[hid] = clean(cur); save(d); },
    async saveContrib(hid, contrib) { const d = load(); d.members[hid] ||= {}; d.members[hid][uid()] = { contrib: clean(contrib) }; save(d); },
    subscribe(hid, cb) {
      const fire = () => { const d = load(); const h = d.households[hid]; if (!h || !h.members.includes(uid())) { cb.onGone?.(); return; } cb.onHousehold(h); cb.onShared(d.shared[hid] || { accounts: [], entries: [] }); cb.onMembers(d.members[hid] || {}); };
      subs.add(fire); fire(); return () => subs.delete(fire);
    }
  };
}

export async function createStore({ onState, onAuth }) {
  if (!isConfigured()) {
    const api = {
      mode: 'local',
      async signIn() {}, async signUp() {}, async reset() {}, async signOut() {},
      save(state) { localStorage.setItem(LOCAL_KEY, JSON.stringify(state)); },
      clear() { localStorage.removeItem(LOCAL_KEY); },
      household: localHousehold()
    };
    onAuth({ email: 'Local preview' });
    const raw = localStorage.getItem(LOCAL_KEY);
    onState(raw ? JSON.parse(raw) : null);
    return api;
  }

  const [{ initializeApp }, auth, fs] = await Promise.all([
    import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const a = auth.getAuth(app);
  try { await auth.setPersistence(a, auth.browserLocalPersistence); } catch (e) { /* default persistence is fine */ }
  const db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) });
  let unsub = null, timer = null, ref = null, lastJson = '';
  const me = () => a.currentUser?.uid;
  const hdoc = (hid) => fs.doc(db, 'households', hid);

  auth.onAuthStateChanged(a, (user) => {
    if (unsub) { unsub(); unsub = null; }
    if (!user) { ref = null; onAuth(null); onState(undefined); return; }
    onAuth({ email: user.email, uid: user.uid });
    ref = fs.doc(db, 'users', user.uid, 'app', 'state');
    unsub = fs.onSnapshot(ref, (snap) => {
      if (snap.metadata.hasPendingWrites) return; // our own edit echoing back
      const data = snap.exists() ? snap.data() : null;
      const json = JSON.stringify(data);
      if (json === lastJson) return; // identical to what we already have
      lastJson = json;
      onState(data);
    }, (err) => onAuth({ error: err.message }));
  });

  const household = {
    uid: me,
    async create(name) {
      const hid = fs.doc(fs.collection(db, 'households')).id;
      await fs.setDoc(hdoc(hid), { members: [me()], names: { [me()]: name }, createdAt: Date.now() });
      await fs.setDoc(fs.doc(db, 'households', hid, 'shared', 'state'), { accounts: [], entries: [] });
      return hid;
    },
    async makeInvite(hid) { const code = newCode(); await fs.setDoc(fs.doc(db, 'invites', code), { hid, createdBy: me(), at: Date.now() }); return code; },
    async join(code, name) {
      const invRef = fs.doc(db, 'invites', code);
      const inv = await fs.getDoc(invRef); if (!inv.exists()) throw { code: 'app/invalid-code' };
      const hid = inv.data().hid;
      await fs.updateDoc(hdoc(hid), { members: fs.arrayUnion(me()), joinCode: code, ['names.' + me()]: name });
      try { await fs.updateDoc(hdoc(hid), { joinCode: fs.deleteField() }); await fs.deleteDoc(invRef); } catch (e) { /* cleanup is best effort */ }
      return hid;
    },
    async leave(hid) {
      try { await fs.deleteDoc(fs.doc(db, 'households', hid, 'members', me())); } catch (e) { /* nothing to delete */ }
      await fs.updateDoc(hdoc(hid), { members: fs.arrayRemove(me()), ['names.' + me()]: fs.deleteField() });
    },
    setName: (hid, name) => fs.updateDoc(hdoc(hid), { ['names.' + me()]: name }),
    // Read-modify-write in a transaction, so two people editing at once never overwrite each other.
    updateShared: (hid, fn) => fs.runTransaction(db, async (tx) => {
      const r = fs.doc(db, 'households', hid, 'shared', 'state'); const snap = await tx.get(r);
      const cur = snap.exists() ? snap.data() : { accounts: [], entries: [] }; cur.accounts ||= []; cur.entries ||= [];
      fn(cur); tx.set(r, clean(cur));
    }),
    saveContrib: (hid, contrib) => fs.setDoc(fs.doc(db, 'households', hid, 'members', me()), { contrib: clean(contrib), updated: Date.now() }),
    subscribe(hid, cb) {
      const off = [
        fs.onSnapshot(hdoc(hid), (s) => { const d = s.exists() ? s.data() : null; if (!d || !d.members.includes(me())) cb.onGone?.(); else cb.onHousehold(d); }, (e) => cb.onError?.(e)),
        fs.onSnapshot(fs.doc(db, 'households', hid, 'shared', 'state'), (s) => cb.onShared(s.exists() ? s.data() : { accounts: [], entries: [] }), (e) => cb.onError?.(e)),
        fs.onSnapshot(fs.collection(db, 'households', hid, 'members'), (s) => { const m = {}; s.forEach((d) => { m[d.id] = d.data(); }); cb.onMembers(m); }, (e) => cb.onError?.(e))
      ];
      return () => off.forEach((f) => f());
    }
  };

  return {
    mode: 'cloud', household,
    signIn: (e, p) => auth.signInWithEmailAndPassword(a, e, p),
    signUp: (e, p) => auth.createUserWithEmailAndPassword(a, e, p),
    reset: (e) => auth.sendPasswordResetEmail(a, e),
    signOut: () => auth.signOut(a),
    save(state) {
      if (!ref) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const data = clean(state);
        if (JSON.stringify(data) === lastJson) return;
        lastJson = JSON.stringify(data);
        fs.setDoc(ref, data).catch((e) => onAuth({ error: e.message }));
      }, 400);
    }
  };
}
