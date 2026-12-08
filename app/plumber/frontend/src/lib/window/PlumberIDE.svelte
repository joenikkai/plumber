<script lang="ts">
    import Header from "$lib/components/plumber/PlumberHeader.svelte";
    import Content from "$lib/components/plumber/PlumberContent.svelte";
    import Error from "$lib/components/plumber/PlumberError.svelte";
    import { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { setContext } from "svelte";
    import { WORKSPACE } from "$lib/models/constants.data";

    let workspace = new Workspace();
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


