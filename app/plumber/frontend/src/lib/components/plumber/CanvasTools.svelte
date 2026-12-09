<script lang="ts">
    import { CVTOOLS } from '$lib/models/constants.data';
    import { CVTools } from '$lib/StateMachines/CVTools.svelte';
    import { onDestroy, onMount, setContext } from 'svelte';
    import Button from '../ui/button/button.svelte';

    let tools = new CVTools();
    onMount(() => {tools.DeserializeState();});
    $effect(() => {tools.SerializeState();});
    onDestroy(() => {tools.SerializeState();});
    setContext(CVTOOLS,tools);
    let PlumberComponent = $derived(tools.GetComponent())
</script>
<section
class="
m-2
flex flex-col
">
    {@render CVToolsToggle()}
    <div class="w-full">
        <PlumberComponent/>
    </div>
</section>


{#snippet CVToolsToggle()}
    <div class="w-full h-fit flex gap-3 justify-end">
        {#each tools.PossibleStates as State}
            {@const Icon = tools.GetIcon(State)}
            <Button title={State} onclick={() => tools.Toggle(State)}><Icon/></Button>
        {/each}
    </div>
{/snippet}