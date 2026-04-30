<script lang="ts">
  let { title, year, image, href = "/" }: { title: string; year: number; image: string; href?: string } = $props();
</script>

<a {href} class="card">
  <div class="image">
    <img src={image} alt={title} />
  </div>
  <div class="content">
    <div class="text">
      <p class="title">{title}</p>
      <p class="year">/ {year}</p>
    </div>
    <svg class="arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>
</a>

<style>
  .card {
    display: flex;
    flex-direction: column;
    gap: 0;
    background-color: var(--color-background-primary);
    border-radius: 0;
    overflow: hidden;
    text-decoration: none;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .card:hover {
    opacity: 0.8;
  }

  .image {
    width: 100%;
    aspect-ratio: 664 / 401;
    overflow: hidden;
  }

  .image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-xs) var(--spacing-xs) 0 var(--spacing-xs);
  }

  .text {
    display: flex;
    gap: 8px;
    align-items: center;
    font-family: var(--font-primary);
    font-size: 24px;
    font-weight: 500;
  }

  .title {
    margin: 0;
    color: var(--color-content-primary);
  }

  .year {
    margin: 0;
    color: var(--color-content-secondary);
  }

  .arrow {
    width: 24px;
    height: 24px;
    color: var(--color-content-primary);
  }
</style>
