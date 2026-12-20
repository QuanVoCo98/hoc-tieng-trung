<script>
  import { app } from '../lib/store.svelte.js';
  import { IDS } from '../lib/intro.js';
  import { isOpen } from '../lib/progress.js';
  import { toneOf } from '../lib/quiz.js';
  import { sayWord } from '../lib/say.js';
  import Curve from '../parts/Curve.svelte';
  import Writer from '../parts/Writer.svelte';

  let { lesson } = $props();
  const open = $derived(isOpen(app.p, IDS, IDS.indexOf(lesson.id), app.reviewer));
  let show = $state('');
  const tap = (it) => { sayWord(it); show = ''; if (lesson.kind === 'write') queueMicrotask(() => { show = it.zh; }); };
</script>

<div class="in stackv">
  <a class="back" href="#nhap-mon">‹ Nhập môn</a>
  <h1>{lesson.title}</h1>
  {#if open}
    <p>{lesson.text}</p>
    {#if lesson.id === 'tone-1'}
      <div class="tones">
        {#each lesson.items.slice(0, 4) as it, i}<button class="t{i + 1}" onclick={() => sayWord(it)}><Curve n={i + 1} />{it.py}</button>{/each}
      </div>
    {/if}
    {#if show}<Writer zh={show} />{/if}
    <p class="m">{app.voice ? 'Bấm vào từng dòng để nghe.' : 'Máy này chưa có giọng đọc tiếng Trung nên bấm vào sẽ không có tiếng.'}</p>
    <div class="items">
      {#each lesson.items as it}
        <button class="item" onclick={() => tap(it)}>
          <span class="zh">{it.key ?? it.show}</span>
          <span><b class={it.py.includes(' ') || lesson.kind === 'read' ? '' : `t${toneOf(it.py)}`}>{it.py}</b>{#if it.key}&nbsp;<span class="zh" style="font-size:18px">{it.show}</span>{/if} {it.vi}{#if it.note}<br><small>{it.note}</small>{/if}</span>
        </button>
      {/each}
    </div>
    <a class="cta" href="#kiem-tra/{lesson.id}">Làm bài kiểm tra</a>
  {:else}
    <p>Bài này mở khi bạn đạt 80% ở bài trước. Nếu đã biết phần này, bạn làm bài kiểm tra ngay để vượt qua.</p>
    <a class="cta" href="#kiem-tra/{lesson.id}">Thi vượt</a>
  {/if}
</div>
