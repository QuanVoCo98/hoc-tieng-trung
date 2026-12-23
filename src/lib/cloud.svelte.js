import { firebaseConfig } from './firebase-config.js';
import { app, mine, setProgress, useAccount } from './store.svelte.js';
import { merge, same, unwrap, wrap } from './progress.js';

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
    let stop = null, stopNotes = null, shared = null;
    A.onAuthStateChanged(auth, (u) => {
      stop?.(); stopNotes?.(); stop = stopNotes = shared = null;
      app.reviewer = false; app.notes = []; app.shared = true;
      app.user = u && { uid: u.uid, email: u.email };
      if (!u) { useAccount(null, null); app.cloud = 'out'; return; }
      const me = F.doc(db, 'users', u.uid);
      // [en]: ADMINS SEE EACH OTHER'S REMARKS. SENT AS ONE TEXT, ONLY WHEN THE CLOUD COPY DIFFERS
      // [vn]: CÁC ADMIN XEM ĐƯỢC GÓP Ý CỦA NHAU. GỬI DẠNG MỘT CHUỖI, CHỈ KHI BẢN TRÊN MẠNG KHÁC
      const share = () => {
        const { checks } = mine();
        if (!shared || !app.shared || app.cloud !== 'ok' || same({ checks: shared }, { checks })) return;
        F.setDoc(F.doc(db, 'feedback', u.uid), { name: u.email ?? '', data: JSON.stringify(checks) }).catch(() => { if (app.user?.uid === u.uid) app.shared = false; });
      };
      const send = () => { share(); return F.setDoc(me, wrap(mine())).catch(() => { if (app.user?.uid === u.uid) app.cloud = 'error'; }); };
      app.cloud = 'wait';
      useAccount(u.uid, send);
      // [en]: ADMIN RIGHT IS GIVEN ONLY IN THE FIREBASE CONSOLE
      // [vn]: QUYỀN ADMIN CHỈ CẤP TRONG TRANG QUẢN TRỊ FIREBASE
      F.getDoc(F.doc(db, 'roles', u.uid)).then((d) => {
        if (app.user?.uid !== u.uid || d.data()?.admin !== true) return;
        app.reviewer = true;
        stopNotes = F.onSnapshot(F.collection(db, 'feedback'), (s) => {
          const all = s.docs.map((x) => ({ uid: x.id, name: x.data().name, checks: JSON.parse(x.data().data) }));
          app.notes = all.filter((x) => x.uid !== u.uid);
          shared = all.find((x) => x.uid === u.uid)?.checks ?? {};
          share();
        }, () => { app.shared = false; });
      }).catch(() => {});
      // [en]: LIVE SYNC: MERGE THE CLOUD COPY, SEND BACK ONLY WHAT IT LACKS
      // [vn]: ĐỒNG BỘ TRỰC TIẾP: GỘP BẢN TRÊN MẠNG, CHỈ GỬI PHẦN CÒN THIẾU
      stop = F.onSnapshot(me, (s) => {
        if (s.metadata.fromCache && !s.exists()) return;
        const cloud = unwrap(s.data()), all = merge(cloud, mine());
        if (!same(all, mine())) setProgress(all);
        if (!same(all, cloud)) send();
        app.cloud = 'ok';
        share();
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
