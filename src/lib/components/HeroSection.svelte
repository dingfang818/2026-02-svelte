<script lang="ts">
  let { text }: { text: string } = $props();
</script>

<section class="hero">
  <p>{text}</p>
</section>

<style>
  .hero {
    padding: 160px var(--spacing-xl);
    background-color: var(--color-background-primary);
  }

  p {
    margin: 0;
    max-width: 893px;
    font-family: var(--font-primary);
    font-size: var(--spacing-lg);
    font-weight: 500;
    color: var(--color-content-primary);
    line-height: 1.4;
  }
</style>
