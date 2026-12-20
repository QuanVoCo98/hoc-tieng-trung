<script>
  import { app } from '../lib/store.svelte.js';
  import { image } from '../lib/ask.js';
  import { LEVELS, WORDS } from '../lib/words.js';
  import { fresh } from '../lib/srs.js';
  let { topic } = $props();
  const deck = $derived(LEVELS[topic.level - 1]);
  const left = $derived(fresh(app.p, topic.words).length);
  // [en]: MEMORY STRENGTH IN DAYS TO ONE, TWO OR THREE DOTS
  // [vn]: ĐỘ BỀN TRÍ NHỚ (NGÀY) ĐỔI RA MỘT, HAI HOẶC BA CHẤM
  const level = (c) => (!c ? 0 : c[1] < 7 ? 1 : c[1] < 30 ? 2 : 3);
</script>

<div class="in stackv">
  <a class="back" href="#{deck.page}">‹ {deck.name}</a>
  <div class="row"><h1>{topic.title}</h1><span class="row"><a class="btn" href="#nghe-bai/{topic.id}">Nghe</a><a class="btn" href="#noi/{topic.id}">Luyện nói</a><a class="btn" href="#viet/{topic.id}">Luyện viết</a><a class="cta" href="#hoc-bai/{topic.id}">{left ? `Học ${left} từ mới` : 'Luyện lại bài này'}</a></span></div>
  <p class="m">Bấm vào từ để xem hình và câu ví dụ. Số chấm cho biết bạn nhớ chắc đến đâu.</p>
  <div class="words">
    {#each topic.words as w}
      {@const n = level(app.p.words[w.key])}
      <a href="#tu/{WORDS.indexOf(w)}"><span class="zh">{w.zh}</span><span><b>{w.py}</b><br>{w.vi}</span><span class="side">{#if image(w)}<img src={image(w)} alt="" />{/if}<span class="dots" role="img" aria-label="Mức nhớ {n}/3"><i class:on={n > 0}></i><i class:on={n > 1}></i><i class:on={n > 2}></i></span></span></a>
    {/each}
  </div>
</div>
