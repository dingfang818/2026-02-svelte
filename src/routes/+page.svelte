<script lang="ts">
  import TopBar from "$lib/components/TopBar.svelte";
  import HeroSection from "$lib/components/HeroSection.svelte";
  import FilterBar from "$lib/components/FilterBar.svelte";
  import ProjectGrid from "$lib/components/ProjectGrid.svelte";
  import Footer from "$lib/components/Footer.svelte";
  import { projects } from "$lib/data/projects";

  let selectedYear = $state(2026);

  $effect(() => {
    console.log("Selected year:", selectedYear);
  });

  const topBarLinks = [
    { label: "About", href: "#about" },
    { label: "@webdesign_ddc", href: "#contact" },
  ];

  const heroText =
    "This archive collects the best outcomes of the Web Design Laboratory in Communication Design, Politecnico di Milano. The laboratory is directed by Umberto Tolino, Christian Mazzoleni, Francesco di Gioia and Tommaso Negri with love.";

  const years = [2026, 2025, 2024];

  const filteredProjects = projects.filter((p) => p.year === selectedYear);
</script>

<TopBar logo="W–D" links={topBarLinks} />
<HeroSection text={heroText} />
<FilterBar {years} {selectedYear} onChange={(year) => (selectedYear = year)} />
<ProjectGrid projects={filteredProjects} />
<Footer />

<style>
  :global(body) {
    background-color: var(--color-background-primary);
    color: var(--color-content-primary);
    font-family: var(--font-primary);
  }
</style>

