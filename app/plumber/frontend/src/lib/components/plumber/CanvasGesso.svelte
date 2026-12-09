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
</script>
<section
class="
w-full h-full
relative
">
    {@render FloatingKit()}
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