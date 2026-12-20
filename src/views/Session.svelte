<script>
  import { onDestroy } from 'svelte';
  import { app, finish, now, review } from '../lib/store.svelte.js';
  import { ask, gameWords, image, round } from '../lib/ask.js';
  import { sayEx, sayWord } from '../lib/say.js';
  import { dailyPlan, fresh } from '../lib/srs.js';
  import Plate from '../parts/Plate.svelte';
  import WordCard from '../parts/WordCard.svelte';

  // [en]: topic = LEARN ONE LESSON, level = NEW WORDS FROM THAT LEVEL, game = PRACTICE WITHOUT TOUCHING THE SCHEDULE, NEITHER = TODAY'S ROUND
  // [vn]: topic = HỌC MỘT BÀI, level = LẤY TỪ MỚI CỦA CẤP ĐÓ, game = LUYỆN, KHÔNG ĐỔI LỊCH ÔN, KHÔNG CÓ CẢ HAI = LƯỢT HỌC HÔM NAY
  let { topic = null, level = null, game = false } = $props();
  const make = () => {
    const p = $state.snapshot(app.p);
    if (game) return gameWords(p, 10).map((w) => ask(w, 'gap'));
    if (topic) { const add = fresh(p, topic.words); return round(p, topic.words.filter((w) => !add.includes(w)), add, app.voice); }
    const { old, add } = dailyPlan(p, now(), level?.words);
    return round(p, old, add, app.voice);
  };
  let list = $state.raw(make()), i = $state(0), pick = $state.raw(null), hit = $state(0), total = $state(0), timer;
  let missed = $state.raw([]);
  const q = $derived(list[i]);
  const back = $derived(game ? '#choi' : topic ? `#chu-de/${topic.id}` : level ? `#${level.page}` : '#hom-nay');
  const TITLE = { mean: 'Nghĩa là gì?', hear: 'Bạn nghe thấy từ nào?', pick: 'Chọn hình đúng', zh: 'Chữ nào đúng?', gap: 'Điền từ vào câu' };
  $effect(() => { if (q?.kind === 'hear' || q?.kind === 'card') sayWord(q.w); });

  const next = () => { clearTimeout(timer); pick = null; i++; if (i === list.length && total) finish(null, 0, total); };
  const answer = (w) => {
    if (pick) return;
    pick = w;
    const ok = w === q.w;
    // [en]: ONLY THE FIRST ANSWER COUNTS. A MISSED WORD COMES BACK AT THE END
    // [vn]: CHỈ TÍNH LẦN TRẢ LỜI ĐẦU. TỪ SAI ĐƯỢC HỎI LẠI Ở CUỐI
    if (!q.again) { total++; if (ok) hit++; else missed = [...missed, q.w]; if (!game) review(q.w.key, ok); }
    if (!ok) list = [...list, { ...ask(q.w, q.kind), again: true }];
    (q.kind === 'gap' ? sayEx : sayWord)(q.w);
    if (ok) timer = setTimeout(next, 1500);
  };
  const again = () => { list = make(); i = 0; pick = null; hit = 0; total = 0; missed = []; };
  onDestroy(() => clearTimeout(timer));
</script>

<div class="in narrow stackv">
  {#if q}
    <div class="row"><a class="back" href={back}>‹ Thoát</a><b>{i + 1}/{list.length}</b></div>
    <div class="bar"><i style="width:{(100 * i) / list.length}%"></i></div>
    {#if q.kind === 'card'}
      <h1>Từ mới</h1>
      {#key q}<WordCard w={q.w} />{/key}
      <button class="cta" onclick={next}>Đã xem</button>
    {:else}
      <h1>{TITLE[q.kind]}</h1>
      {#if q.kind === 'gap'}
        <div class="gap"><p class="zh">{pick ? q.w.ex : q.w.ex.replaceAll(q.w.zh, '＿＿')}</p><p class="m">{q.w.exVi}</p></div>
      {:else if q.kind === 'zh'}
        <div class="cue">{#if image(q.w)}<img src={image(q.w)} alt="" />{/if}<p>{q.w.vi}</p></div>
      {:else}
        <div class="huge zh" class:long={q.w.zh.length > 2}>{q.kind === 'hear' && app.voice && !pick ? '?' : q.w.zh}</div>
      {/if}
      {#if q.kind === 'hear' && app.voice}<button class="btn" onclick={() => sayWord(q.w)}>Nghe lại</button>{/if}
      <div class={q.kind === 'pick' ? 'picks' : 'opts'}>
        {#each q.opts as o, n}
          <button class={[(q.kind === 'zh' || q.kind === 'gap') && 'zh', pick && o === q.w && 'good', pick === o && o !== q.w && 'wrong']} aria-label={q.kind === 'pick' ? `Hình ${n + 1}` : undefined} onclick={() => answer(o)}>
            {#if q.kind === 'pick'}<img src={image(o)} alt="" />{:else}{q.kind === 'mean' || q.kind === 'hear' ? o.vi : o.zh}{/if}
          </button>
        {/each}
      </div>
      <p class="msg" role="status">{#if pick}{q.w.zh}: {q.w.py}, {q.w.vi}{/if}</p>
      {#if pick}<button class="cta" onclick={next}>Tiếp tục</button>{/if}
    {/if}
  {:else}
    <div class="end"><Plate t="好" /></div>
    {#if total}
      <h1 class="mid">Đúng {hit}/{total} từ</h1>
      {#if missed.length}<div><h2>Cần nhớ thêm</h2>{#each missed as w}<p class="miss"><span class="zh">{w.zh}</span> {w.py}, {w.vi}</p>{/each}</div>{/if}
      <button class="cta" onclick={again}>{game ? 'Chơi lại' : topic ? 'Luyện lại' : 'Học thêm một lượt'}</button>
      <a class="btn" href={back}>Xong</a>
    {:else}
      <h1 class="mid">Hôm nay đã học đủ</h1>
      <p class="mid">Không còn từ đến hạn ôn. Bạn có thể chơi để nhớ lâu hơn, ngày mai học tiếp.</p>
      <a class="btn" href="#choi">Đến mục Chơi</a>
    {/if}
  {/if}
</div>
