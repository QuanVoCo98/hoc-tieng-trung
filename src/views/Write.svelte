<script>
  import { app, finish } from '../lib/store.svelte.js';
  import { gameWords } from '../lib/ask.js';
  import { shuffle } from '../lib/quiz.js';
  import { sayWord } from '../lib/say.js';
  import { known } from '../lib/srs.js';
  import { WORDS } from '../lib/words.js';
  import Writer from '../parts/Writer.svelte';

  // [en]: EIGHT DIFFERENT CHARACTERS FROM ONE LESSON, OR FROM THE LEARNED WORDS
  // [vn]: TÁM CHỮ KHÁC NHAU TỪ MỘT BÀI, HOẶC TỪ CÁC TỪ ĐÃ HỌC
  let { topic = null } = $props();
  const make = () => {
    const p = $state.snapshot(app.p), old = known(p), from = topic ? topic.words : old.length > 7 ? old : WORDS.slice(0, 10), seen = new Map();
    for (const w of shuffle(from)) for (const c of w.zh) if (!seen.has(c)) seen.set(c, { c, w, firm: (p.words[w.key]?.[1] ?? 0) >= 7 });
    return shuffle([...seen.values()]).slice(0, 8);
  };
  let list = $state.raw(make()), i = $state(0), miss = $state(null), hit = $state(0);
  const q = $derived(list[i]);
  const back = $derived(topic ? `#chu-de/${topic.id}` : '#choi');
  const done = (n) => { miss = n; if (n <= 2) hit++; sayWord(q.w); };
  const next = () => { miss = null; i++; if (i === list.length) finish(null, 0, list.length); };
  const again = () => { list = make(); i = hit = 0; };
</script>

<div class="in narrow stackv">
  {#if q}
    <div class="row"><a class="back" href={back}>‹ Thoát</a><b>{i + 1}/{list.length}</b></div>
    <div class="bar"><i style="width:{(100 * i) / list.length}%"></i></div>
    <div><h1>Viết chữ <span class="zh">{q.firm && miss === null ? '＿' : q.c}</span></h1><p><span class="zh">{q.firm && miss === null ? q.w.zh.replaceAll(q.c, '＿') : q.w.zh}</span>: {q.w.py}, {q.w.vi}</p></div>
    {#key q}<Writer zh={q.c} outline={!q.firm} ondone={done} />{/key}
    <p class="msg" role="status">{miss === null ? (q.firm ? 'Từ này bạn đã nhớ khá chắc, hãy tự viết. Sai 3 lần một nét sẽ có gợi ý.' : 'Viết theo chữ mờ, từng nét một.') : miss ? `Viết xong, sai ${miss} nét.` : 'Viết đúng hết.'}</p>
    {#if miss !== null}<button class="cta" onclick={next}>Tiếp tục</button>{/if}
  {:else}
    <h1 class="mid">Viết tốt {hit}/{list.length} chữ</h1>
    <button class="cta" onclick={again}>Viết tiếp</button>
    <a class="btn" href={back}>Xong</a>
  {/if}
</div>
