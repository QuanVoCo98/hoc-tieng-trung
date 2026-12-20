<script>
  import { app } from '../lib/store.svelte.js';
  import { say } from '../lib/say.js';
  import { lineClip } from '../lib/clips.js';
  import { talkSteps } from '../lib/track.js';
  import Player from '../parts/Player.svelte';
  import Scene from '../parts/Scene.svelte';
  let { scene } = $props();
  let line = $state.raw(null);
</script>

<div class="in stackv">
  <a class="back" href="#nghe">‹ Nghe nói</a>
  <div class="row"><h1>{scene.title}</h1><a class="cta" href="#dong-vai/{scene.id}">Đóng vai</a></div>
  <p class="m">{app.voice ? 'Bấm vào từng câu để nghe.' : 'Máy này chưa có giọng đọc tiếng Trung nên bấm vào sẽ không có tiếng.'}</p>
  <div class="two">
    <div class="stackv"><Scene {scene} talk={line?.[0]} /><Player title={scene.title} make={(o) => talkSteps([scene], o)} onitem={(l) => { line = l; }} /></div>
    <div>{#each scene.lines as l}<button class="line" aria-pressed={line === l} onclick={() => { line = l; say(lineClip(scene, l)); }}><b>{l[1]}</b><span><span class="zh">{l[2]}</span><br>{l[3]}<br><small>{l[4]}</small></span></button>{/each}</div>
  </div>
</div>
