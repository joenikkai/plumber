<script lang="ts">
    import { CVGESSO, CVGESSO_CONTAINER } from "$lib/models/constants.data";
    import { CVGessoContainer } from "$lib/StateMachines/CVGesso.Container.svelte";
    import { getContext, onDestroy, onMount, setContext } from "svelte";
    import Button from "../ui/button/button.svelte";
    import type { CVGesso } from "$lib/StateMachines/CVGesso.svelte";

    let cvgesso = getContext<CVGesso>(CVGESSO);

    let container = new CVGessoContainer();
    onMount(() => { container.DeserializeState(); });
    $effect(() => { container.SerializeState(); });
    onDestroy(() => { container.SerializeState(); });
    setContext(CVGESSO_CONTAINER,container);

</script>
<section
class="
w-fit h-fit 
flex flex-col gap-2
">
    {#each container.PossibleStates as State}
        {@const Icon = container.GetIcon(State)}
        <Button
        class="
        hover:bg-neutral-700
        active:bg-neutral-800
        {container.State === State && " bg-neutral-800"}
        "
        onclick={() => {
            container.Toggle(State);
            cvgesso.SetIcon('containers',container.GetIcon());
        }}
        title={State}><Icon/></Button>
    {/each}
</section>