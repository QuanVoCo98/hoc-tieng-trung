<script>
  import { onDestroy } from 'svelte';
  import { app, finish } from '../lib/store.svelte.js';
  import { clashes, gameWords, image } from '../lib/ask.js';
  import { shuffle } from '../lib/quiz.js';
  import { sayWord } from '../lib/say.js';

  // #region ROUND
  const make = () => {
    const out = [];
    for (const w of gameWords($state.snapshot(app.p), 40)) if (out.length < 6 && !clashes(w, out)) out.push(w);
    return { left: shuffle(out), right: shuffle(out) };
  };
  let deck = $state.raw(make()), done = $state.raw([]), a = $state.raw(null), b = $state.raw(null), bad = $state(false), miss = $state(0), sec = $state(0), wait;
  const tick = setInterval(() => { if (done.length < deck.left.length) sec++; }, 1000);
  onDestroy(() => { clearInterval(tick); clearTimeout(wait); });
  const tap = (side, w) => {
    if (bad || done.includes(w)) return;
    if (side) b = w; else { a = w; sayWord(w); }
    if (!a || !b) return;
    if (a === b) { done = [...done, a]; a = b = null; if (done.length === deck.left.length) finish(null, 0, done.length); return; }
    miss++; bad = true;
    wait = setTimeout(() => { a = b = null; bad = false; }, 600);
  };
  const again = () => { deck = make(); done = []; a = b = null; miss = sec = 0; };
  // #endregion
</script>

<div class="in narrow stackv">
  <div class="row"><a class="back" href="#choi">‹ Thoát</a><b>{sec} giây</b></div>
  <h1>Ghép cặp nhanh</h1>
  {#if done.length < deck.left.length}
    <p>Bấm một chữ rồi bấm nghĩa của nó.</p>
    <div class="match">
      {#each [deck.left, deck.right] as list, side}
        <div>{#each list as w}
          {@const on = (side ? b : a) === w}
          <button class={[!side && 'zh', on && !bad && 'on', on && bad && 'wrong', done.includes(w) && 'good']} disabled={done.includes(w)} aria-pressed={on} onclick={() => tap(side, w)}>{#if side && image(w)}<img src={image(w)} alt="" />{/if}<span>{side ? w.vi : w.zh}</span></button>
        {/each}</div>
      {/each}
    </div>
  {:else}
    <p role="status">Xong trong {sec} giây, ghép nhầm {miss} lần.</p>
    <div>{#each deck.left as w}<p class="miss"><span class="zh">{w.zh}</span> {w.py}, {w.vi}</p>{/each}</div>
    <button class="cta" onclick={again}>Chơi lại</button>
    <a class="btn" href="#choi">Về mục Chơi</a>
  {/if}
</div>
