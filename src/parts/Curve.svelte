<script>
  let { n } = $props();
  const PATH = ['M8 14H72', 'M8 42L72 12', 'M8 24Q32 58 44 44T72 18', 'M8 10L72 46'];
</script>

<svg viewBox="0 0 80 56" aria-hidden="true"><path d={PATH[n - 1]} /></svg>
