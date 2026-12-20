<script>
  import { tick, untrack } from 'svelte';
  import { hush, urlOf } from '../lib/say.js';
  import { join } from '../lib/track.js';

  // [en]: make(options) GIVES THE STEPS, onitem(item, scene) TELLS WHAT IS PLAYING
  // [vn]: make(options) TRẢ VỀ CÁC BƯỚC, onitem(item, scene) BÁO ĐANG ĐỌC MỤC NÀO
  let { title, make, hasEx = false, onitem = () => {} } = $props();
  const opt = $state({ vi: true, ex: true, loop: false, speed: 1 });
  let el = $state(), src = $state(''), state = $state('load'), t = $state(0), on = $state(false);
  let track = $state.raw(null);

  // #region BUILD
  const load = async (url) => { const r = await fetch(url); if (!r.ok) throw r.status; return new Uint8Array(await r.arrayBuffer()); };
  let turn = 0;
  const build = async (o) => {
    const me = ++turn, steps = make(o).map(([clip, gap, item, scene]) => ({ url: urlOf(clip), gap, item, scene })).filter((s) => s.url);
    if (!steps.length) { state = 'none'; return; }
    state = 'load';
    try {
      const next = await join(steps, load);
      if (me !== turn) return;
      const old = src;
      track = next; src = URL.createObjectURL(next.blob); t = 0; state = 'ready';
      await tick();
      URL.revokeObjectURL(old);
    } catch { if (me === turn) state = 'lost'; }
  };
  $effect(() => { const o = { vi: opt.vi, ex: opt.ex }; untrack(() => build(o)); });
  $effect(() => () => { turn++; URL.revokeObjectURL(src); if (navigator.mediaSession) navigator.mediaSession.metadata = null; });
  // #endregion

  // #region PLAY
  const index = $derived(track ? Math.max(0, track.marks.findLastIndex((m) => m.at <= t + 0.05)) : 0);
  const now = $derived(track?.marks[index]);
  $effect(() => { if (now && (on || t > 0)) onitem(now.item, now.scene); });
  $effect(() => { if (el) { el.playbackRate = opt.speed; el.loop = opt.loop; } });
  const go = (s) => { el.currentTime = t = s; };
  const step = (d) => {
    const m = track.marks, first = m.findIndex((x, i) => x.item === now.item && i <= index && m.slice(i, index + 1).every((y) => y.item === now.item));
    if (d < 0) { const before = m[first - 1]; go(before ? m[m.findIndex((x, i) => x.item === before.item && m.slice(i, first).every((y) => y.item === before.item))].at : 0); return; }
    const after = m.findIndex((x, i) => i > index && x.item !== now.item);
    go(after < 0 ? m[0].at : m[after].at);
  };
  const toggle = () => { if (on) el.pause(); else { hush(); el.play().catch(() => {}); } };
  // [en]: BUTTONS ON THE LOCK SCREEN AND ON HEADPHONES
  // [vn]: NÚT TRÊN MÀN HÌNH KHOÁ VÀ TAI NGHE
  const start = () => {
    on = true;
    const ms = navigator.mediaSession;
    if (!ms) return;
    ms.metadata = new MediaMetadata({ title, artist: 'Học tiếng Trung', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    for (const [k, f] of [['play', () => el.play()], ['pause', () => el.pause()], ['previoustrack', () => step(-1)], ['nexttrack', () => step(1)]]) ms.setActionHandler(k, f);
  };
  const time = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  // #endregion
</script>

<div class="player" aria-label="Trình phát" role="group">
  {#if state === 'none'}
    <p>Phần này chưa có file tiếng nên chưa nghe liền được.</p>
  {:else if state === 'lost'}
    <p role="status">Chưa tải được file tiếng. Hãy kiểm tra mạng rồi thử lại.</p>
    <button class="btn" onclick={() => build({ vi: opt.vi, ex: opt.ex })}>Thử lại</button>
  {:else}
    <audio bind:this={el} {src} onplay={start} onpause={() => { on = false; }} ontimeupdate={() => { t = el.currentTime; }} onended={() => { go(0); }}></audio>
    <input type="range" min="0" max={track?.length ?? 1} step="0.1" value={t} disabled={state !== 'ready'} aria-label="Vị trí đang nghe" oninput={(e) => go(Number(e.currentTarget.value))} />
    <div class="row"><small>{time(t)}</small><small role="status">{state === 'load' ? 'Đang tải tiếng…' : ''}</small><small>{time(track?.length ?? 0)}</small></div>
    <div class="keys">
      <button class="btn" disabled={state !== 'ready'} onclick={() => step(-1)}>Trước</button>
      <button class="cta" disabled={state !== 'ready'} onclick={toggle}>{on ? 'Tạm dừng' : 'Nghe'}</button>
      <button class="btn" disabled={state !== 'ready'} onclick={() => step(1)}>Sau</button>
    </div>
    <div class="marks">
      <button aria-pressed={opt.vi} onclick={() => { opt.vi = !opt.vi; }}>Đọc nghĩa</button>
      {#if hasEx}<button aria-pressed={opt.ex} onclick={() => { opt.ex = !opt.ex; }}>Đọc câu ví dụ</button>{/if}
      <button aria-pressed={opt.loop} onclick={() => { opt.loop = !opt.loop; }}>Lặp lại</button>
      <button onclick={() => { opt.speed = { 1: 1.2, 1.2: 0.8, 0.8: 1 }[opt.speed]; }}>Tốc độ {String(opt.speed).replace('.', ',')}</button>
    </div>
  {/if}
</div>
