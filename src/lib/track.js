import { exClip, lineClip, lineVi, meanClip, wordClip } from './clips.js';

// #region WHAT TO PLAY
// [en]: STEP = [CLIP, SECONDS OF SILENCE AFTER IT, ITEM SHOWN MEANWHILE]
// [vn]: BƯỚC = [CLIP, SỐ GIÂY LẶNG SAU ĐÓ, MỤC ĐANG HIỂN THỊ]
export const wordSteps = (words, { vi, ex }) => words.flatMap((w) => [
  [wordClip(w), 1.5, w], ...(vi ? [[meanClip(w), 0.6, w]] : []), [wordClip(w), ex ? 0.8 : 1.5, w], ...(ex ? [[exClip(w), 1.5, w]] : [])
]);
// [en]: THE WHOLE TALK IN CHINESE, THEN AGAIN WITH THE MEANING AFTER EACH SENTENCE
// [vn]: CẢ BÀI TIẾNG TRUNG, RỒI LẦN HAI CÓ NGHĨA SAU MỖI CÂU
export const talkSteps = (scenes, { vi }) => scenes.flatMap((s) => [
  ...s.lines.map((l, i) => [lineClip(s, l), i === s.lines.length - 1 ? 2 : 0.7, l, s]),
  ...(vi ? s.lines.flatMap((l) => [[lineClip(s, l), 0.5, l, s], [lineVi(s, l), 1, l, s]]) : [])
]);
// #endregion

// #region ONE LONG MP3
// [en]: ONE CONTINUOUS FILE KEEPS PLAYING WITH THE SCREEN OFF. FORMAT: 24 KHZ, 48 KBIT/S, MONO, 144 BYTES = 24 MS
// [vn]: MỘT FILE LIỀN THÌ TẮT MÀN HÌNH VẪN CHẠY. ĐỊNH DẠNG: 24 KHZ, 48 KBIT/S, MONO, 144 BYTE = 24 MS
const FRAME = 144, RATE = 6000;
export const silence = (sec) => {
  const n = Math.round((sec * RATE) / FRAME), out = new Uint8Array(n * FRAME);
  for (let i = 0; i < n; i++) out.set([0xff, 0xf3, 0x64, 0xc4], i * FRAME);
  return out;
};
export const join = async (steps, load) => {
  const urls = [...new Set(steps.map((s) => s.url))], data = new Map(), parts = [], marks = [];
  const todo = [...urls];
  await Promise.all([...Array(8)].map(async () => { for (let u; (u = todo.pop());) data.set(u, await load(u)); }));
  let size = 0;
  for (const s of steps) {
    marks.push({ ...s, at: size / RATE });
    for (const part of [data.get(s.url), silence(s.gap)]) { parts.push(part); size += part.length; }
  }
  return { blob: new Blob(parts, { type: 'audio/mpeg' }), marks, length: size / RATE };
};
// #endregion
