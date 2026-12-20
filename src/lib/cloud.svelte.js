import { firebaseConfig } from './firebase-config.js';
import { app, setProgress, useAccount } from './store.svelte.js';
import { merge, same } from './progress.js';

let A, auth;

// #region START
export const startCloud = async () => {
  if (!firebaseConfig.apiKey) return;
  app.cloud = 'wait';
  try {
    const [{ initializeApp }, authLib, F] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    A = authLib;
    const fb = initializeApp(firebaseConfig), db = F.getFirestore(fb);
    auth = A.getAuth(fb);
    auth.languageCode = 'vi';
    let stop = null;
    A.onAuthStateChanged(auth, (u) => {
      stop?.(); stop = null;
      app.reviewer = false;
      app.user = u && { uid: u.uid, email: u.email };
      if (!u) { useAccount(null, null); app.cloud = 'out'; return; }
      const me = F.doc(db, 'users', u.uid);
      const send = () => F.setDoc(me, $state.snapshot(app.p)).catch(() => { if (app.user?.uid === u.uid) app.cloud = 'error'; });
      app.cloud = 'wait';
      useAccount(u.uid, send);
      // [en]: REVIEW RIGHT IS GIVEN ONLY IN THE FIREBASE CONSOLE
      // [vn]: QUYỀN KIỂM DUYỆT CHỈ CẤP TRONG TRANG QUẢN TRỊ FIREBASE
      F.getDoc(F.doc(db, 'roles', u.uid)).then((d) => { if (app.user?.uid === u.uid) app.reviewer = d.data()?.reviewer === true; }).catch(() => {});
      // [en]: LIVE SYNC: MERGE THE CLOUD COPY, SEND BACK ONLY WHAT IT LACKS
      // [vn]: ĐỒNG BỘ TRỰC TIẾP: GỘP BẢN TRÊN MẠNG, CHỈ GỬI PHẦN CÒN THIẾU
      stop = F.onSnapshot(me, (s) => {
        if (s.metadata.fromCache && !s.exists()) return;
        const all = merge(s.data(), app.p);
        if (!same(all, app.p)) setProgress(all);
        if (!same(all, s.data())) send();
        app.cloud = 'ok';
      }, () => { app.cloud = 'error'; });
    });
  } catch { app.cloud = 'error'; }
};
// #endregion

// #region SIGN IN
const TEXT = {
  'auth/invalid-credential': 'Email hoặc mật khẩu chưa đúng.',
  'auth/email-already-in-use': 'Email này đã có tài khoản. Hãy đăng nhập.',
  'auth/weak-password': 'Mật khẩu cần ít nhất 6 ký tự.',
  'auth/invalid-email': 'Email chưa đúng dạng.',
  'auth/popup-closed-by-user': 'Cửa sổ đăng nhập đã đóng.',
  'auth/popup-blocked': 'Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép rồi thử lại.',
  'auth/network-request-failed': 'Không có mạng. Hãy thử lại.',
  'auth/unauthorized-domain': 'Địa chỉ web này chưa được thêm vào Firebase (Authorized domains).',
  'auth/operation-not-allowed': 'Kiểu đăng nhập này chưa được bật trong Firebase.',
  'auth/too-many-requests': 'Thử quá nhiều lần. Hãy đợi vài phút.'
};
const run = async (job) => { try { await job(); return ''; } catch (e) { return TEXT[e.code] ?? `Không đăng nhập được (${e.code ?? e.message}).`; } };
export const google = () => run(() => A.signInWithPopup(auth, new A.GoogleAuthProvider()));
export const signIn = (e, p) => run(() => A.signInWithEmailAndPassword(auth, e, p));
export const signUp = (e, p) => run(() => A.createUserWithEmailAndPassword(auth, e, p));
export const forgot = (e) => run(() => A.sendPasswordResetEmail(auth, e));
export const signOut = () => run(() => A.signOut(auth));
// #endregion
