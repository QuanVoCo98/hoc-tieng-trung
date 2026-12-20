import { WORDS } from './words.js';
import { SCENES } from './scenes.js';
import { TALKS } from './talks.js';
import { LESSONS } from './intro.js';

// #region CLIPS
// [en]: CLIP = [VOICE, TEXT, PINYIN OF A SINGLE WORD]. VOICE f = CHINESE WOMAN, m = CHINESE MAN, v = VIETNAMESE
// [vn]: CLIP = [GIỌNG, CÂU ĐỌC, PINYIN NẾU LÀ TỪ ĐƠN]. GIỌNG f = NỮ TRUNG, m = NAM TRUNG, v = TIẾNG VIỆT
export const wordClip = (w) => ['f', w.zh, w.py];
export const exClip = (w) => ['m', w.ex];
export const viClip = (text) => ['v', text.replace(/\s*\([^)]*\)/g, '')];
// [en]: ONLY MEN ARE DRAWN WITH SHORT HAIR
// [vn]: CHỈ NHÂN VẬT NAM ĐƯỢC VẼ TÓC NGẮN
export const lineClip = (scene, line) => [scene.art.split(`data-who="${line[0]}"`)[1].split('data-who')[0].includes('M-30-35Q') ? 'm' : 'f', line[2]];
// [en]: FILE NAME COMES FROM THE CONTENT, SO A CHANGED SENTENCE GETS A NEW FILE
// [vn]: TÊN FILE TÍNH TỪ NỘI DUNG, NÊN SỬA CÂU THÌ SẼ CÓ FILE MỚI
export const clipId = (clip) => {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const c of clip.join('|')) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return ((4294967296 * (2097151 & b) + (a >>> 0)) % 36 ** 6).toString(36).padStart(6, '0');
};
export const allClips = () => [
  ...[...SCENES, ...TALKS].flatMap((s) => s.lines.flatMap((l) => [lineClip(s, l), viClip(l[4])])),
  ...LESSONS.flatMap((l) => l.items.map(wordClip)),
  ...WORDS.flatMap((w) => [wordClip(w), viClip(w.vi), exClip(w)])
];
// #endregion
