<script lang="ts">
    import { toTreeData, type UINode } from "$lib/canvas/index.svelte";
    import { UINODE } from "$lib/models/constants.data";
    import { Tree } from "@huyhoaqtr/shadcn-tree";
    import { getContext } from "svelte";

    let ui_tree = getContext<UINode>(UINODE);

</script>
<section
class="
w-full h-full
flex flex-col
">
    <div class="w-full grow flex flex-col"></div>
    <div class="w-full grow flex flex-col">
        <p>UI Tree</p>
        {#if typeof ui_tree !== 'string' && typeof ui_tree !== 'number' }
            <!-- <Tree data={toTreeData(ui_tree.children)} /> -->
        {/if}
    </div>
</section>