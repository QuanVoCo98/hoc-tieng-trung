<script>
  import { app, mark } from '../lib/store.svelte.js';
  import { TOPICS, WORDS } from '../lib/words.js';
  import WordCard from '../parts/WordCard.svelte';
  import Writer from '../parts/Writer.svelte';
  let { index } = $props();
  const w = $derived(WORDS[index]);
  let drawn = $state('');

  // #region REVIEW MARKS
  const MARKS = ['Đạt', 'Sai nghĩa', 'Sai pinyin', 'Sai ví dụ', 'Sai hình'];
  const check = $derived(app.p.checks[w.key]);
  const marks = $derived(check?.[1] ? check[1].split(', ') : []);
  const toggle = (m) => {
    const list = marks.includes(m) ? marks.filter((x) => x !== m) : m === 'Đạt' ? [m] : [...marks.filter((x) => x !== 'Đạt'), m];
    mark(w.key, MARKS.filter((x) => list.includes(x)).join(', '), check?.[2] ?? '');
  };
  // #endregion
</script>

<div class="in stackv">
  <div class="row"><a class="back" href="#chu-de/{w.topic}">‹ {TOPICS[w.topic - 1].title}</a><b>{index + 1}/{WORDS.length}</b></div>
  {#key w}<WordCard {w} tag="h1" />{/key}
  <div class="row start"><b>Cách viết</b>{#each new Set(w.zh) as c}<button class="btn zh" aria-pressed={drawn === c} aria-label="Xem cách viết chữ {c}" onclick={() => { drawn = drawn === c ? '' : c; }}>{c}</button>{/each}</div>
  {#if drawn}{#key drawn}<Writer zh={drawn} />{/key}{/if}
  {#if app.reviewer}
    <div class="banner stackv">
      <div class="marks" role="group" aria-label="Đánh dấu duyệt">{#each MARKS as m}<button aria-pressed={marks.includes(m)} onclick={() => toggle(m)}>{m}</button>{/each}</div>
      <div class="form"><label>Ghi chú<input value={check?.[2] ?? ''} onchange={(e) => mark(w.key, marks.join(', '), e.target.value.trim())}></label></div>
    </div>
  {/if}
  <div class="row"><a class="btn" href="#tu/{(index + WORDS.length - 1) % WORDS.length}">Từ trước</a><a class="cta" href="#tu/{(index + 1) % WORDS.length}">Từ tiếp</a></div>
</div>
