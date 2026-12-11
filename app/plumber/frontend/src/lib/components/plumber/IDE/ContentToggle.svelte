<script lang="ts">
    import { WORKSPACE } from "$lib/models/constants.data";
    import type { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { getContext } from "svelte";
    import Button from "$lib/components/ui/button/button.svelte";

    let workspace: Workspace = getContext(WORKSPACE);
</script>

<section
    class="
h-full min-w-fit

flex flex-col
justify-between
items-center

box-border border border-neutral-800
rounded-md

py-2
px-1
"
>
    {@render FirstToggles()}
</section>



{#snippet FirstToggles()}
    <div class="w-fit flex flex-col gap-3">
        {#each workspace.PossibleStates as State}
            {@const Icon = workspace.GetIcon(State)}
            {#if State !== "settings"}
                <Button
                    class={`
                    h-11
                    bg-transparent 
                    border-0
                    hover:bg-neutral-700 active:bg-neutral-800 ${workspace.State === State && 'bg-neutral-800'}
                    `}
                    onclick={() => workspace.Toggle(State)}
                >
                    <Icon class="size-6" stroke-width={1.5} />
                </Button>
            {/if}
        {/each}
    </div>
    {@const Settigs2Icon = workspace.GetIcon("settings")}
    <Button
        class={`
    bg-transparent 
    border-0
    hover:bg-neutral-700 active:bg-neutral-800 ${workspace.State === "settings" && "bg-neutral-800"}
    `}
        onclick={() => workspace.Toggle("settings")}
    >
        <Settigs2Icon class="size-6" stroke-width={1.5} />
    </Button>
{/snippet}
