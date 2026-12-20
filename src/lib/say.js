import ids from './mp3.js';
import { clipId, exClip, wordClip } from './clips.js';

// #region MP3 FILES
const FILES = new Set(ids.match(/.{6}/g));
export const urlOf = (clip) => { const id = clipId(clip); return FILES.has(id) ? `mp3/${id}.mp3` : ''; };
// #endregion

// #region VOICE
const synth = globalThis.speechSynthesis;
const voice = () => synth?.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('zh-cn')) ?? synth?.getVoices().find((v) => v.lang.startsWith('zh'));
export const hasVoice = () => FILES.size > 0 || !!voice();
const speak = (text) => {
  if (!synth) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; u.rate = 0.85;
  const v = voice();
  if (v) u.voice = v;
  synth.speak(u);
};
// [en]: MP3 FIRST, THE DEVICE VOICE WHEN THERE IS NO FILE OR NO NETWORK
// [vn]: ƯU TIÊN MP3, KHÔNG CÓ FILE HOẶC MẤT MẠNG THÌ DÙNG GIỌNG CỦA MÁY
const audio = globalThis.Audio && new Audio();
// [en]: ALSO STOPS THE LONG PLAYER, SO TWO SOUNDS NEVER OVERLAP
// [vn]: DỪNG CẢ TRÌNH PHÁT DÀI ĐỂ HAI TIẾNG KHÔNG CHỒNG NHAU
export const hush = () => { synth?.cancel(); audio?.pause(); globalThis.document?.querySelector('.player audio')?.pause(); };
export const say = (clip) => {
  hush();
  const url = urlOf(clip);
  if (!url) return speak(clip[1]);
  audio.onerror = () => speak(clip[1]);
  audio.src = url;
  audio.play().catch(() => {});
  // [en]: A PLAIN DOWNLOAD SO THE FILE IS KEPT FOR OFFLINE USE
  // [vn]: TẢI NGUYÊN FILE ĐỂ LƯU LẠI DÙNG KHI MẤT MẠNG
  fetch(url).catch(() => {});
};
export const sayWord = (w) => say(wordClip(w));
export const sayEx = (w) => say(exClip(w));
// #endregion
