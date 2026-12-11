<script lang="ts">
    import { CVGESSO, CVGESSO_ACTIONS, CVGESSO_COLLABORATE, CVGESSO_CONTAINER, CVGESSO_CURSOR, CVGESSO_DESIGN, CVGESSO_SHAPES, CVGESSO_TYPOGRAPHY } from '$lib/models/constants.data';
    import { CVGesso } from '$lib/StateMachines/CVGesso.svelte';
    import { onDestroy, onMount, setContext } from 'svelte';
    import Button from '$lib/components/ui/button/button.svelte';
    import { CVGessoCursor } from '$lib/StateMachines/CVGesso.Cursor.svelte';
    import { CVGessoContainer } from '$lib/StateMachines/CVGesso.Container.svelte';
    import { CVGessoShapes } from '$lib/StateMachines/CVGesso.Shapes.svelte';
    import { CVGessoDesign } from '$lib/StateMachines/CVGesso.Design.svelte';
    import { CVGessoCollaborate } from '$lib/StateMachines/CVGesso.Collaborate.svelte';
    import { CVGessoActions } from '$lib/StateMachines/CVGesso/CVGesso.Actions.svelte';
    import { CVGessoTypography } from '$lib/StateMachines/CVGesso.Typography.svelte';
    import type { StateNavigator } from '$lib/StateMachines/index.svelte';

    let gesso = new CVGesso();
    let cursor = new CVGessoCursor();
    let containers = new CVGessoContainer();
    let shapes = new CVGessoShapes();
    let design = new CVGessoDesign();
    let typography = new CVGessoTypography();
    let collaborate = new CVGessoCollaborate();
    let actions = new CVGessoActions();
    
    /**
     * cls means Class 
     * cls_t means Class type as per posix
     */
    type cls_t = 
          CVGessoCursor
        | CVGessoContainer
        | CVGessoShapes
        | CVGessoDesign
        | CVGessoCollaborate
        | CVGessoTypography
        | CVGessoActions
    ;

    let children_state_machines:{name:typeof gesso.State,snapshot:string,cls:cls_t}[] = [
        { name: "cursor", snapshot: CVGESSO_CURSOR,     cls: cursor, },
        { name: "containers", snapshot: CVGESSO_CONTAINER,  cls: containers, },
        { name: "shapes", snapshot: CVGESSO_SHAPES,     cls: shapes, },
        { name: "design", snapshot: CVGESSO_DESIGN,     cls: design, },
        { name: "typography", snapshot: CVGESSO_TYPOGRAPHY, cls: typography, },
        { name: "collaborate", snapshot: CVGESSO_COLLABORATE,   cls: collaborate, },
        { name: "actions", snapshot: CVGESSO_ACTIONS,    cls: actions, },
    ];
    
    let state_machines = [
        { name:"gesso", snapshot: CVGESSO, cls: gesso,},
        ...children_state_machines
    ];
    onMount(() =>   { state_machines.map(mach => mach.cls.DeserializeState()); });
    $effect(() =>   { state_machines.map(mach => mach.cls.SerializeState()); });
    onDestroy(() => { state_machines.map(mach => mach.cls.SerializeState()); });
    setContext(CVGESSO, gesso);

    let active_state:cls_t = $derived(children_state_machines.filter((arg) => arg.name === gesso.State)[0].cls)
</script>
<section
class="
w-full h-full
relative

overflow-hidden
">
    {@render FloatingKit()}
    {@render ActiveToolToggle()}
    {@render Gesso()}
</section>

{#snippet Gesso()}
    //
{/snippet}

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
            title={gesso.Describe(State)}
            onclick={() => gesso.Toggle(State)}
            ><Icon/></Button>
        {/each}
    </div>
{/snippet}


<!-- I DON'T KNOW HOW TO FIX THIS ERROR -->
{#snippet ActiveToolToggle()}
    <div 
    class="
    w-fit 
    flex flex-col gap-2
    absolute z-10 
    bottom-12 left-12
    
    rounded-md
    bg-neutral-900
    ">
    {#each active_state.PossibleStates as State}
        {@const Icon = active_state.GetIcon(State)}
        <Button
        class="
        hover:bg-neutral-700
        active:bg-neutral-800
        {active_state.State === State && " bg-neutral-800"}
        "
        onclick={() => {
            active_state.Toggle(State);
            gesso.SetIcon(gesso.State, active_state.GetIcon());
        }}
        title={active_state.Describe(State)}><Icon/></Button>
    {/each}

    </div>
{/snippet}