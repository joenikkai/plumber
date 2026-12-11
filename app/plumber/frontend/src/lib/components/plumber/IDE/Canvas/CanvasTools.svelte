<script lang="ts">
    import { CVTOOLS } from "$lib/models/constants.data";
    import { CVTools } from "$lib/StateMachines/CVTools/CVTools.svelte";
    import { onDestroy, onMount, setContext } from "svelte";
    import Button from "$lib/components/ui/button/button.svelte";

    let tools = new CVTools();
    onMount(() => { tools.DeserializeState(); });
    $effect(() => { tools.SerializeState(); });
    onDestroy(() => { tools.SerializeState(); });
    setContext(CVTOOLS, tools);
    let PlumberComponent = $derived(tools.GetComponent());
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
                    "relative rounded-t-full rounded-b-none border-0 m-0 transition-colors",
                    isActive
                        ? "tab-active -mb-px z-10"
                        : "bg-neutral-800 hover:bg-neutral-700/50"
                ].join(" ") + "hover:bg-transparent"}
                title={tools.Describe(State)}
                onclick={() => tools.Toggle(State)}
            >
                <Icon/>
            </Button>
        {/each}
    </div>
{/snippet}

<style>
    :global(.tab-active) {
        --tab-color: #171717;  /* = Tailwind neutral-900, must match panel below */
        --tab-radius: 12px;    /* = w-3 / h-3 */
        background: var(--tab-color) !important;
        color: #fafafa;
        overflow: visible !important;
    }

    :global(.tab-active)::before,
    :global(.tab-active)::after {
        content: "";
        position: absolute;
        bottom: 0;
        width: var(--tab-radius);
        height: var(--tab-radius);
        background: var(--tab-color);
        pointer-events: none;
    }

    :global(.tab-active)::before {
        left: calc(-1 * var(--tab-radius));
        background: radial-gradient(
            circle at top left,
            transparent var(--tab-radius),
            var(--tab-color) var(--tab-radius)
        );
    }

    :global(.tab-active)::after {
        right: calc(-1 * var(--tab-radius));
        background: radial-gradient(
            circle at top right,
            transparent var(--tab-radius),
            var(--tab-color) var(--tab-radius)
        );
    }
</style>