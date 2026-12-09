<script lang="ts">
    import { CVGESSO } from '$lib/models/constants.data';
    import { CVGesso } from '$lib/StateMachines/CVGesso.svelte';
    import { onDestroy, onMount, setContext } from 'svelte';
    import Button from '../ui/button/button.svelte';

    let gesso = new CVGesso();
    onMount(() => { gesso.DeserializeState() });
    $effect(() => { gesso.SerializeState() });
    onDestroy(() => { gesso.SerializeState() });
    setContext(CVGESSO, gesso);

    let PlumberComponent = $derived(gesso.GetComponent())
</script>
<section
class="
w-full h-full
relative

overflow-hidden
">
    {@render FloatingKit()}
    {@render ActiveToolToggle()}
</section>

{#snippet FloatingKit()}
    <div 
    class="
    w-fit h-fit 
    
    bg-neutral-800

    rounded-full flex gap-3
    p-2

    absolute
    top-1/12
    left-1/2
    -translate-1/2

    ">
        {#each gesso.PossibleStates as State}
            {@const Icon = gesso.GetIcon(State)}
            <Button
            class={`
            p-4
            rounded-full
            ${gesso.State === State? " bg-neutral-900" : " bg-neutral-800"}
            hover:bg-neutral-700
            `}
            title={State}
            onclick={() => gesso.Toggle(State)}
            ><Icon/></Button>
        {/each}
    </div>
{/snippet}

{#snippet ActiveToolToggle()}
    <div 
    class="
    w-fit 
    flex flex-col gap-2
    absolute z-10 
    bottom-12 left-12
    ">
        <PlumberComponent/>
    </div>
{/snippet}