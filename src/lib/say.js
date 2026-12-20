// #region VOICE
const synth = globalThis.speechSynthesis;
const voice = () => synth?.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('zh-cn')) ?? synth?.getVoices().find((v) => v.lang.startsWith('zh'));
export const hasVoice = () => !!voice();
export const say = (text, rate = 0.85) => {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; u.rate = rate;
  const v = voice();
  if (v) u.voice = v;
  synth.speak(u);
};
// #endregion
