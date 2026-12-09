<script lang="ts">
    import { WORKSPACE } from "$lib/models/constants.data";
    import type { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { getContext } from "svelte";

    let workspace:Workspace = getContext(WORKSPACE);
    let PlumberComponent = $derived(workspace.GetComponent())
</script>
<section
class="w-full h-full">
    <PlumberComponent/>
</section>