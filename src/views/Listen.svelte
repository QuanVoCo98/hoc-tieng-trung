<script>
  import { app } from '../lib/store.svelte.js';
  import { sayWord } from '../lib/say.js';
  import { LEVELS } from '../lib/words.js';
  import { SCENES } from '../lib/scenes.js';
  import { TALKS } from '../lib/talks.js';
  import { LESSONS } from '../lib/intro.js';
  import Head from '../parts/Head.svelte';
  import Scene from '../parts/Scene.svelte';
  import Scope from '../parts/Scope.svelte';
  const list = LESSONS.filter((l) => l.kind === 'read').flatMap((l) => l.items);
</script>

<Head title="Nghe và nói" text="Hội thoại theo tranh, dùng từ HSK 1 đến 3 và từ chuyên ngành." />
<div class="in stackv">
  <Scope />
  <h2>Nghe khi bận tay</h2>
  <p class="m">Nghe liền một mạch, tắt màn hình vẫn chạy. Muốn nghe riêng một bài từ vựng thì mở bài đó rồi bấm Nghe.</p>
  <div class="marks"><a href="#nghe-tu/on-tap">Từ cần ôn hôm nay</a><a href="#nghe-tu/da-hoc">Từ đã học</a>{#each LEVELS.filter((l) => [...SCENES, ...TALKS].some((s) => s.level === l.id)) as l}<a href="#nghe-cap/{l.id}">Hội thoại {l.name}</a>{/each}</div>
  <h2>Luyện nói</h2>
  <p class="m">Nói theo mẫu, máy nghe và chỉ ra chữ nói sai. Muốn đóng vai thì mở một hội thoại rồi bấm Đóng vai.</p>
  <div class="marks"><a href="#noi">Nói 10 từ đã học</a></div>
  {#each [['Hội thoại dài', TALKS], ['Hội thoại ngắn', SCENES]] as [name, scenes]}
  <h2>{name}</h2>
  <div class="games">{#each scenes as s}<a class="game" href="#canh/{s.id}"><Scene scene={s} /><div><span><h3>{s.title}</h3><small>{LEVELS[s.level - 1].name}, {s.lines.length} câu</small></span></div></a>{/each}</div>
  {/each}
  <h2>Nghe các từ trong phần Nhập môn</h2>
  {#if !app.voice}<p class="m">Máy này chưa có giọng đọc tiếng Trung nên bấm vào sẽ không có tiếng.</p>{/if}
  <div class="items">
    {#each list as it}<button class="item" onclick={() => sayWord(it)}><span class="zh">{it.show}</span><span><b>{it.py}</b><br>{it.vi}</span></button>{/each}
  </div>
</div>
