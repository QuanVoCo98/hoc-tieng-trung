<script>
  import { app, now } from '../lib/store.svelte.js';
  import { image } from '../lib/ask.js';
  import { shuffle } from '../lib/quiz.js';
  import { due, known } from '../lib/srs.js';
  import { talkSteps, wordSteps } from '../lib/track.js';
  import { SCENES } from '../lib/scenes.js';
  import { TALKS } from '../lib/talks.js';
  import Player from '../parts/Player.svelte';
  import Scene from '../parts/Scene.svelte';

  // [en]: topic = ONE LESSON, level = ALL TALKS OF A LEVEL, kind = on-tap (DUE) OR da-hoc (LEARNED)
  // [vn]: topic = MỘT BÀI, level = MỌI HỘI THOẠI CỦA CẤP, kind = on-tap (ĐẾN HẠN) HOẶC da-hoc (ĐÃ HỌC)
  let { topic = null, level = null, kind = '' } = $props();
  const p = $state.snapshot(app.p);
  const words = topic ? topic.words : kind === 'on-tap' ? due(p, now()).slice(0, 40) : shuffle(known(p)).slice(0, 40);
  const scenes = level ? [...SCENES, ...TALKS].filter((s) => s.level === level.id) : [];
  const title = topic ? topic.title : level ? `Hội thoại ${level.name}` : kind === 'on-tap' ? 'Từ cần ôn hôm nay' : 'Từ đã học';
  let item = $state.raw(level ? scenes[0].lines[0] : words[0]), scene = $state.raw(scenes[0]);
</script>

<div class="in narrow stackv">
  <a class="back" href={topic ? `#chu-de/${topic.id}` : '#nghe'}>‹ {topic ? topic.title : 'Nghe nói'}</a>
  <h1>{title}</h1>
  {#if item}
    <p class="m">{level ? `${scenes.length} hội thoại` : `${words.length} từ`}, tắt màn hình vẫn nghe được. Bài đã tải thì nghe lại được khi mất mạng.</p>
    {#if level}
      <Scene {scene} talk={item[0]} />
      <div class="now"><small>{scene.title}</small><p class="zh">{item[2]}</p><p>{item[3]}</p><p class="m">{item[4]}</p></div>
    {:else}
      <div class="now">{#if image(item)}<img src={image(item)} alt="" />{/if}<p class="big zh">{item.zh}</p><p><b>{item.py}</b>, {item.vi}</p><p class="zh">{item.ex}</p><p class="m">{item.exVi}</p></div>
    {/if}
    <Player {title} hasEx={!level} make={(o) => (level ? talkSteps(scenes, o) : wordSteps(words, o))} onitem={(i, s) => { item = i; if (s) scene = s; }} />
  {:else}
    <p>{kind === 'on-tap' ? 'Hôm nay không có từ nào đến hạn ôn.' : 'Bạn chưa học từ nào.'}</p>
    <a class="cta" href="#hoc">Chọn bài để học</a>
  {/if}
</div>
