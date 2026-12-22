<script>
  import { app, now, simulate } from '../lib/store.svelte.js';
  import { learned, SCOPES } from '../lib/admin.js';
  import { LEVELS } from '../lib/words.js';
  const pick = (i) => simulate(SCOPES[i]?.name ?? '', SCOPES[i] && { ...learned(SCOPES[i].words, now()), checks: $state.snapshot(app.p.checks) });
</script>

{#if app.reviewer}
  <div class="banner form">
    <label>Admin: chơi và luyện với từ của
      <select value={SCOPES.findIndex((s) => s.name === app.sim)} onchange={(e) => pick(e.target.value)}>
        <option value={-1}>Tiến độ thật</option>
        <option value={0}>{SCOPES[0].name}</option>
        {#each LEVELS as l}<optgroup label={l.name}>{#each SCOPES as s, i}{#if s.level === l}<option value={i}>{s.name}</option>{/if}{/each}</optgroup>{/each}
      </select>
    </label>
  </div>
{/if}
