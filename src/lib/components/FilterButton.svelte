<script lang="ts">
  let { year, selected = false, onClick = () => {} }: { year: number; selected?: boolean; onClick?: () => void } = $props();
</script>

<button class="filter-btn" class:selected onclick={onClick}>
  <p>{year}</p>
</button>

<style>
  .filter-btn {
    padding: var(--spacing-xxs) var(--spacing-xs);
    border: none;
    border-radius: 999px;
    font-family: var(--font-primary);
    font-size: 24px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    background-color: transparent;
    color: var(--color-filters-text-default);
  }

  .filter-btn p {
    margin: 0;
    text-align: center;
    white-space: nowrap;
  }

  .filter-btn:hover {
    opacity: 0.8;
  }

  .filter-btn.selected {
    background-color: var(--color-filters-selected);
    color: var(--color-filters-text-selected);
  }
</style>
