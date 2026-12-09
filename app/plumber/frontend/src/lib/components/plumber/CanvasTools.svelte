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

<section class="flex flex-col">
    {@render CVToolsToggle()}
    <div class="w-full bg-neutral-900">
        <PlumberComponent/>
    </div>
</section>

{#snippet CVToolsToggle()}
    <div class="w-full h-fit px-4 flex gap-3 justify-end bg-neutral-800">
        {#each tools.PossibleStates as State (State)}
            {@const Icon = tools.GetIcon(State)}
            {@const isActive = tools.State === State}
            <Button
                class={[
                    'relative rounded-t-full rounded-b-none border-0 m-0 transition-colors',
                    isActive
                        ? 'tab-active -mb-px z-10'
                        : 'bg-neutral-800 hover:bg-neutral-700/50'
                ].join(' ')}
                title={State}
                onclick={() => tools.Toggle(State)}
            >
                <Icon/>
            </Button>
        {/each}
    </div>
{/snippet}

<style>
    :global(.tab-active) {
        /* Must match the content panel below */
        --tab-color: #171717;      /* = Tailwind neutral-900 */
        --tab-radius: 12px;        /* = w-3 / h-3, and = your gap-3 */
        background: var(--tab-color) !important;
        color: #fafafa;
        overflow: visible !important; /* in case Button clips */
    }

    :global(.tab-active)::before,
    :global(.tab-active)::after {
        content: '';
        position: absolute;
        bottom: 0;
        width: var(--tab-radius);
        height: var(--tab-radius);
        background: var(--tab-color);
        pointer-events: none;
    }

    /* Left flare: concave arc curving from the tab's left edge into the strip */
    :global(.tab-active)::before {
        left: calc(-1 * var(--tab-radius));
        background: radial-gradient(
            circle at top left,
            transparent var(--tab-radius),
            var(--tab-color) var(--tab-radius)
        );
    }

    /* Right flare: mirror image */
    :global(.tab-active)::after {
        right: calc(-1 * var(--tab-radius));
        background: radial-gradient(
            circle at top right,
            transparent var(--tab-radius),
            var(--tab-color) var(--tab-radius)
        );
    }
</style>