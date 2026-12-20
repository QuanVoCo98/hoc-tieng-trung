<script>
  import Land from './Land.svelte';
  let { title, text } = $props();
</script>

<section class="hero sm">
  <Land />
  <div class="in"><h1>{title}</h1><p>{text}</p></div>
</section>
