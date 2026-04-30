<script lang="ts">
  let { logo = "W–D", links = [] }: { logo?: string; links?: Array<{ label: string; href: string }> } = $props();
</script>

<header>
  <div class="container">
    <p class="logo">{logo}</p>
    <nav class="right">
      {#each links as link}
        <a href={link.href} class="link">{link.label}</a>
      {/each}
    </nav>
  </div>
</header>

<style>
  header {
    background-color: var(--color-background-primary);
    padding: var(--spacing-xs) var(--spacing-xl);
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1512px;
    margin: 0 auto;
  }

  .logo {
    font-family: var(--font-primary);
    font-size: 24px;
    font-weight: 700;
    color: var(--color-content-primary);
    margin: 0;
  }

  .right {
    display: flex;
    gap: var(--spacing-md);
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .link {
    font-family: var(--font-primary);
    font-size: 24px;
    font-weight: 500;
    color: var(--color-content-primary);
    text-decoration: none;
    transition: opacity 0.2s;
  }

  .link:hover {
    opacity: 0.7;
  }
</style>
