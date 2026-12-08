<script lang="ts">
    import { WORKSPACE } from "$lib/models/constants.data";
    import type { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { getContext } from "svelte";

    let workspace:Workspace = getContext(WORKSPACE);
    let PlumberComponent = $derived(workspace.GetComponent())
</script>
<section
class="
w-fit h-full
grow

p-2 

border border-neutral-800
rounded-md 
">
    <PlumberComponent/>
</section>