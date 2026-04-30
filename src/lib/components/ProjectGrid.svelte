<script lang="ts">
  import ProjectCard from "./ProjectCard.svelte";

  interface Project {
    id: string;
    title: string;
    year: number;
    image: string;
    href: string;
  }

  let { projects = [] }: { projects?: Project[] } = $props();
</script>

<div class="grid">
  {#each projects as project (project.id)}
    <ProjectCard 
      title={project.title}
      year={project.year}
      image={project.image}
      href={project.href}
    />
  {/each}
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-sm);
    padding: 0 var(--spacing-xl);
    background-color: var(--color-background-primary);
  }

  @media (max-width: 768px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
