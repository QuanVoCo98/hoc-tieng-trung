import { empty, merge, record } from './progress.js';

// #region STATE
// [en]: cloud = none | out | wait | ok | error
// [vn]: cloud = none (CHƯA CẤU HÌNH) | out (CHƯA ĐĂNG NHẬP) | wait | ok | error
export const app = $state({ user: null, reviewer: false, cloud: 'none', p: empty() });
let key = 'guest', push = null;
// #endregion

// #region LOCAL COPY
const read = (k) => { try { return merge(JSON.parse(localStorage.getItem(`tq:${k}`)), empty()); } catch { return empty(); } };
const write = (k, v) => { try { localStorage.setItem(`tq:${k}`, JSON.stringify(v)); } catch { /* PRIVATE MODE */ } };
app.p = read('guest');
export const setProgress = (p) => { app.p = p; write(key, p); };
// [en]: SWITCH ACCOUNT. WORK DONE BEFORE SIGN-IN MOVES INTO THE ACCOUNT
// [vn]: ĐỔI TÀI KHOẢN. TIẾN ĐỘ HỌC TRƯỚC KHI ĐĂNG NHẬP ĐƯỢC CHUYỂN VÀO TÀI KHOẢN
export const useAccount = (uid, sender) => {
  push = sender;
  key = uid ?? 'guest';
  if (!uid) return void (app.p = read('guest'));
  setProgress(merge(read(uid), read('guest')));
  write('guest', empty());
};
// #endregion

// #region STUDY RESULT
export const finish = (id, score, answers) => { setProgress(record(app.p, id, score, answers)); push?.(); };
// #endregion
