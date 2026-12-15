<script lang="ts">
    import { ThreePanelLayout, type ChildID } from "$lib/models/interactive.svelte";
    import { setContext } from "svelte";
    import CanvasGesso from "../Canvas/CanvasGesso.svelte";
    import CanvasInspector from "../Canvas/CanvasInspector.svelte";
    import CanvasTools from "../Canvas/CanvasTools.svelte";
    import { type UINode } from "$lib/canvas/index.svelte";
    import { UINODE } from "$lib/models/constants.data";

    const Layout = new ThreePanelLayout();
    const [tools,gesso,inspector] = Layout.ChildIDs;


    let UITree = $state<UINode>({
        tag: "root",
        id: "app",
        x: 0,
        y: 0,
        width: 400,
        height: 400,
        background: "#aaa",
        borderRadius: 16,
        children: [
            {
                tag: "div",
                id:"header",
                x: 0,
                y: 0,
                width: 100,
                height: 100,
                background: "blue",
                borderRadius: 8,
                children: ["I am a blue box"],
            },
            {
                tag: "div",
                id:"body",
                x: 100,
                y: 100,
                width: 100,
                height: 100,
                background: "brown",
                borderRadius: 8,
                children: ["I am a brown box"],
            },
        ],
    });
    // TODO: add a function to retrieve and save this data.


    console.log( "is dragging", Layout.IsDragging);
    console.log( "tools width", Layout.ToolsWidth);
    console.log( "gesso width", Layout.GessoWidth);
    console.log( "inspector width", Layout.InspectorWidth);
    console.log( "parent width", Layout.ParentWidth);

    setContext(UINODE,UITree);

</script>

<section class="w-full h-full flex gap-1" bind:clientWidth={Layout.ParentWidth}>
    <div
        class="
        border border-neutral-800 
        rounded-md relative overflow-hidden 
        shrink"
        id={tools}
        style:width="{Layout.ToolsWidth}px">
        {@render DragBar("right-0", tools)}
        <CanvasTools />
    </div>

    <div
        class="
        border border-neutral-800
        rounded-md
        shrink-0"
        id={gesso}
        style:width="{Layout.GessoWidth}px">
        <CanvasGesso />
    </div>

    <div
        class="
        border border-neutral-800
        rounded-md relative 
        overflow-hidden 
        shrink-0"
        id={inspector}
        style:width="{Layout.InspectorWidth}px">
        {@render DragBar("left-0", inspector)}
        <CanvasInspector />
    </div>
</section>

{#snippet DragBar(_custom_twcss: string, id: ChildID)}
    <button
        class="
            h-full w-2
            bg-neutral-800/80 hover:bg-neutral-700
            p-0.5
            flex flex-col gap-1
            justify-center items-center
            absolute
            cursor-ew-resize
            touch-none select-none
            {_custom_twcss}
        "
        aria-label="Resize panel"
        onpointerdown={ (e) => Layout.HandlePointerDown(e,id)}
        onpointermove={ (e) => Layout.HandlePointerMove(e,id)}
        onpointerup={ (e) => Layout.HandlePointerUp(e,id)}
        onpointercancel={ (e) => Layout.HandlePointerCancel(e,id)}
    >
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
        <div class="w-1 h-1 rounded-full bg-neutral-300"></div>
    </button>
{/snippet}

