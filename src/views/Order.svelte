<script>
  import { app, finish } from '../lib/store.svelte.js';
  import { gameWords, sameOrder, tiles } from '../lib/ask.js';
  import { shuffle } from '../lib/quiz.js';
  import { sayEx } from '../lib/say.js';

  // #region ROUND
  const make = () => gameWords($state.snapshot(app.p), 60).map((w) => ({ w, right: tiles(w.ex) })).filter((q) => q.right.length > 2 && q.right.length < 9).slice(0, 8)
    .map((q) => ({ ...q, pool: shuffle(q.right.map((t, id) => ({ t, id }))) }));
  let list = $state.raw(make()), i = $state(0), put = $state.raw([]), tried = $state(false), shown = $state(false), hit = $state(0);
  const q = $derived(list[i]);
  const full = $derived(!!q && put.length === q.right.length);
  const ok = $derived(full && sameOrder(put.map((x) => x.t), q.right));
  const add = (x) => {
    put = [...put, x];
    if (!full) return;
    if (ok) { if (!tried) hit++; sayEx(q.w); } else tried = true;
  };
  const next = () => { put = []; tried = shown = false; i++; if (i === list.length) finish(null, 0, list.length); };
  const show = () => { shown = tried = true; sayEx(q.w); };
  const again = () => { list = make(); i = hit = 0; };
  // #endregion
</script>

<div class="in narrow stackv">
  {#if q}
    <div class="row"><a class="back" href="#choi">‹ Thoát</a><b>{i + 1}/{list.length}</b></div>
    <div class="bar"><i style="width:{(100 * i) / list.length}%"></i></div>
    <h1>Xếp câu</h1>
    <p>{q.w.exVi}</p>
    <div class={['slot', ok && 'good', full && !ok && 'wrong']} role="group" aria-label="Câu đang xếp">
      {#each put as x (x.id)}<button class="tile zh" disabled={ok || shown} onclick={() => { put = put.filter((y) => y !== x); }}>{x.t}</button>{/each}
    </div>
    <div class="tiles" role="group" aria-label="Các từ còn lại">
      {#each q.pool as x (x.id)}<button class="tile zh" disabled={put.includes(x) || shown} onclick={() => add(x)}>{x.t}</button>{/each}
    </div>
    <div class="msg" role="status">
      {#if ok || shown}<p class="zh">{q.w.ex}</p><p>{q.w.exPy}</p>
      {:else if full}Chưa đúng thứ tự. Bấm vào từ ở trên để bỏ ra.{/if}
    </div>
    {#if ok || shown}<button class="cta" onclick={next}>Tiếp tục</button>{:else}<button class="btn" onclick={show}>Xem câu mẫu</button>{/if}
  {:else}
    <h1 class="mid">Xếp đúng ngay {hit}/{list.length} câu</h1>
    <button class="cta" onclick={again}>Chơi lại</button>
    <a class="btn" href="#choi">Về mục Chơi</a>
  {/if}
</div>
