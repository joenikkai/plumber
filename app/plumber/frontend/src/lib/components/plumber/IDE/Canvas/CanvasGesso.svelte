<script lang="ts">
    import { CVGESSO, CVGESSO_ACTIONS, CVGESSO_COLLABORATE, CVGESSO_CONTAINER, CVGESSO_CURSOR, CVGESSO_DESIGN, CVGESSO_SHAPES, CVGESSO_TYPOGRAPHY } from '$lib/models/constants.data';
    import { onDestroy, onMount, setContext } from 'svelte';
    import Button from '$lib/components/ui/button/button.svelte';
    import { CVGessoCursor } from '$lib/StateMachines/CVGesso/CVGesso.Cursor.svelte';
    import { CVGessoContainer } from '$lib/StateMachines/CVGesso/CVGesso.Container.svelte';
    import { CVGessoShapes } from '$lib/StateMachines/CVGesso/CVGesso.Shapes.svelte';
    import { CVGessoDesign } from '$lib/StateMachines/CVGesso/CVGesso.Design.svelte';
    import { CVGessoCollaborate } from '$lib/StateMachines/CVGesso/CVGesso.Collaborate.svelte';
    import { CVGessoTypography } from '$lib/StateMachines/CVGesso/CVGesso.Typography.svelte';
    import { CVGessoActions } from '$lib/StateMachines/CVGesso/CVGesso.Actions.svelte';
    import { CVGesso } from '$lib/StateMachines/CVGesso/CVGesso.svelte';
    import {Leafer,Rect} from "leafer-ui"



   let container:HTMLDivElement;
   let leaferInstance:Leafer|undefined;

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

    $effect(() => {
        /**
         * save state
         */
        state_machines.map(mach => mach.cls.SerializeState());
        
        if (container && !leaferInstance) {
            leaferInstance = new Leafer({
                view: container,
                width:container.clientWidth,
                height:container.clientHeight,
            })
            const rect = new Rect({
                x: 100,
                y: 100,
                width: 200,
                height: 200,
                fill: '#32cd79',
                draggable: true,
            });
            leaferInstance.add(rect);
        }

        return () => {
            if (leaferInstance) {
                leaferInstance.destroy();
                leaferInstance = undefined;
            }
        }
    });
    
    onDestroy(() => { state_machines.map(mach => mach.cls.SerializeState()); });
    setContext(CVGESSO, gesso);

    let active_state:cls_t|undefined = $derived(children_state_machines.find((arg) => arg.name === gesso.State)?.cls)
</script>
<section
class="
w-full h-full
relative

overflow-hidden
">
    {@render FloatingKit()}
    {@render ActiveToolToggle()}
    <div class="w-full h-full overflow-hidden top-0 left-0" id="gesso" bind:this={container}></div>
</section>

{#snippet FloatingKit()}
    <div 
    class="
    w-fit h-fit 
    
    bg-neutral-800/70

    rounded-full flex gap-3
    p-2

    absolute z-10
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
    {#if active_state}
        <div 
        class="
        w-fit 
        flex flex-col gap-2
        absolute z-10 
        bottom-12 left-12
        
        rounded-md
        bg-neutral-900/70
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
    {/if}
{/snippet}