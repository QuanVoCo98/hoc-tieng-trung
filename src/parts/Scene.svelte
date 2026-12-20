<script>
  let { scene, talk = '' } = $props();
  let box;
  $effect(() => { for (const g of box.querySelectorAll('g[data-who]')) g.classList.toggle('dim', !!talk && g.dataset.who !== talk); });
</script>

<div class="scene" bind:this={box}><svg viewBox="0 0 640 400" role="img" aria-label={scene.title}>{@html scene.art}</svg></div>
