<script lang="ts">
  import { SearchMode } from '#lib/components/search/defs.ts';
  import SidebarBox from '#lib/components/SidebarBox.svelte';
  import type { SectionEntry } from '#lib/store/variable.js';
  import filter from '#lib/util/filter.js';
  import { Input, Li, List } from 'flowbite-svelte';

  let { nav } : {
    nav: SectionEntry,
  } = $props();

  // filter
  let needle = $state('');
  const hidden = $derived( filter( nav, { keyword: [{ label: needle, fuzzy: false, type: SearchMode.keyword }] } ) );
</script>



{#snippet navItem( item: SectionEntry )}
  <Li>
    <!-- having to encode here but not in the corresponding anchor seems odd but it works ... -->
    <a href={`#${encodeURIComponent(item.extLabel)}`}>
      {item.label}
    </a>
    {#if Object.values(item.children).length}
      <List class="ml-4 list-[disclosure-closed]">
        {#each Object.values( item.children ).sort( (a,b) => a.label.localeCompare( b.label )) as entry (entry.label)}
          {#if !hidden.has( entry ) }
            {@render navItem( entry ) }
          {/if}
        {/each}
      </List>
    {/if}
  </Li>
{/snippet}

<SidebarBox title="Categories" classes="navBox flex flex-col px-0 w-full">
  <div class="px-4">
    <Input bind:value={needle} placeholder="Filter ..." />
  </div>

  <div class="mt-5 max-h-full overflow-y-auto overflow-x-hidden scrollbar-gutter-both px-1">
    <List class="list-[disclosure-closed]">
      {#each Object.values( nav.children ).sort( (a,b) => a.label.localeCompare( b.label )) as entry (entry.label)}
        {#if !hidden.has( entry ) }
          {@render navItem( entry ) }
        {/if}
      {/each}
    </List>
  </div>
</SidebarBox>
