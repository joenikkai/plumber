<script lang="ts">
    import { CVGESSO, CVGESSO_CURSOR } from "$lib/models/constants.data";
    import { CVGessoCursor } from "$lib/StateMachines/CVGesso.Cursor.svelte";
    import { getContext, onDestroy, onMount, setContext } from "svelte";
    import Button from "../ui/button/button.svelte";
    import type { CVGesso } from "$lib/StateMachines/CVGesso.svelte";

    let cvgesso = getContext<CVGesso>(CVGESSO);

    let cursor = new CVGessoCursor();
    onMount(() => { cursor.DeserializeState(); });
    $effect(() => { cursor.SerializeState(); });
    onDestroy(() => { cursor.SerializeState(); });
    setContext(CVGESSO_CURSOR,cursor);

</script>
<section
class="
w-fit h-fit 
flex flex-col gap-2
">
    {#each cursor.PossibleStates as State}
        {@const Icon = cursor.GetIcon(State)}
        <Button
        class="
        hover:bg-neutral-700
        active:bg-neutral-800
        {cursor.State === State && " bg-neutral-800"}
        "
        onclick={() => {
            cursor.Toggle(State);
            cvgesso.SetIcon('cursor',cursor.GetIcon());
        }}
        title={State}><Icon/></Button>
    {/each}
</section>