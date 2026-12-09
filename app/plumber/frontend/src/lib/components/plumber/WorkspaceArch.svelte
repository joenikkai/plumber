<script lang="ts">
    import { BENCH_ARCH } from '$lib/models/constants.data';
    import { BenchArch } from '$lib/StateMachines/BenchArch.svelte';
    import { getContext, onDestroy, onMount, setContext } from 'svelte';
    import InputGroup from '../ui/input-group/input-group.svelte';
    import Label from '../ui/label/label.svelte';
    import Input from '../ui/input/input.svelte';

    let bench:BenchArch = new BenchArch();
    onMount(() => {bench.SerializeState()});
    $effect(() => {bench.DeserializeState()});
    onDestroy(() => {bench.DeserializeState()});
    setContext(BENCH_ARCH,bench);
    let PlumberComponent = $derived(bench.GetComponent())
</script>
<section
class="
w-full h-full 

relative
">
    {@render BenchArchToggle()}
    <PlumberComponent/>
</section>

{#snippet BenchArchToggle()}
    <InputGroup class="w-fit h-fit bg-transparent absolute z-10 bottom-0 right-0 border-0 gap-2">
        {#each bench.PossibleStates as State}
            {@const Icon = bench.GetIcon(State)}
            <Input class="hidden" type="radio" id={State} onclick={() => bench.Toggle(State)} />
            <Label class="w-12 h-12 border-0  hover:opacity-100  {bench.State !== State? " opacity-90 bg-neutral-300 text-neutral-900 " : " opacity-60 bg-neutral-800 text-neutral-100 "} rounded-md flex justify-center items-center  "  for={State}><Icon/></Label>
        {/each}
    </InputGroup>
{/snippet}