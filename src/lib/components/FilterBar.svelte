<script lang="ts">
  import FilterButton from "./FilterButton.svelte";

  let { years = [2026, 2025, 2024], selectedYear, onChange }: { 
    years?: number[]; 
    selectedYear: number; 
    onChange: (year: number) => void 
  } = $props();
</script>

<div class="filter-bar">
  {#each years as year (year)}
    <FilterButton 
      {year} 
      selected={year === selectedYear}
      onClick={() => onChange(year)}
    />
  {/each}
</div>

<style>
  .filter-bar {
    display: flex;
    gap: 16px;
    padding-left: var(--spacing-xl);
    padding-bottom: var(--spacing-xl);
    background-color: var(--color-background-primary);
  }
</style>
