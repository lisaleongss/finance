// Storage + login. Cloud mode = Firebase (email/password + Firestore). Local mode = localStorage (preview only).
import { firebaseConfig } from './config.js';

const FB = 'https://www.gstatic.com/firebasejs/11.0.2/';
const LOCAL_KEY = 'finapp-local-v1';
export const isConfigured = () => !!firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('PASTE');
const clean = (o) => JSON.parse(JSON.stringify(o));

export async function createStore({ onState, onAuth }) {
  if (!isConfigured()) {
    const api = {
      mode: 'local',
      async signIn() {}, async signUp() {}, async reset() {}, async signOut() {},
      save(state) { localStorage.setItem(LOCAL_KEY, JSON.stringify(state)); },
      clear() { localStorage.removeItem(LOCAL_KEY); }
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
  const db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) });
  let unsub = null, timer = null, ref = null, lastJson = '';

  auth.onAuthStateChanged(a, (user) => {
    if (unsub) { unsub(); unsub = null; }
    if (!user) { ref = null; onAuth(null); onState(undefined); return; }
    onAuth({ email: user.email });
    ref = fs.doc(db, 'users', user.uid, 'app', 'state');
    unsub = fs.onSnapshot(ref, (snap) => {
      if (snap.metadata.hasPendingWrites) return; // our own edit echoing back
      const data = snap.exists() ? snap.data() : null;
      const json = JSON.stringify(data);
      if (json === lastJson) return; // identical to what we already have (our own save confirmed)
      lastJson = json;
      onState(data);
    }, (err) => onAuth({ error: err.message }));
  });

  return {
    mode: 'cloud',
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
