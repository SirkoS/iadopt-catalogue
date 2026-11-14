<script lang="ts">
  import { SearchMode, SearchModeClasses, type SearchOption } from '#lib/components/search/defs.ts';
  import SidebarBox from '#lib/components/SidebarBox.svelte';
  import type { SearchData } from '#lib/store/variable.ts';
  import { Button, Input, Li, List } from 'flowbite-svelte';

  let {
    data,
    onSelect,
  } : {
    data: SearchData,
    onSelect: (s: SearchOption) => void,
  } = $props();

  // render parameters
  const sortedData = $derived({
    ooi:      Object.keys(data.ooi).      sort( (a,b) => a.localeCompare( b ) ),
    matrix:   Object.keys(data.matrix).   sort( (a,b) => a.localeCompare( b ) ),
    context:  Object.keys(data.context).  sort( (a,b) => a.localeCompare( b ) ),
    property: Object.keys(data.property). sort( (a,b) => a.localeCompare( b ) ),
    statmod:  Object.keys(data.statmod).  sort( (a,b) => a.localeCompare( b ) ),
  });
  const renderParam = $state({
    ooi:      { title: 'Object of Interest',    type: SearchMode.ooi,       expanded: false, filter: '', },
    matrix:   { title: 'Matrix',                type: SearchMode.matrix,    expanded: false, filter: '', },
    context:  { title: 'Context Object',        type: SearchMode.context,   expanded: false, filter: '', },
    property: { title: 'Property',              type: SearchMode.property,  expanded: false, filter: '', },
    statmod:  { title: 'Statistical Modifier',  type: SearchMode.statMod,   expanded: false, filter: '', },
  });
  const filtered = $derived({
    ooi:      sortedData.ooi.filter(      (el) => el.includes( renderParam.ooi.filter ) ),
    matrix:   sortedData.matrix.filter(   (el) => el.includes( renderParam.matrix.filter ) ),
    context:  sortedData.context.filter(  (el) => el.includes( renderParam.context.filter ) ),
    property: sortedData.property.filter( (el) => el.includes( renderParam.property.filter ) ),
    statmod:  sortedData.statmod.filter(  (el) => el.includes( renderParam.statmod.filter ) ),
  });

  // max number of variables shown in reduced mode
  const SHOWN_VARIABLES_REDUCED = 5;
</script>


{#snippet renderFacet( param: typeof renderParam.ooi, allItems: string[], items: string[] )}

  {#if allItems.length}
    <div class="mb-1">
      <div class="px-3 py-1
        text-sm font-semibold text-center text-nowrap rounded-lg w-full
        text-black
        iadopt bg {SearchModeClasses[ param.type ]}
      ">
        {param.title}
      </div>
      {#if allItems.length > SHOWN_VARIABLES_REDUCED}
        <div class="px-3 pt-3 w-full flex flex-row gap-2">
          <Button size="xs" outline color="dark"
                  class="px-5 py-1 ring-transparent! text-nowrap"
                  onclick={() => param.expanded = !param.expanded}
                  disabled={items.length <= SHOWN_VARIABLES_REDUCED}>
            {#if param.expanded}
              show less
            {:else}
              show all
            {/if}
          </Button>
          <Input size="sm"
                 placeholder="Filter ..."
                 bind:value={param.filter}
          />
        </div>
      {/if}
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

    </div>
  {/if}

{/snippet}


<SidebarBox title="Filter" classes="navBox flex flex-col px-0">

  <div class="max-h-full overflow-y-auto overflow-x-hidden box-border scrollbar-gutter-both px-1">
    {@render renderFacet( renderParam.ooi,      sortedData.ooi,       filtered.ooi )}
    {@render renderFacet( renderParam.property, sortedData.property,  filtered.property )}
    {@render renderFacet( renderParam.matrix,   sortedData.matrix,    filtered.matrix )}
    {@render renderFacet( renderParam.context,  sortedData.context,   filtered.context )}
    {@render renderFacet( renderParam.statmod,  sortedData.statmod,   filtered.statmod )}
  </div>

</SidebarBox>
