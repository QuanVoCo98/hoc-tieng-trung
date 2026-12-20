<script>
  let { t } = $props();
  const petals = [...Array(24).keys()];
  const size = $derived(t.length === 1 ? 78 : t.length === 2 ? 52 : 34);
</script>

<svg class="plate shadow" viewBox="0 0 200 200" role="img" aria-label={t}>
  <circle cx="100" cy="100" r="98" fill="#fff" />
  <circle cx="100" cy="100" r="93" fill="none" stroke="#1746a2" stroke-width="3" />
  {#each petals as i}
    <path transform="rotate({i * 15} 100 100)" d="M100 12q9 9 0 20q-9-11 0-20" fill={i % 6 ? '#2c62c8' : '#d9362b'} />
  {/each}
  <circle cx="100" cy="100" r="64" fill="#f3f7ff" stroke="#1746a2" stroke-width="1.5" />
  <text class="zh" x="100" y="102" text-anchor="middle" dominant-baseline="central" style="font-size:{size}px">{t}</text>
</svg>
