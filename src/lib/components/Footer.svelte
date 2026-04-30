<script lang="ts">
  let { logoSrc, alt = "Politecnico di Milano" }: { logoSrc?: string; alt?: string } = $props();
</script>

<footer class="footer">
  <div class="container">
    {#if logoSrc}
      <img src={logoSrc} alt={alt} class="logo" />
    {:else}
      <div class="logo-text">
        <span>Politecnico di Milano</span>
      </div>
    {/if}
  </div>
</footer>

<style>
  .footer {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-xs) var(--spacing-xl);
    background-color: var(--color-background-primary);
    overflow: hidden;
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 1512px;
    margin: 0 auto;
  }

  .logo {
    height: 78px;
    width: 201px;
    object-fit: cover;
  }

  .logo-text {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 78px;
    font-family: var(--font-primary);
    font-size: 18px;
    font-weight: 500;
    color: var(--color-content-primary);
  }

  .logo-text span {
    text-align: center;
  }
</style>
