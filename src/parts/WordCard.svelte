<script>
  import { app } from '../lib/store.svelte.js';
  import { image } from '../lib/ask.js';
  import { sayEx, sayWord } from '../lib/say.js';
  import { SCENES } from '../lib/scenes.js';
  import Scene from './Scene.svelte';
  let { w, tag = 'div' } = $props();
  const pic = $derived(image(w));
  const scene = $derived(w.pic[0] === '@' ? SCENES.find((s) => s.id === w.pic.slice(1)) : null);
</script>

<div class="word" class:solo={!pic && !scene}>
  {#if pic}<div class="pic"><img src={pic} alt="" /></div>{:else if scene}<Scene {scene} />{/if}
  <div class="stackv">
    <div><svelte:element this={tag} class="big zh">{w.zh}</svelte:element><p><b>{w.py}</b>, {w.vi}</p></div>
    <div class="ex"><div class="zh">{w.ex}</div><p>{w.exPy}</p><p class="m">{w.exVi}</p></div>
    {#if app.voice}<div class="row start"><button class="btn" onclick={() => sayWord(w)}>Nghe từ</button><button class="btn" onclick={() => sayEx(w)}>Nghe câu</button></div>
    {:else}<p class="m">Máy này chưa có giọng đọc tiếng Trung.</p>{/if}
  </div>
</div>
