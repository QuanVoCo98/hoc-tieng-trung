<script>
  import { app, mark } from '../lib/store.svelte.js';
  import { screenName } from '../lib/admin.js';
  let { id } = $props();
  // svelte-ignore state_referenced_locally
  const old = app.p.checks[id];
  let stars = $state(Number(old?.[1]?.[0]) || 0), note = $state(old?.[2] ?? ''), done = $state(false);
  const save = (e) => { e.preventDefault(); mark(id, stars ? `${stars}/5 sao` : '', note.trim()); done = true; };
</script>

<div class="in">
  <details class="banner">
    <summary>Góp ý màn hình này{old?.[1] ? ` (${old[1]})` : ''}</summary>
    <form class="form" onsubmit={save}>
      <b>{screenName(id)}</b>
      <div class="marks" role="group" aria-label="Chấm sao">{#each [1, 2, 3, 4, 5] as n}<button type="button" aria-pressed={stars === n} aria-label="{n} sao" onclick={() => { stars = stars === n ? 0 : n; done = false; }}>{n} ★</button>{/each}</div>
      <label>Nhận xét<textarea rows="3" bind:value={note} oninput={() => { done = false; }}></textarea></label>
      <button class="cta">Lưu góp ý</button>
      {#if done}<p role="status">Đã lưu.</p>{/if}
    </form>
  </details>
</div>
