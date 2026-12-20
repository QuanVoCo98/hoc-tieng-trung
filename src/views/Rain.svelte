<script>
  import { onDestroy } from 'svelte';
  import { app, finish } from '../lib/store.svelte.js';
  import { gameWords, image, others } from '../lib/ask.js';
  import { shuffle } from '../lib/quiz.js';
  import { sayWord } from '../lib/say.js';

  // #region ROUND
  // [en]: THREE LIVES, 15 WORDS, EACH WAVE FALLS A LITTLE FASTER
  // [vn]: BA MẠNG, 15 CHỮ, MỖI LƯỢT RƠI NHANH HƠN MỘT CHÚT
  const LIVES = 3;
  const make = () => gameWords($state.snapshot(app.p), 15).map((w) => ({ w, drops: shuffle([w, ...others(w, 3)]).map((x, n) => ({ x, wait: ((n * 3) % 4) * 0.35 })) }));
  let list = $state.raw(make()), i = $state(0), hit = $state(0), life = $state(LIVES), pick = $state.raw(null), timer;
  const q = $derived(life > 0 ? list[i] : null);
  const time = $derived(Math.max(4, 8 - i * 0.25));
  $effect(() => { if (q) sayWord(q.w); });
  const next = () => { pick = null; i++; if (i === list.length) finish(null, 0, list.length); };
  const answer = (x) => {
    if (pick) return;
    const ok = x === q.w;
    pick = x ?? 'miss';
    if (ok) hit++;
    timer = setTimeout(() => {
      if (!ok) life--;
      if (life) next(); else finish(null, 0, i + 1);
    }, ok ? 500 : 1600);
  };
  const again = () => { list = make(); i = hit = 0; life = LIVES; pick = null; };
  onDestroy(() => clearTimeout(timer));
  // #endregion
</script>

<div class="in narrow stackv">
  <div class="row"><a class="back" href="#choi">‹ Thoát</a><b>Còn {life} mạng</b><b>{Math.min(i + 1, list.length)}/{list.length}</b></div>
  {#if q}
    <div class="cue small">{#if image(q.w)}<img src={image(q.w)} alt="" />{/if}<h1>{q.w.vi}</h1></div>
    {#key q}
      <div class="sky" class:stop={pick}>
        {#each q.drops as d}
          <button class={['zh', pick && d.x === q.w && 'good', pick === d.x && d.x !== q.w && 'wrong']} style="animation-duration:{time}s;animation-delay:{d.wait}s" onclick={() => answer(d.x)} onanimationend={() => { if (d.x === q.w) answer(null); }}>{d.x.zh}</button>
        {/each}
      </div>
    {/key}
    <p class="msg" role="status">{pick ? `${q.w.zh}: ${q.w.py}, ${q.w.vi}` : 'Bấm chữ đúng trước khi nó chạm đất.'}</p>
  {:else}
    <h1 class="mid">Bắt được {hit} chữ</h1>
    <p class="mid">{life ? 'Bạn đã qua hết cơn mưa chữ.' : 'Hết mạng. Chơi lại để quen mặt chữ hơn.'}</p>
    <button class="cta" onclick={again}>Chơi lại</button>
    <a class="btn" href="#choi">Về mục Chơi</a>
  {/if}
</div>
