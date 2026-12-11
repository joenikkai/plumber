<script lang="ts">
    import { CVINSPECTOR } from '$lib/models/constants.data';
    import { CVInspector } from '$lib/StateMachines/CVInspector/CVInspector.svelte';
    import { onDestroy, onMount, setContext } from 'svelte';
    import Button from '$lib/components/ui/button/button.svelte';


    let inspector = new CVInspector();

    onMount(() => { inspector.DeserializeState(); });
    $effect(() => { inspector.SerializeState(); });
    onDestroy(() => { inspector.SerializeState(); });
    setContext(CVINSPECTOR,inspector);

    let PlumberComponent = $derived(inspector.GetComponent())
</script>
<section
class="
w-full h-full 
"
>
    {@render InspectorToggle()}
    <PlumberComponent/>
</section>

{#snippet InspectorToggle()}
    <div class="w-full h-fit flex flex-wrap gap-2 p-2 justify-center items-center content-center bg-neutral-800 ">
        {#each inspector.PossibleStates as State} 
            {@const Icon = inspector.GetIcon(State)}
            <Button
            class=" {inspector.State === State? " bg-neutral-900 ":" bg-neutral-800 "} hover:bg-neutral-800 active:bg-neutral-800"
            title={inspector.Describe(State)}
            onclick={() => { inspector.Toggle(State); }}
            ><Icon/></Button>
        {/each}
    </div>
{/snippet}