<script lang="ts">
    import Header from "$lib/components/plumber/PlumberHeader.svelte";
    import Content from "$lib/components/plumber/PlumberContent.svelte";
    import Error from "$lib/components/plumber/PlumberError.svelte";
    import { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { onDestroy, onMount, setContext } from "svelte";
    import { WORKSPACE } from "$lib/models/constants.data";

    let workspace = new Workspace();
    onMount(()=>{
        workspace.DeserializeState();
    });
    $effect(() => {
        workspace.SerializeState();
    });
    onDestroy(() => {
        workspace.SerializeState();
    });

    setContext(WORKSPACE,workspace);
</script>
<section
class="
w-full h-full
bg-neutral-900
relative
flex flex-col
">
    <Header/>
    <Content/>
    <Error/>
</section>


