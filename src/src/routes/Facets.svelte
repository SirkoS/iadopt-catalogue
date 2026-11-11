<script lang="ts">
  import { SearchMode, SearchModeClasses, type SearchOption } from '#lib/components/search/defs.ts';
  import SidebarBox from '#lib/components/SidebarBox.svelte';
  import type { SearchData } from '#lib/store/variable.ts';
  import { Button, Li, List } from 'flowbite-svelte';

  let {
    data,
    onSelect,
  } : {
    data: SearchData,
    onSelect: (s: SearchOption) => void,
  } = $props();

  // render parameters
  const renderParam = $state({
    ooi:      { title: 'Object of Interest',    type: SearchMode.ooi,       expanded: false, },
    matrix:   { title: 'Matrix',                type: SearchMode.matrix,    expanded: false, },
    context:  { title: 'Context Object',        type: SearchMode.context,   expanded: false, },
    property: { title: 'Property',              type: SearchMode.property,  expanded: false, },
    statmod:  { title: 'Statistical Modifier',  type: SearchMode.statMod,   expanded: false, },
  });

  // max number of variables shown in reduced mode
  const SHOWN_VARIABLES_REDUCED = 5;
</script>


{#snippet renderFacet( param: typeof renderParam.ooi, items: string[] )}

  {#if items.length}
    <div class="mb-2">
      <div class="px-3 py-1
        text-sm font-semibold text-center text-nowrap rounded-lg w-full
        text-black
        iadopt bg {SearchModeClasses[ param.type ]}
      ">
        {param.title}
      </div>
      <List class="px-5 py-2 list-outside text-[95%]">
        {#each items.slice( 0, param.expanded ? undefined : SHOWN_VARIABLES_REDUCED ) as item (item)}
          <Li>
            <Button shadow={false} outline={false}
                    class="ring-transparent! p-0 font-normal text-gray-900 dark:text-gray-200 cursor-pointer text-left"
                    onclick={() => onSelect({ label: item, type: param.type, fuzzy: false })}>
              {item}
            </Button>
          </Li>
        {/each}
      </List>

      {#if items.length > SHOWN_VARIABLES_REDUCED}
        <Button size="xs" outline color="dark"
                class="ml-5 px-5 py-1 ring-transparent!"
                onclick={() => param.expanded = !param.expanded}>
          {#if param.expanded}
            show less
          {:else}
            show all
          {/if}
        </Button>
      {/if}
    </div>
  {/if}

{/snippet}


<SidebarBox title="Filter" classes="navBox flex flex-col px-0">

  <div class="max-h-full overflow-y-auto overflow-x-hidden box-border scrollbar-gutter-both px-1">
    {@render renderFacet( renderParam.ooi,      Object.keys(data.ooi).sort( (a,b) => a.localeCompare( b ) ) )}
    {@render renderFacet( renderParam.property, Object.keys(data.property).sort( (a,b) => a.localeCompare( b ) ) )}
    {@render renderFacet( renderParam.matrix,   Object.keys(data.matrix).sort( (a,b) => a.localeCompare( b ) ) )}
    {@render renderFacet( renderParam.context,  Object.keys(data.context).sort( (a,b) => a.localeCompare( b ) ) )}
    {@render renderFacet( renderParam.statmod,  Object.keys(data.statmod).sort( (a,b) => a.localeCompare( b ) ) )}
  </div>

</SidebarBox>
