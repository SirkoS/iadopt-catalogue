<script lang="ts" generics="T">
  import { SearchMode, SearchModeClasses } from '#lib/components/search/defs.ts';
  import SidebarBox from '#lib/components/SidebarBox.svelte';
  import { Button, Input, Li, List } from 'flowbite-svelte';
  import type { FacetContent, RenderContent, SelectedContent } from './Facets';
  import type { Snippet } from 'svelte';
  import { resolve } from '$app/paths';

  let {
    title,
    data,
    onSelect,
    onNavigate,
    doRender = (s: T) => String(s),
    empty,
  } : {
    /** title of the sidebar box*/
    title:      string,
    /** data to be rendered */
    data:       FacetContent<T>,
    /* callback for selected element - use either onNavigate or onSelect but not both **/
    onSelect?:   (s: SelectedContent<T>) => void,
    /* callback for navigation - use either onNavigate or onSelect but not both **/
    onNavigate?: (s: SelectedContent<T>) => string,
    /** rendering individual element from the data*/
    doRender?:   (v: T) => string,
    /** alternative content when no data is provided */
    empty?:     Snippet,
  } = $props();

  // sorted list of items
  // prerendering each one
  const formatElements = (els?: T[]) => {
    return els
      ?.map( (el) => ({ el, label: doRender( el ) ?? '' }) )
      ?.sort( (a: RenderContent<T>, b: RenderContent<T>) => a.label.localeCompare( b.label ) );
  };
  const sortedData = $derived({
    ooi:      formatElements( data.ooi ),
    matrix:   formatElements( data.matrix ),
    context:  formatElements( data.context ),
    property: formatElements( data.property ),
    statmod:  formatElements( data.statmod ),
  });

  // state of facet
  const renderParam = $state({
    ooi:      { title: 'Object of Interest',    type: SearchMode.ooi,       expanded: false,  filter: '', },
    matrix:   { title: 'Matrix',                type: SearchMode.matrix,    expanded: false,  filter: '', },
    context:  { title: 'Context Object',        type: SearchMode.context,   expanded: false,  filter: '', },
    property: { title: 'Property',              type: SearchMode.property,  expanded: false,  filter: '', },
    statmod:  { title: 'Statistical Modifier',  type: SearchMode.statMod,   expanded: false,  filter: '', },
  });

  // currently visible items
  const filtered = $derived({
    ooi:      sortedData.ooi      ?.filter( (el) => el.label.includes( renderParam.ooi.filter ) ),
    matrix:   sortedData.matrix   ?.filter( (el) => el.label.includes( renderParam.matrix.filter ) ),
    context:  sortedData.context  ?.filter( (el) => el.label.includes( renderParam.context.filter ) ),
    property: sortedData.property ?.filter( (el) => el.label.includes( renderParam.property.filter ) ),
    statmod:  sortedData.statmod  ?.filter( (el) => el.label.includes( renderParam.statmod.filter ) ),
  });

  // max number of variables shown in reduced mode
  const SHOWN_VARIABLES_REDUCED = 5;

  // show facets only when there is content
  const hasContent = $derived( data.ooi?.length || data.matrix?.length || data.context?.length || data.property?.length || data.statmod?.length );
</script>


{#snippet renderFacet( param: typeof renderParam.ooi, allItems?: RenderContent<T>[], items?: RenderContent<T>[] )}

  {#if items && allItems && allItems.length}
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
              show more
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
            {#if onNavigate}
              <a href={resolve(onNavigate({ type: param.type, item: item.el }))}
                 class="hover:underline">
                {item.label}
              </a>
            {:else}
              <Button shadow={false} outline={false}
                      class="ring-transparent! p-0 font-normal text-gray-900 dark:text-gray-200 cursor-pointer text-left
                        hover:underline"
                      onclick={() => onSelect!({ type: param.type, item: item.el })}>
                {item.label}
              </Button>
            {/if}
          </Li>
        {/each}
      </List>

    </div>
  {/if}

{/snippet}

<SidebarBox title={title} classes="navBox flex flex-col px-0">

  {#if hasContent}
    <div class="max-h-full overflow-y-auto overflow-x-hidden box-border scrollbar-gutter-both px-1">
      {@render renderFacet( renderParam.ooi,      sortedData.ooi,       filtered.ooi )}
      {@render renderFacet( renderParam.property, sortedData.property,  filtered.property )}
      {@render renderFacet( renderParam.matrix,   sortedData.matrix,    filtered.matrix )}
      {@render renderFacet( renderParam.context,  sortedData.context,   filtered.context )}
      {@render renderFacet( renderParam.statmod,  sortedData.statmod,   filtered.statmod )}
    </div>
  {:else}
    {@render empty?.()}
  {/if}

</SidebarBox>
